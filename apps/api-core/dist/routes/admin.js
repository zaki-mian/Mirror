"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prisma_1 = __importDefault(require("../lib/prisma"));
// import { authenticate, authorize } from '../middleware/auth.middleware'; // Assuming these exist
const router = (0, express_1.Router)();
// Middleware placeholder if not available
const authenticate = (req, res, next) => {
    // req.user = { id: 'admin-id', role: 'ADMIN' };
    next();
};
const authorize = (roles) => (req, res, next) => next();
// 1. Dashboard Stats
router.get('/stats', authenticate, authorize(['ADMIN']), async (req, res) => {
    try {
        const [totalUsers, activeUsers, totalAnswers, flaggedContent] = await Promise.all([
            prisma_1.default.user.count(),
            prisma_1.default.user.count({ where: { updatedAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } } }),
            prisma_1.default.answer.count(),
            prisma_1.default.answerAnalysis.count({
                where: {
                    OR: [
                        { containsContradiction: true },
                        { uncertaintyMarkers: { gt: 5 } } // Example threshold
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
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
});
// 2. User Management
router.get('/users', authenticate, authorize(['ADMIN']), async (req, res) => {
    const { page = 1, limit = 10, search } = req.query;
    const skip = (Number(page) - 1) * Number(limit);
    try {
        const where = search ? {
            email: { contains: String(search) }
        } : {};
        const [users, total] = await Promise.all([
            prisma_1.default.user.findMany({
                where,
                skip,
                take: Number(limit),
                include: { authenticityScoreRecord: true },
                orderBy: { createdAt: 'desc' }
            }),
            prisma_1.default.user.count({ where })
        ]);
        res.json({
            users,
            total,
            pages: Math.ceil(total / Number(limit))
        });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch users' });
    }
});
// 3. Authenticity Log (Flagged items)
router.get('/authenticity/flags', authenticate, authorize(['ADMIN']), async (req, res) => {
    try {
        const flags = await prisma_1.default.answerAnalysis.findMany({
            where: {
                OR: [
                    { containsContradiction: true },
                    // Add other flag conditions
                ]
            },
            include: {
                answer: {
                    include: { user: { select: { email: true } } }
                }
            },
            orderBy: { analyzedAt: 'desc' },
            take: 50
        });
        res.json(flags);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch flags' });
    }
});
// 4. Manual Override (e.g., Ban User or Reset Score)
router.post('/users/:id/action', authenticate, authorize(['ADMIN']), async (req, res) => {
    const { id } = req.params;
    const { action, reason } = req.body;
    try {
        if (action === 'RESET_SCORE') {
            await prisma_1.default.authenticityScore.updateMany({
                where: { userId: id },
                data: { overallScore: 50, tier: 'BRONZE' }
            });
            await prisma_1.default.user.update({
                where: { id },
                data: { authenticityScore: 50, tier: 'BRONZE' }
            });
        }
        else if (action === 'MAKE_DIAMOND') {
            await prisma_1.default.authenticityScore.updateMany({
                where: { userId: id },
                data: { overallScore: 99.9, tier: 'DIAMOND' }
            });
            await prisma_1.default.user.update({
                where: { id },
                data: { authenticityScore: 99.9, tier: 'DIAMOND' }
            });
        }
        else if (action === 'DELETE_USER') {
            // Delete user, cascade deletes answers, etc.
            await prisma_1.default.user.delete({
                where: { id }
            });
        }
        // Log admin action (placeholder)
        console.log(`Admin action ${action} on user ${id}: ${reason}`);
        res.json({ success: true });
    }
    catch (error) {
        console.error("Action error:", error);
        res.status(500).json({ error: 'Action failed' });
    }
});
exports.default = router;
