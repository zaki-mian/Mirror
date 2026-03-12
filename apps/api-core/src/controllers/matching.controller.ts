import { Request, Response } from 'express';
import { MatchingService } from '../services/matching.service';
import prisma from '../lib/prisma';

const matchingService = new MatchingService();

export const getMatches = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.userId;
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        // First try to find pre-computed matches from the database
        const dbMatches = await prisma.match.findMany({
            where: {
                OR: [{ userAId: userId }, { userBId: userId }],
            },
            include: {
                userA: { select: { id: true, firstName: true, authenticityScore: true, tier: true, email: true } },
                userB: { select: { id: true, firstName: true, authenticityScore: true, tier: true, email: true } },
            },
            orderBy: { resonanceScore: 'desc' },
            take: 20,
        });

        if (dbMatches.length > 0) {
            const results = dbMatches.map(m => {
                const isUserA = m.userAId === userId;
                const candidate = isUserA ? m.userB : m.userA;
                return {
                    candidateId: candidate.id,
                    matchId: m.id,
                    resonance: m.resonanceScore,
                    similarity: m.valueSimilarity,
                    status: m.status,
                    alignment: {
                        topValues: (m.alignmentDetails as any)?.topSharedValues || [],
                    },
                    user: {
                        firstName: candidate.firstName,
                        authenticityScore: Math.round(candidate.authenticityScore),
                        tier: candidate.tier,
                    },
                    alignment_details: m.alignmentDetails,
                    candidate_info: {
                        tier: candidate.tier,
                        location: 'Global',
                        firstName: candidate.firstName,
                    },
                };
            });
            return res.json(results);
        }

        // Fallback: compute matches on-the-fly
        await matchingService.updateValueProfile(userId);
        const computedMatches = await matchingService.findMatches(userId);

        // Enrich with user info
        const enriched = await Promise.all(
            computedMatches.map(async (m: any) => {
                const user = await prisma.user.findUnique({
                    where: { id: m.candidateId },
                    select: { firstName: true, authenticityScore: true, tier: true },
                });
                return {
                    ...m,
                    similarity: m.components?.value_similarity || 0,
                    user,
                    alignment_details: {
                        strongly_aligned: (m.alignment?.topValues || []).map((v: string) => ({ dimension: v, alignment: 90 })),
                        key_differences: [],
                    },
                    candidate_info: {
                        tier: user?.tier || 'BRONZE',
                        location: 'Global',
                        firstName: user?.firstName,
                    },
                };
            })
        );

        res.json(enriched);
    } catch (error) {
        console.error("Match error:", error);
        res.status(500).json({ error: 'Failed to generate matches' });
    }
};

export const getMatchDetail = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.userId;
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const { id } = req.params;

        // Try to find by match ID first
        let match = await prisma.match.findFirst({
            where: {
                id,
                OR: [{ userAId: userId }, { userBId: userId }],
            },
            include: {
                userA: {
                    select: { id: true, firstName: true, lastName: true, authenticityScore: true, tier: true },
                },
                userB: {
                    select: { id: true, firstName: true, lastName: true, authenticityScore: true, tier: true },
                },
            },
        });

        // If not found by match ID, try by candidateId (the other user's ID)
        if (!match) {
            match = await prisma.match.findFirst({
                where: {
                    OR: [
                        { userAId: userId, userBId: id },
                        { userBId: userId, userAId: id },
                    ],
                },
                include: {
                    userA: {
                        select: { id: true, firstName: true, lastName: true, authenticityScore: true, tier: true },
                    },
                    userB: {
                        select: { id: true, firstName: true, lastName: true, authenticityScore: true, tier: true },
                    },
                },
            });
        }

        if (!match) {
            return res.status(404).json({ error: 'Match not found' });
        }

        const isUserA = match.userAId === userId;
        const candidate = isUserA ? match.userB : match.userA;
        const me = isUserA ? match.userA : match.userB;

        // Fetch both value profiles for dimension comparison
        const [myProfile, theirProfile] = await Promise.all([
            prisma.valueProfile.findUnique({ where: { userId } }),
            prisma.valueProfile.findUnique({ where: { userId: candidate.id } }),
        ]);

        // Compute compatibility dimensions
        const dimensionKeys = [
            { key: 'vulnerabilityComfort', label: 'Vulnerability Openness', icon: 'eye' },
            { key: 'accountability', label: 'Moral Framework', icon: 'scale' },
            { key: 'growthOrientation', label: 'Growth Trajectory', icon: 'trending-up' },
            { key: 'consistency', label: 'Behavioral Consistency', icon: 'shield' },
            { key: 'conflictAvoidance', label: 'Conflict Style', icon: 'message-circle', invert: true },
        ];

        const dimensions = dimensionKeys.map(dim => {
            const myVal = myProfile ? Math.round((myProfile as any)[dim.key] * 100) : 50;
            const theirVal = theirProfile ? Math.round((theirProfile as any)[dim.key] * 100) : 50;
            const compat = Math.round(100 - Math.abs(myVal - theirVal));

            return {
                label: dim.label,
                icon: dim.icon,
                yourScore: myVal,
                theirScore: theirVal,
                compatibility: compat,
            };
        });

        const avgCompatibility = Math.round(
            dimensions.reduce((s, d) => s + d.compatibility, 0) / dimensions.length
        );

        const alignment = match.alignmentDetails as any;

        res.json({
            id: match.id,
            resonance: Math.round(match.resonanceScore * 100),
            similarity: Math.round(match.valueSimilarity * 100),
            status: match.status,
            candidate: {
                id: candidate.id,
                name: `${candidate.firstName || 'Unknown'} ${(candidate.lastName || '').charAt(0)}.`,
                initial: (candidate.firstName || 'U').charAt(0),
                tier: candidate.tier,
                authenticityScore: Math.round(candidate.authenticityScore),
            },
            me: {
                id: me.id,
                name: `${me.firstName || 'You'}`,
                authenticityScore: Math.round(me.authenticityScore),
            },
            sharedValues: alignment?.topSharedValues || [],
            dimensions,
            avgCompatibility,
            createdAt: match.createdAt,
            revealedAt: match.revealedAt,
        });
    } catch (error) {
        console.error("Match detail error:", error);
        res.status(500).json({ error: 'Failed to fetch match detail' });
    }
};

export const getMyValueProfile = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.userId;
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        await matchingService.updateValueProfile(userId);
        const profile = await prisma.valueProfile.findUnique({ where: { userId } });

        res.json(profile);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch profile' });
    }
};
