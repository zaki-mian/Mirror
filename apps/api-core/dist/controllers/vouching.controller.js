"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getNetworkGraph = exports.vouchForUser = void 0;
const zod_1 = require("zod");
const vouching_service_1 = require("../services/vouching.service");
const vouchService = new vouching_service_1.VouchingService();
const vouchSchema = zod_1.z.object({
    voucheeId: zod_1.z.string(),
    weight: zod_1.z.number().min(0).max(100).optional(),
    context: zod_1.z.string().optional()
});
const vouchForUser = async (req, res) => {
    try {
        const voucherId = req.user?.userId;
        if (!voucherId)
            return res.status(401).json({ error: 'Unauthorized' });
        const { voucheeId, weight, context } = vouchSchema.parse(req.body);
        const result = await vouchService.vouch(voucherId, voucheeId, weight, context);
        res.json(result);
    }
    catch (error) {
        if (error instanceof zod_1.z.ZodError) {
            return res.status(400).json({ error: error.errors });
        }
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.vouchForUser = vouchForUser;
const getNetworkGraph = async (req, res) => {
    try {
        const graph = await vouchService.getTrustGraph();
        res.json(graph);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch network graph' });
    }
};
exports.getNetworkGraph = getNetworkGraph;
