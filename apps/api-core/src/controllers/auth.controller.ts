import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import prisma from '../lib/prisma';

const registerSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
    firstName: z.string().min(2).optional(),
});

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string(),
});

export const register = async (req: Request, res: Response) => {
    try {
        const { email, password, firstName } = registerSchema.parse(req.body);

        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                email,
                passwordHash,
                firstName,
            },
        });

        const privateKey = process.env.JWT_PRIVATE_KEY?.replace(/\\n/g, '\n');
        if (!privateKey) throw new Error('JWT_PRIVATE_KEY not defined');
        const token = jwt.sign({ userId: user.id, role: user.role }, privateKey, {
            algorithm: 'RS256',
            expiresIn: '7d',
        });

        res.status(201).json({ token, user: { id: user.id, email: user.email, firstName: user.firstName, role: user.role } });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: (error as any).errors });
        }
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = loginSchema.parse(req.body);

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const isValid = await bcrypt.compare(password, user.passwordHash);
        if (!isValid) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Update lastLoginAt
        await prisma.user.update({
            where: { id: user.id },
            data: { lastLoginAt: new Date() }
        });

        const privateKey = process.env.JWT_PRIVATE_KEY?.replace(/\\n/g, '\n');
        if (!privateKey) throw new Error('JWT_PRIVATE_KEY not defined');
        const token = jwt.sign({ userId: user.id, role: user.role }, privateKey, {
            algorithm: 'RS256',
            expiresIn: '7d',
        });

        res.json({ token, user: { id: user.id, email: user.email, firstName: user.firstName, role: user.role } });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: (error as any).errors });
        }
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const me = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.userId;
        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }

        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                email: true,
                firstName: true,
                role: true,
                authenticityScore: true,
                tier: true,
                createdAt: true,
                questionState: {
                    select: {
                        streakDays: true,
                        totalAnswered: true,
                    }
                },
            }
        });

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Calculate days on mirror
        const daysOnMirror = Math.floor((Date.now() - new Date(user.createdAt).getTime()) / (1000 * 60 * 60 * 24));

        res.json({
            ...user,
            streakDays: user.questionState?.streakDays ?? 0,
            totalAnswered: user.questionState?.totalAnswered ?? 0,
            daysOnMirror,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
