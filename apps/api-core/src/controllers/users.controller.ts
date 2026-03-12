import { Request, Response } from 'express';
import prisma from '../lib/prisma';

export const getAllUsers = async (req: Request, res: Response) => {
    try {
        const users = await prisma.user.findMany({
            select: {
                id: true,
                firstName: true,
                email: true,
                tier: true,
                authenticityScore: true
            }
        });

        // Filter out the current user if needed, or let frontend handle it
        // For now return all
        res.json(users);
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
