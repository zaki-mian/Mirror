"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthenticityService = void 0;
const prisma_1 = __importDefault(require("../lib/prisma"));
const languageAnalyzer_1 = require("./nlp/languageAnalyzer");
class AuthenticityService {
    constructor() {
        this.languageAnalyzer = new languageAnalyzer_1.LanguageAnalyzer();
    }
    async calculateScore(userId) {
        // Get all user answers with question context
        const answers = await prisma_1.default.answer.findMany({
            where: { userId },
            include: { question: true, analysis: true },
            orderBy: { createdAt: 'asc' }
        });
        if (answers.length < 2) {
            return 50; // Default starting score
        }
        // Calculate components
        const components = {
            response_time: await this.scoreResponseTime(answers),
            language: await this.scoreLanguage(answers),
            sacrifices: await this.scoreSacrificePattern(answers),
            contradictions: await this.scoreContradictionHandling(answers),
            pressure: await this.scorePressureResponse(answers),
            recognition: 0.7, // Placeholder until Recognition system is active
            network: 0.7, // Placeholder until Trust Rank is fully populated
            consistency: await this.scoreConsistency(answers)
        };
        // Weighted Average
        const weights = {
            response_time: 0.12,
            language: 0.15,
            sacrifices: 0.15,
            contradictions: 0.12,
            pressure: 0.12,
            recognition: 0.10,
            network: 0.12,
            consistency: 0.12
        };
        let overallScore = 0;
        for (const key of Object.keys(components)) {
            overallScore += components[key] * weights[key];
        }
        overallScore *= 100; // Scale to 0-100
        // Determine Tier
        let tier;
        if (overallScore >= 95)
            tier = 'DIAMOND';
        else if (overallScore >= 80)
            tier = 'GOLD';
        else if (overallScore >= 60)
            tier = 'SILVER';
        else
            tier = 'BRONZE';
        const confidence = this.calculateConfidence(answers.length, components);
        const flags = await this.detectSuspiciousPatterns(userId, components, answers);
        // Update AuthenticityScore Record
        await prisma_1.default.authenticityScore.upsert({
            where: { userId },
            update: {
                overallScore,
                tier,
                confidence,
                components: components,
                flags: flags,
                answersAnalyzed: answers.length,
                responseTimeScore: components.response_time,
                languageScore: components.language,
                sacrificeScore: components.sacrifices,
                contradictionScore: components.contradictions,
                pressureScore: components.pressure,
                recognitionScore: components.recognition,
                networkScore: components.network,
                consistencyScore: components.consistency,
            },
            create: {
                userId,
                overallScore,
                tier,
                confidence,
                components: components,
                flags: flags,
                answersAnalyzed: answers.length,
                responseTimeScore: components.response_time,
                languageScore: components.language,
                sacrificeScore: components.sacrifices,
                contradictionScore: components.contradictions,
                pressureScore: components.pressure,
                recognitionScore: components.recognition,
                networkScore: components.network,
                consistencyScore: components.consistency,
            }
        });
        // Also update User model for quick access
        await prisma_1.default.user.update({
            where: { id: userId },
            data: {
                authenticityScore: overallScore,
                tier: tier
            }
        });
        return overallScore;
    }
    async scoreResponseTime(answers) {
        const times = answers.map(a => a.responseTimeSeconds);
        if (times.length === 0)
            return 0.5;
        const avgTime = times.reduce((a, b) => a + b, 0) / times.length;
        const variance = times.reduce((sum, t) => sum + Math.pow(t - avgTime, 2), 0) / times.length;
        const stdDev = Math.sqrt(variance);
        const cv = avgTime > 0 ? stdDev / avgTime : 0;
        let score = 0.5;
        if (avgTime >= 10 && avgTime <= 120)
            score += 0.2;
        if (cv > 0.3)
            score += 0.2;
        if (times.some(t => t > 60))
            score += 0.1;
        if (avgTime < 5)
            score -= 0.3;
        if (avgTime > 300)
            score -= 0.2;
        if (cv < 0.15)
            score -= 0.2;
        return Math.max(0, Math.min(1, score));
    }
    async scoreLanguage(answers) {
        let totalScore = 0;
        let count = 0;
        for (const ans of answers) {
            if (!ans.explanation)
                continue;
            let analysis = ans.analysis;
            // If not cached, analyze and save
            if (!analysis) {
                try {
                    // Try ML Engine
                    const mlResponse = await fetch('http://ml-engine:8000/analyze-text', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            text: ans.explanation,
                            answer_id: ans.id
                        })
                    });
                    if (mlResponse.ok) {
                        const mlData = await mlResponse.json();
                        // Save to DB
                        analysis = await prisma_1.default.answerAnalysis.create({
                            data: {
                                answerId: ans.id,
                                sentimentScore: mlData.sentiment_score,
                                complexityScore: mlData.complexity_score,
                                fleschReadingEase: mlData.flesch_score,
                                lexicalDiversity: mlData.lexical_diversity,
                                authenticityMarkers: mlData // Stores semantic_embedding
                            }
                        });
                    }
                    else {
                        throw new Error('ML Engine failed');
                    }
                }
                catch (e) {
                    // Fallback to local
                    const raw = this.languageAnalyzer.analyzeText(ans.explanation);
                    analysis = await prisma_1.default.answerAnalysis.create({
                        data: {
                            answerId: ans.id,
                            sentimentScore: raw.sentimentScore,
                            complexityScore: raw.complexity,
                            authenticityMarkers: raw
                        }
                    });
                }
            }
            // Calculate score (0-1)
            const complexity = analysis.complexityScore || 0.5;
            // Higher complexity is generally more authentic (up to a point)
            // Model normalized it to 0-1
            totalScore += complexity;
            count++;
        }
        return count > 0 ? totalScore / count : 0.5;
    }
    async scoreSacrificePattern(answers) {
        const sacrificeAnswers = answers.filter(a => a.question.category === 'sacrifice' ||
            a.question.moralDomain === 'altruism');
        if (sacrificeAnswers.length === 0)
            return 0.5;
        let totalWeight = 0;
        let count = 0;
        for (const ans of sacrificeAnswers) {
            const options = Array.isArray(ans.question.options) ? ans.question.options : [];
            const selected = options.find((o) => o.id === ans.selectedOption);
            if (selected) {
                totalWeight += selected.weight || 0.5;
                count++;
            }
        }
        const rate = count > 0 ? totalWeight / count : 0.5;
        if (rate >= 0.6 && rate <= 0.85)
            return 1.0;
        if (rate >= 0.5 && rate < 0.6)
            return 0.7;
        if (rate > 0.85 && rate <= 0.95)
            return 0.6;
        if (rate < 0.4)
            return 0.2;
        if (rate > 0.95)
            return 0.1;
        return 0.5;
    }
    async scoreContradictionHandling(answers) {
        const domainAnswers = {};
        answers.forEach(a => {
            const d = a.question.moralDomain || 'general';
            if (!domainAnswers[d])
                domainAnswers[d] = [];
            domainAnswers[d].push(a);
        });
        let score = 0;
        let domains = 0;
        for (const d in domainAnswers) {
            const list = domainAnswers[d];
            if (list.length < 2)
                continue;
            const weights = list.map(a => {
                const opts = a.question.options;
                const sel = opts.find(o => o.id === a.selectedOption);
                return sel ? (sel.weight || 0.5) : 0.5;
            });
            const avg = weights.reduce((a, b) => a + b, 0) / weights.length;
            const variance = weights.reduce((s, w) => s + Math.pow(w - avg, 2), 0) / weights.length;
            if (variance >= 0.05 && variance <= 0.20)
                score += 1.0;
            else if (variance < 0.02)
                score += 0.2;
            else
                score += 0.6;
            domains++;
        }
        return domains > 0 ? score / domains : 0.5;
    }
    async scorePressureResponse(answers) {
        const highPressure = answers.filter(a => a.question.pressureLevel >= 4);
        if (highPressure.length === 0)
            return 0.5;
        let score = 0.5;
        let comparisons = 0;
        highPressure.forEach(hp => {
            const domain = hp.question.moralDomain;
            const lowPressure = answers.find(a => a.question.moralDomain === domain &&
                a.question.pressureLevel <= 2 &&
                a.id !== hp.id);
            if (!lowPressure)
                return;
            const getWeight = (a) => {
                const o = a.question.options.find((opt) => opt.id === a.selectedOption);
                return o ? o.weight : 0.5;
            };
            const hpWeight = getWeight(hp);
            const lpWeight = getWeight(lowPressure);
            const drop = lpWeight - hpWeight;
            if (drop >= 0.05 && drop <= 0.35)
                score += 0.3;
            else if (drop < 0)
                score += 0.1;
            else if (drop > 0.5)
                score -= 0.2;
            comparisons++;
        });
        return comparisons > 0 ? score / comparisons : 0.5;
    }
    async scoreConsistency(answers) {
        if (answers.length < 5)
            return 0.5;
        // Collect embeddings for ML consistency check
        const answerIds = [];
        const embeddings = [];
        for (const ans of answers) {
            if (!ans.explanation || ans.explanation.length < 10)
                continue;
            // Check if analysis has embedding
            let embedding = ans.analysis?.authenticityMarkers?.semantic_embedding;
            if (!embedding) {
                // Fetch on demand if missing (e.g. old answer)
                try {
                    const mlResponse = await fetch('http://ml-engine:8000/analyze-text', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            text: ans.explanation,
                            answer_id: ans.id
                        })
                    });
                    if (mlResponse.ok) {
                        const data = await mlResponse.json();
                        embedding = data.semantic_embedding;
                        // Updating DB here would be ideal but skipped for perf in loop
                    }
                }
                catch (e) {
                    continue;
                }
            }
            if (embedding) {
                answerIds.push(ans.id);
                embeddings.push(embedding);
            }
        }
        if (embeddings.length < 2)
            return 0.5;
        try {
            const response = await fetch('http://ml-engine:8000/calculate-consistency', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    answer_ids: answerIds,
                    embeddings: embeddings
                })
            });
            if (response.ok) {
                const data = await response.json();
                return data.consistency_score;
            }
        }
        catch (error) {
            console.error('ML Consistency Error:', error);
        }
        return 0.5;
    }
    calculateConfidence(count, components) {
        let conf = 0.5;
        if (count >= 90)
            conf = 1.0;
        else if (count >= 30)
            conf = 0.85;
        else if (count >= 14)
            conf = 0.70;
        const values = Object.values(components);
        const avg = values.reduce((a, b) => a + b, 0) / values.length;
        const variance = values.reduce((s, v) => s + Math.pow(v - avg, 2), 0) / values.length;
        if (variance > 0.1)
            conf *= 0.9;
        return conf;
    }
    async detectSuspiciousPatterns(userId, components, answers) {
        const flags = [];
        if (components.response_time < 0.3) {
            flags.push({ type: 'response_time_fast', severity: 'high' });
        }
        if (components.sacrifices > 0.95) {
            flags.push({ type: 'unrealistic_altruism', severity: 'medium' });
        }
        return flags;
    }
}
exports.AuthenticityService = AuthenticityService;
