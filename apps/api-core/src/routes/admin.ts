import { Router, Request, Response, NextFunction } from 'express';
import prisma from '../lib/prisma';
import { z } from 'zod';
import { authenticateToken } from '../middleware/auth.middleware';

const router = Router();

// Admin role check middleware
const requireAdmin = (req: Request, res: Response, next: NextFunction) => {
    const userRole = (req as any).user?.role;
    if (userRole !== 'ADMIN') {
        return res.status(403).json({ error: 'Admin access required' });
    }
    next();
};

// 1. Dashboard Stats
router.get('/stats', authenticateToken, requireAdmin, async (req: Request, res: Response) => {
    try {
        const [
            totalUsers,
            activeUsers,
            totalAnswers,
            flaggedContent
        ] = await Promise.all([
            prisma.user.count(),
            prisma.user.count({ where: { updatedAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } } }),
            prisma.answer.count(),
            prisma.answerAnalysis.count({
                where: {
                    OR: [
                        { containsContradiction: true },
                        { uncertaintyMarkers: { gt: 5 } }
                    ]
                }
            })
        ]);

        res.json({
            totalUsers,
            activeUsers,
            totalAnswers,
            flaggedContent
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
});

// 2. User Management
router.get('/users', authenticateToken, requireAdmin, async (req: Request, res: Response) => {
    const { page = 1, limit = 10, search } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    try {
        const where = search ? {
            OR: [
                { email: { contains: String(search), mode: 'insensitive' as const } },
                { firstName: { contains: String(search), mode: 'insensitive' as const } },
            ]
        } : {};

        const [users, total] = await Promise.all([
            prisma.user.findMany({
                where,
                skip,
                take: Number(limit),
                select: {
                    id: true,
                    email: true,
                    firstName: true,
                    role: true,
                    tier: true,
                    authenticityScore: true,
                    createdAt: true,
                    updatedAt: true,
                    _count: {
                        select: { answers: true }
                    }
                },
                orderBy: { createdAt: 'desc' }
            }),
            prisma.user.count({ where })
        ]);

        res.json({
            users,
            total,
            pages: Math.ceil(total / Number(limit))
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch users' });
    }
});

// 3. User Detail
router.get('/users/:id', authenticateToken, requireAdmin, async (req: Request, res: Response) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.params.id },
            select: {
                id: true,
                email: true,
                firstName: true,
                role: true,
                tier: true,
                authenticityScore: true,
                createdAt: true,
                updatedAt: true,
                questionState: true,
                authenticityScoreRecord: true,
                valueProfile: true,
                _count: {
                    select: { answers: true, vouchedBy: true, vouchedFor: true }
                }
            }
        });

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch user' });
    }
});

// 4. Authenticity Log (Flagged items)
router.get('/authenticity/flags', authenticateToken, requireAdmin, async (req: Request, res: Response) => {
    try {
        const flags = await prisma.answerAnalysis.findMany({
            where: {
                OR: [
                    { containsContradiction: true },
                ]
            },
            include: {
                answer: {
                    include: { user: { select: { email: true, firstName: true } } }
                }
            },
            orderBy: { analyzedAt: 'desc' },
            take: 50
        });

        res.json(flags);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch flags' });
    }
});

// 5. Analytics
router.get('/analytics', authenticateToken, requireAdmin, async (req: Request, res: Response) => {
    try {
        // User signup trend (last 30 days)
        const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
        const recentUsers = await prisma.user.findMany({
            where: { createdAt: { gte: thirtyDaysAgo } },
            select: { createdAt: true },
            orderBy: { createdAt: 'asc' }
        });

        // Group by day
        const signupsByDay: Record<string, number> = {};
        recentUsers.forEach(u => {
            const day = u.createdAt.toISOString().split('T')[0];
            signupsByDay[day] = (signupsByDay[day] || 0) + 1;
        });

        // Tier distribution
        const tierCounts = await prisma.user.groupBy({
            by: ['tier'],
            _count: { id: true }
        });

        // Answer activity (last 30 days)
        const recentAnswers = await prisma.answer.findMany({
            where: { createdAt: { gte: thirtyDaysAgo } },
            select: { createdAt: true },
            orderBy: { createdAt: 'asc' }
        });

        const answersByDay: Record<string, number> = {};
        recentAnswers.forEach(a => {
            const day = a.createdAt.toISOString().split('T')[0];
            answersByDay[day] = (answersByDay[day] || 0) + 1;
        });

        res.json({
            signupsByDay,
            tierDistribution: tierCounts.map(t => ({ tier: t.tier, count: t._count.id })),
            answersByDay,
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch analytics' });
    }
});

// 6. Manual Override (Ban User / Reset Score / Promote)
router.post('/users/:id/action', authenticateToken, requireAdmin, async (req: Request, res: Response) => {
    const { id } = req.params;
    const { action, reason } = req.body;
    const adminId = (req as any).user?.userId;

    try {
        if (action === 'RESET_SCORE') {
            await prisma.authenticityScore.updateMany({
                where: { userId: id },
                data: { overallScore: 50, tier: 'BRONZE' }
            });
            await prisma.user.update({
                where: { id },
                data: { authenticityScore: 50, tier: 'BRONZE' }
            });
        } else if (action === 'MAKE_DIAMOND') {
            await prisma.authenticityScore.updateMany({
                where: { userId: id },
                data: { overallScore: 99.9, tier: 'DIAMOND' }
            });
            await prisma.user.update({
                where: { id },
                data: { authenticityScore: 99.9, tier: 'DIAMOND' }
            });
        } else if (action === 'PROMOTE_ADMIN') {
            await prisma.user.update({
                where: { id },
                data: { role: 'ADMIN' }
            });
        } else if (action === 'DEMOTE_USER') {
            await prisma.user.update({
                where: { id },
                data: { role: 'USER' }
            });
        } else if (action === 'DELETE_USER') {
            await prisma.user.delete({
                where: { id }
            });
        } else {
            return res.status(400).json({ error: `Unknown action: ${action}` });
        }

        // Log admin action
        await prisma.adminAuditLog.create({
            data: {
                adminId: adminId,
                action,
                targetUserId: id,
                reason: reason || null,
                details: { performedAt: new Date().toISOString() },
            }
        });

        res.json({ success: true, action, userId: id });
    } catch (error) {
        console.error("Action error:", error);
        res.status(500).json({ error: 'Action failed' });
    }
});

// 7. Audit Log
router.get('/audit-log', authenticateToken, requireAdmin, async (req: Request, res: Response) => {
    try {
        const logs = await prisma.adminAuditLog.findMany({
            orderBy: { createdAt: 'desc' },
            take: 100,
            include: {
                admin: {
                    select: { firstName: true, email: true }
                }
            }
        });
        res.json(logs);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch audit log' });
    }
});

export default router;
