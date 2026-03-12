"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createQuestion = exports.getAllQuestions = exports.submitAnswer = exports.getDailyQuestion = void 0;
const zod_1 = require("zod");
const questions_service_1 = require("../services/questions.service");
const questionsService = new questions_service_1.QuestionsService();
const answerSchema = zod_1.z.object({
    questionId: zod_1.z.string(),
    selectedOption: zod_1.z.string(),
    explanation: zod_1.z.string().optional(),
    responseTimeSeconds: zod_1.z.number(),
    clientTimezone: zod_1.z.string().optional(),
});
/**
 * GET /questions/today
 * Retrieves the daily question for the authenticated user.
 */
const getDailyQuestion = async (req, res) => {
    try {
        const userId = req.user?.userId;
        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        const result = await questionsService.getTodaysQuestion(userId);
        res.json(result);
    }
    catch (error) {
        console.error("Error getting daily question:", error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.getDailyQuestion = getDailyQuestion;
/**
 * POST /questions/answer
 * Submits an answer to the daily question.
 */
const submitAnswer = async (req, res) => {
    try {
        const userId = req.user?.userId;
        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        const data = answerSchema.parse(req.body);
        const result = await questionsService.submitAnswer(userId, data);
        // Trigger authenticity update (fire and forget or await?)
        // In the blueprint, this is a background job, but for now we can await or just let it run.
        // We will keep the previous logic of updating it:
        try {
            const authenticityService = new (require('../services/authenticity.service').AuthenticityService)();
            await authenticityService.calculateScore(userId);
        }
        catch (e) {
            console.error("Failed to update authenticity score:", e);
        }
        res.status(201).json(result);
    }
    catch (error) {
        if (error instanceof zod_1.z.ZodError) {
            return res.status(400).json({ error: error.issues });
        }
        console.error("Error submitting answer:", error);
        // Clean error message for user
        const message = error instanceof Error ? error.message : 'Internal server error';
        res.status(400).json({ error: message });
    }
};
exports.submitAnswer = submitAnswer;
const getAllQuestions = async (req, res) => {
    res.status(501).json({ error: 'Not implemented in production' });
};
exports.getAllQuestions = getAllQuestions;
const createQuestion = async (req, res) => {
    res.status(501).json({ error: 'Use seeding script instead' });
};
exports.createQuestion = createQuestion;
