"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMyValueProfile = exports.getMatches = void 0;
const matching_service_1 = require("../services/matching.service");
const matchingService = new matching_service_1.MatchingService();
const getMatches = async (req, res) => {
    try {
        const userId = req.user?.userId;
        if (!userId)
            return res.status(401).json({ error: 'Unauthorized' });
        // Update profile first to ensure fresh data
        await matchingService.updateValueProfile(userId);
        const matches = await matchingService.findMatches(userId);
        res.json(matches);
    }
    catch (error) {
        console.error("Match error:", error);
        res.status(500).json({ error: 'Failed to generate matches' });
    }
};
exports.getMatches = getMatches;
const getMyValueProfile = async (req, res) => {
    try {
        const userId = req.user?.userId;
        if (!userId)
            return res.status(401).json({ error: 'Unauthorized' });
        await matchingService.updateValueProfile(userId);
        // We need to fetch it via Prisma directly or add a getter in service.
        // Quick fix: user service or direct prisma
        const prisma = require('../lib/prisma').default;
        const profile = await prisma.valueProfile.findUnique({ where: { userId } });
        res.json(profile);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch profile' });
    }
};
exports.getMyValueProfile = getMyValueProfile;
