"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMyScore = void 0;
const prisma_1 = __importDefault(require("../lib/prisma"));
const authenticity_service_1 = require("../services/authenticity.service");
const authService = new authenticity_service_1.AuthenticityService();
const getMyScore = async (req, res) => {
    try {
        const userId = req.user?.userId;
        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        const score = await authService.calculateScore(userId);
        // Determine tier based on score
        let tier = 'BRONZE';
        if (score >= 95)
            tier = 'DIAMOND';
        else if (score >= 80)
            tier = 'GOLD';
        else if (score >= 60)
            tier = 'SILVER';
        // Update user record
        // In a real event-driven system, this might be async/background
        await prisma_1.default.user.update({
            where: { id: userId },
            data: {
                authenticityScore: score,
                tier: tier
            }
        });
        res.json({ score, tier });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.getMyScore = getMyScore;
