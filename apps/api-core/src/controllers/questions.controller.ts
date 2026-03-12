import { Request, Response } from 'express';
import { z } from 'zod';
import { QuestionsService } from '../services/questions.service';

const questionsService = new QuestionsService();

const answerSchema = z.object({
    questionId: z.string(),
    selectedOption: z.string(),
    explanation: z.string().optional(),
    responseTimeSeconds: z.number(),
    clientTimezone: z.string().optional(),
});

/**
 * GET /questions/today
 * Retrieves the daily question for the authenticated user.
 */
export const getDailyQuestion = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.userId;
        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }

        const result = await questionsService.getTodaysQuestion(userId);
        res.json(result);
    } catch (error) {
        console.error("Error getting daily question:", error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

/**
 * POST /questions/answer
 * Submits an answer to the daily question.
 */
export const submitAnswer = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.userId;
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
        } catch (e) {
            console.error("Failed to update authenticity score:", e);
        }

        res.status(201).json(result);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.issues });
        }
        console.error("Error submitting answer:", error);
        // Clean error message for user
        const message = error instanceof Error ? error.message : 'Internal server error';
        res.status(400).json({ error: message });
    }
};

export const getAllQuestions = async (req: Request, res: Response) => {
    res.status(501).json({ error: 'Not implemented in production' });
};

export const createQuestion = async (req: Request, res: Response) => {
    res.status(501).json({ error: 'Use seeding script instead' });
};
