"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MatchingService = void 0;
const prisma_1 = __importDefault(require("../lib/prisma"));
class MatchingService {
    /**
     * Updates the user's Value Profile (30D vector) based on their answers.
     */
    async updateValueProfile(userId) {
        const answers = await prisma_1.default.answer.findMany({
            where: { userId },
            include: { question: true }
        });
        if (answers.length < 5)
            return; // Need more data
        // Initialize 30 dimensions with 0.5 (neutral)
        const dimensions = {
            honesty: 0.5, loyalty: 0.5, altruism: 0.5, justice: 0.5,
            care: 0.5, fairness: 0.5, authority: 0.5, purity: 0.5,
            liberty: 0.5, sacrificeWillingness: 0.5, conflictAvoidance: 0.5,
            empathy: 0.5, pragmatism: 0.5, idealism: 0.5, transparency: 0.5,
            vulnerabilityComfort: 0.5, reciprocity: 0.5, forgiveness: 0.5,
            accountability: 0.5, authenticity: 0.5, individualism: 0.5,
            collectivism: 0.5, tradition: 0.5, progress: 0.5, harmony: 0.5,
            competition: 0.5, selfAwareness: 0.5, growthOrientation: 0.5,
            nuanceAppreciation: 0.5, consistency: 0.5
        };
        const domainGroups = {};
        for (const ans of answers) {
            const domain = ans.question.moralDomain;
            if (!domain || !dimensions.hasOwnProperty(domain))
                continue;
            if (!domainGroups[domain])
                domainGroups[domain] = [];
            const options = ans.question.options;
            const selected = options.find(o => o.id === ans.selectedOption);
            if (selected)
                domainGroups[domain].push(selected.weight ?? 0.5);
        }
        // Update dimensions
        for (const d in domainGroups) {
            const vals = domainGroups[d];
            const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
            dimensions[d] = avg;
        }
        // Construct simplified vector for generic cosine similarity
        const vectorArray = Object.values(dimensions);
        await prisma_1.default.valueProfile.upsert({
            where: { userId },
            update: {
                ...dimensions,
                vector: vectorArray,
                answersAnalyzed: answers.length,
                lastUpdated: new Date()
            },
            create: {
                userId,
                ...dimensions,
                vector: vectorArray,
                answersAnalyzed: answers.length
            }
        });
    }
    /**
     * Find potential matches for a user using 5-Component Resonance.
     */
    async findMatches(userId, options = {}) {
        const { minResonance = 65, limit = 10 } = options;
        const userProfile = await prisma_1.default.valueProfile.findUnique({
            where: { userId },
            include: { user: true }
        });
        if (!userProfile)
            return [];
        const userAuthScore = userProfile.user.authenticityScore || 0;
        const candidates = await prisma_1.default.valueProfile.findMany({
            where: {
                userId: { not: userId },
            },
            include: { user: true }
        });
        const matches = [];
        for (const candidate of candidates) {
            const resonance = this.calculateResonance(userProfile, candidate, userAuthScore, candidate.user.authenticityScore || 0, userProfile.user.location, candidate.user.location);
            if (resonance.overall >= minResonance) {
                matches.push({
                    candidateId: candidate.userId,
                    resonance: resonance.overall,
                    components: resonance.components,
                    alignment: {
                        topValues: this.getTopSharedValues(userProfile, candidate)
                    },
                    details: resonance.details
                });
            }
        }
        // Sort by resonance
        matches.sort((a, b) => b.resonance - a.resonance);
        return matches.slice(0, limit);
    }
    calculateResonance(profileA, profileB, authScoreA, authScoreB, locA, locB) {
        // 1. Value Similarity (40%)
        const vecA = profileA.vector;
        const vecB = profileB.vector;
        const valueSimilarity = this.cosineSimilarity(vecA, vecB);
        // 2. Complementarity (20%)
        const complementarity = this.calculateComplementarity(valueSimilarity);
        // 3. Authenticity Weight (20%)
        const authenticityWeight = Math.min(authScoreA, authScoreB) / 100;
        // 4. Temporal Overlap (10%) - Placeholder for now (0.5 neutral)
        const temporalOverlap = 0.5;
        // 5. Geographic Proximity (10%)
        const geographicProximity = this.calculateGeographicProximity(locA, locB);
        // Weighted Sum
        const overall = (valueSimilarity * 0.40 +
            complementarity * 0.20 +
            authenticityWeight * 0.20 +
            temporalOverlap * 0.10 +
            geographicProximity * 0.10) * 100;
        return {
            overall,
            components: {
                value_similarity: valueSimilarity,
                complementarity,
                authenticity_weight: authenticityWeight,
                temporal_overlap: temporalOverlap,
                geographic_proximity: geographicProximity
            },
            details: {}
        };
    }
    cosineSimilarity(vecA, vecB) {
        if (!vecA || !vecB || vecA.length !== vecB.length)
            return 0;
        let dotProduct = 0;
        let normA = 0;
        let normB = 0;
        for (let i = 0; i < vecA.length; i++) {
            dotProduct += vecA[i] * vecB[i];
            normA += vecA[i] * vecA[i];
            normB += vecB[i] * vecB[i];
        }
        if (normA === 0 || normB === 0)
            return 0;
        const sim = dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
        return (sim + 1) / 2; // Normalize -1..1 to 0..1
    }
    calculateComplementarity(similarity) {
        // Sweet spot 70-90%
        const pct = similarity * 100;
        if (pct >= 70 && pct <= 90)
            return 1.0;
        if (pct >= 60 && pct < 70)
            return 0.8;
        if (pct > 90 && pct <= 95)
            return 0.7;
        if (pct >= 50 && pct < 60)
            return 0.6;
        if (pct < 50)
            return 0.3;
        return 0.5;
    }
    calculateGeographicProximity(locA, locB) {
        if (!locA || !locB || !locA.latitude || !locB.latitude)
            return 0.5;
        // Haversine
        const R = 6371;
        const dLat = (locB.latitude - locA.latitude) * Math.PI / 180;
        const dLon = (locB.longitude - locA.longitude) * Math.PI / 180;
        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(locA.latitude * Math.PI / 180) * Math.cos(locB.latitude * Math.PI / 180) *
                Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const d = R * c;
        if (d < 50)
            return 1.0;
        if (d < 500)
            return 0.8;
        if (d < 2000)
            return 0.6;
        if (d < 5000)
            return 0.4;
        return 0.2;
    }
    getTopSharedValues(pA, pB) {
        const keys = Object.keys(pA).filter(k => typeof pA[k] === 'number' &&
            k !== 'confidence' && k !== 'answersAnalyzed' &&
            pA[k] > 0.7 && pB[k] > 0.7);
        return keys.slice(0, 3);
    }
}
exports.MatchingService = MatchingService;
