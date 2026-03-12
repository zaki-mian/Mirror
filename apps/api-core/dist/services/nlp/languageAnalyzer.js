"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LanguageAnalyzer = void 0;
const natural_1 = __importDefault(require("natural"));
const sentiment_1 = __importDefault(require("sentiment"));
class LanguageAnalyzer {
    constructor() {
        this.uncertaintyMarkers = [
            'maybe', 'perhaps', 'might', 'could', 'possibly', 'probably',
            'i think', 'i believe', 'i feel', 'not sure', 'unclear',
            'sometimes', 'often', 'usually', 'generally'
        ];
        this.absoluteMarkers = [
            'always', 'never', 'everyone', 'nobody', 'completely',
            'totally', 'absolutely', 'must', 'should', 'ought',
            'certainly', 'definitely', 'obviously', 'clearly'
        ];
        this.selfReflectionMarkers = [
            'i struggle', 'i failed', 'i was wrong', 'i learned',
            'i regret', 'i realized', 'i changed', 'i grew',
            'i don\'t know', 'i\'m not perfect', 'i made a mistake',
            'i\'ve been', 'i used to', 'now i understand'
        ];
        this.sentiment = new sentiment_1.default();
        this.tokenizer = new natural_1.default.WordTokenizer();
    }
    /**
     * Analyze text for authenticity markers
     */
    analyzeText(text) {
        if (!text || text.trim().length === 0) {
            return this.getEmptyAnalysis();
        }
        const lowerText = text.toLowerCase();
        const words = this.tokenizer.tokenize(text);
        const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
        // Basic metrics
        const wordCount = words.length;
        const sentenceCount = sentences.length;
        const avgWordLength = wordCount > 0 ? words.reduce((sum, w) => sum + w.length, 0) / wordCount : 0;
        // Count markers
        const uncertaintyCount = this.uncertaintyMarkers.filter(marker => lowerText.includes(marker)).length;
        const absoluteCount = this.absoluteMarkers.filter(marker => lowerText.includes(marker)).length;
        const selfReflectionCount = this.selfReflectionMarkers.filter(marker => lowerText.includes(marker)).length;
        // Sentiment analysis
        const sentimentResult = this.sentiment.analyze(text);
        const sentimentScore = wordCount > 0 ? sentimentResult.score / wordCount : 0; // Normalize
        const emotionalIntensity = Math.abs(sentimentScore);
        // Lexical diversity (unique words / total words)
        const uniqueWords = new Set(words.map((w) => w.toLowerCase()));
        const lexicalDiversity = wordCount > 0 ? uniqueWords.size / wordCount : 0;
        // Flesch Reading Ease (simplified)
        const avgWordsPerSentence = sentenceCount > 0 ? wordCount / sentenceCount : 0;
        const fleschScore = 206.835 - 1.015 * avgWordsPerSentence - 84.6 * (avgWordLength / 5);
        // Pattern detection
        const containsContradiction = this.detectContradiction(lowerText);
        const showsNuance = this.detectNuance(lowerText);
        const demonstratesGrowth = this.detectGrowth(lowerText);
        return {
            wordCount,
            sentenceCount,
            avgWordLength: parseFloat(avgWordLength.toFixed(2)),
            uncertaintyMarkers: uncertaintyCount,
            absoluteMarkers: absoluteCount,
            selfReflectionMarkers: selfReflectionCount,
            sentimentScore: parseFloat(sentimentScore.toFixed(2)),
            emotionalIntensity: parseFloat(emotionalIntensity.toFixed(2)),
            fleschReadingEase: parseFloat(fleschScore.toFixed(2)),
            lexicalDiversity: parseFloat(lexicalDiversity.toFixed(2)),
            complexity: 0.5, // Placeholder, calculated properly in service or here
            containsContradiction,
            showsNuance,
            demonstratesGrowth
        };
    }
    getEmptyAnalysis() {
        return {
            wordCount: 0,
            sentenceCount: 0,
            avgWordLength: 0,
            uncertaintyMarkers: 0,
            absoluteMarkers: 0,
            selfReflectionMarkers: 0,
            sentimentScore: 0,
            emotionalIntensity: 0,
            fleschReadingEase: 0,
            lexicalDiversity: 0,
            containsContradiction: false,
            showsNuance: false,
            demonstratesGrowth: false
        };
    }
    /**
     * Detect contradictory statements
     */
    detectContradiction(text) {
        const contradictionPatterns = [
            /but\s+(?:also|at the same time|however)/i,
            /on one hand.*on the other/i,
            /yes.*but\s+no/i,
            /both.*and/i,
            /while.*also/i
        ];
        return contradictionPatterns.some(pattern => pattern.test(text));
    }
    /**
     * Detect nuanced thinking
     */
    detectNuance(text) {
        const nuanceMarkers = [
            'depends on', 'it depends', 'context matters', 'situational',
            'not always', 'in some cases', 'sometimes yes', 'sometimes no',
            'both', 'complicated', 'complex', 'nuanced'
        ];
        return nuanceMarkers.some(marker => text.includes(marker));
    }
    /**
     * Detect personal growth language
     */
    detectGrowth(text) {
        const growthPatterns = [
            /I used to.*but now/i,
            /I learned/i,
            /I realized/i,
            /I changed/i,
            /I grew/i,
            /now I understand/i,
            /experience taught me/i
        ];
        return growthPatterns.some(pattern => pattern.test(text));
    }
    /**
     * Calculate language authenticity score (0-1)
     */
    calculateLanguageScore(analysis) {
        let score = 0.5; // Start neutral
        // Positive signals (authentic)
        if (analysis.uncertaintyMarkers > 0)
            score += 0.1; // Shows thoughtfulness
        if (analysis.selfReflectionMarkers > 0)
            score += 0.15; // Shows self-awareness
        if (analysis.containsContradiction)
            score += 0.1; // Shows nuance
        if (analysis.showsNuance)
            score += 0.1; // Contextual thinking
        if (analysis.demonstratesGrowth)
            score += 0.05; // Personal evolution
        if (analysis.lexicalDiversity > 0.6)
            score += 0.1; // Rich vocabulary
        // Negative signals (performing)
        if (analysis.absoluteMarkers > 2)
            score -= 0.15; // Too preachy
        if (analysis.wordCount < 10 && analysis.absoluteMarkers > 0)
            score -= 0.1; // Short + absolute = scripted
        if (analysis.lexicalDiversity < 0.3)
            score -= 0.1; // Repetitive
        if (analysis.avgWordLength > 7)
            score -= 0.05; // Overly formal
        // Clamp to 0-1
        return Math.max(0, Math.min(1, score));
    }
}
exports.LanguageAnalyzer = LanguageAnalyzer;
