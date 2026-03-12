import { Request, Response } from 'express';
import prisma from '../lib/prisma';
import { AuthenticityService } from '../services/authenticity.service';

const authService = new AuthenticityService();

export const getMyScore = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.userId;
        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }

        const score = await authService.calculateScore(userId);

        // Determine tier based on score
        let tier = 'BRONZE';
        if (score >= 95) tier = 'DIAMOND';
        else if (score >= 80) tier = 'GOLD';
        else if (score >= 60) tier = 'SILVER';

        // Update user record
        // In a real event-driven system, this might be async/background
        await prisma.user.update({
            where: { id: userId },
            data: {
                authenticityScore: score,
                tier: tier as any
            }
        });

        res.json({ score, tier });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
