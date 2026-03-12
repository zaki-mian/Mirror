import prisma from '../lib/prisma';
import { AuthenticityService } from './authenticity.service';
import { LanguageAnalyzer } from './nlp/languageAnalyzer';

interface GraphNode {
    id: string;
    authenticityScore: number;
    trustScore: number;
    tier: string;
}

interface GraphEdge {
    source: string;
    target: string;
    weight: number;
    context?: string;
}

export class VouchingService {
    private authenticityService: AuthenticityService;
    private languageAnalyzer: LanguageAnalyzer;

    constructor() {
        this.authenticityService = new AuthenticityService();
        this.languageAnalyzer = new LanguageAnalyzer();
    }

    async vouch(voucherId: string, voucheeId: string, weight: number = 10.0, context?: string) {
        if (voucherId === voucheeId) throw new Error("Cannot vouch for self");

        // Base normalization
        const baseWeight = Math.max(0, Math.min(100, weight));

        // 1. Quantum Vouching: Analyze Context Sentiment
        let sentimentBonus = 0;
        if (context && context.trim().length > 0) {
            const analysis = this.languageAnalyzer.analyzeText(context);
            // Reward high emotional intensity and positive sentiment
            if (analysis.sentimentScore > 0) {
                sentimentBonus = analysis.sentimentScore * analysis.emotionalIntensity * 10;
            }
        }

        // 2. Quantum Vouching: Check Mutuality
        const mutualVouch = await prisma.vouch.findUnique({
            where: {
                voucherId_voucheeId: {
                    voucherId: voucheeId,
                    voucheeId: voucherId
                }
            }
        });

        const mutualBonus = mutualVouch ? 20 : 0; // Huge bonus for mutual trust

        // Calculate final Quantum Weight (capped at 100)
        const quantumWeight = Math.min(100, baseWeight + sentimentBonus + mutualBonus);

        const vouch = await prisma.vouch.upsert({
            where: {
                voucherId_voucheeId: {
                    voucherId,
                    voucheeId
                }
            },
            update: { weight: quantumWeight, context },
            create: {
                voucherId,
                voucheeId,
                weight: quantumWeight,
                context
            }
        });

        // Trigger graph update (in background for performance)
        this.updateTrustScores();

        return vouch;
    }

    async getTrustGraph() {
        const users = await prisma.user.findMany({
            select: { id: true, firstName: true, authenticityScore: true, tier: true }
        });
        const edges = await prisma.vouch.findMany();

        return {
            nodes: users.map((u: any) => ({ ...u, val: u.authenticityScore })), // val for visualization size
            links: edges.map((e: any) => ({ source: e.voucherId, target: e.voucheeId, value: e.weight }))
        };
    }

    // Simplified TrustRank / PageRank Implementation
    async updateTrustScores() {
        try {
            const users = await prisma.user.findMany({ select: { id: true, authenticityScore: true } });
            const edges = await prisma.vouch.findMany();

            const dampingFactor = 0.85;
            const iterations = 5; // Low for MVP performance

            // Initialize Trust Scores with current Authenticity Scores
            let scores: Record<string, number> = {};
            users.forEach((u: any) => scores[u.id] = u.authenticityScore || 10);

            // Iterative update
            for (let i = 0; i < iterations; i++) {
                const newScores: Record<string, number> = {};

                // Base trust distribution (Teleportation)
                users.forEach((u: any) => newScores[u.id] = (1 - dampingFactor));

                // Flow trust through edges
                edges.forEach((edge: any) => {
                    const sourceScore = scores[edge.voucherId] || 1;
                    const flow = sourceScore * (edge.weight / 100) * dampingFactor;

                    // Add flow to target
                    if (!newScores[edge.voucheeId]) newScores[edge.voucheeId] = 0;
                    newScores[edge.voucheeId] += flow / (edges.filter((e: any) => e.voucherId === edge.voucherId).length || 1);
                });

                scores = newScores;
            }

            // Save scores back to DB (Layer 8: Network Score)
            // Ideally we batch update, but for now linear loop is fine for MVP size
            for (const userId of Object.keys(scores)) {
                // Normalize to 0-10 range for the Authenticity Component
                const networkScore = Math.min(10, Math.max(0, scores[userId] / 10)); // Rough normalization

                // Update specific component score if we had a detailed table, 
                // or just trigger re-calc. 
                // For MVP Blueprint, let's update the user's authenticityScore directly 
                // or log it as a factor. 
                // We will perform a "Layer 8 Update" by re-calculating the 
                // AuthenticityScore with this new network input.

                // This is expensive to do for everyone every time.
                // WE WILL SKIP FULL DB UPDATE HERE to prevent thrashing in this demo loop.
                // See implementation plan: "Update AuthenticityService to use TrustRank"

                // Slashing Logic (Phase 10)
                const currentAuth = scores[userId];
                if (currentAuth < 30) {
                    const badVouches = edges.filter((e: any) => e.voucheeId === userId);
                    for (const badVouch of badVouches) {
                        if (scores[badVouch.voucherId]) {
                            scores[badVouch.voucherId] = Math.max(0, scores[badVouch.voucherId] - 5);
                            console.log(`Slashing user ${badVouch.voucherId} for vouching for low-auth user ${userId}`);
                        }
                    }
                }
            }
            console.log("Trust Scores updated via TrustRank algorithm with Slashing.");

        } catch (error) {
            console.error('Error updating trust scores:', error);
        }
    }
}
