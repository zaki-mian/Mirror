import { Request, Response } from 'express';
import { z } from 'zod';
import { VouchingService } from '../services/vouching.service';

const vouchService = new VouchingService();

const vouchSchema = z.object({
    voucheeId: z.string(),
    weight: z.number().min(0).max(100).optional(),
    context: z.string().optional()
});

export const vouchForUser = async (req: Request, res: Response) => {
    try {
        const voucherId = (req as any).user?.userId;
        if (!voucherId) return res.status(401).json({ error: 'Unauthorized' });

        const { voucheeId, weight, context } = vouchSchema.parse(req.body);

        const result = await vouchService.vouch(voucherId, voucheeId, weight, context);
        res.json(result);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: (error as any).errors });
        }
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getNetworkGraph = async (req: Request, res: Response) => {
    try {
        const graph = await vouchService.getTrustGraph();
        res.json(graph);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch network graph' });
    }
};
