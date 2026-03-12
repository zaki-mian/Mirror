import prisma from '../lib/prisma';
import { Question, UserQuestionState, UserDailyQuestion } from '@prisma/client';

export class QuestionsService {

    /**
     * Get today's question for a user.
     * Handles initialization, daily locking, and retrieval.
     */
    async getTodaysQuestion(userId: string) {
        const now = new Date();

        // 1. Get or Initialize State
        let state = await prisma.userQuestionState.findUnique({
            where: { userId },
        });

        if (!state) {
            // First time user: Start at Day 1
            // Next available is tomorrow at midnight (strictly) or maybe just 24h from now?
            // Blueprint says: next_available_at = tomorrow midnight or 24h.
            // Let's set nextAvailableAt to 24 hours after their first question "unlocks" (now).
            state = await prisma.userQuestionState.create({
                data: {
                    userId,
                    currentDay: 1,
                    nextAvailableAt: null, // Available immediately
                },
            });
        }

        // 2. Check Availability
        if (state.nextAvailableAt && now < state.nextAvailableAt) {
            return {
                available: false,
                nextAvailableAt: state.nextAvailableAt,
                message: 'Come back later for your next question',
            };
        }

        // 3. Get or Create Daily Assignment
        let dailyQ = await prisma.userDailyQuestion.findUnique({
            where: {
                userId_dayNumber: {
                    userId,
                    dayNumber: state.currentDay,
                },
            },
            include: { question: true },
        });

        if (!dailyQ) {
            // Find question for this day
            const question = await prisma.question.findFirst({
                where: { dayNumber: state.currentDay },
            });

            if (!question) {
                // Fallback or End of Program
                return {
                    available: false,
                    message: 'No more questions available in this program.',
                };
            }

            dailyQ = await prisma.userDailyQuestion.create({
                data: {
                    userId,
                    questionId: question.id,
                    dayNumber: state.currentDay,
                    availableAt: now,
                },
                include: { question: true },
            });
        }

        // 4. Check if already answered
        if (dailyQ.answered) {
            // Should have been handled by nextAvailableAt check, but just in case
            return {
                available: false,
                nextAvailableAt: state.nextAvailableAt,
                message: 'You have already answered today\'s question.',
            };
        }

        return {
            available: true,
            question: dailyQ.question,
            dayNumber: state.currentDay,
            deliveredAt: now,
        };
    }

    /**
     * Submit an answer.
     * Updates streaks, sets next availability.
     */
    async submitAnswer(userId: string, data: {
        questionId: string;
        selectedOption: string;
        explanation?: string;
        responseTimeSeconds: number;
        clientTimezone?: string;
    }) {
        // 1. Verify Assignment
        const state = await prisma.userQuestionState.findUnique({ where: { userId } });
        if (!state) throw new Error("User state not found");

        const dailyQ = await prisma.userDailyQuestion.findUnique({
            where: {
                userId_dayNumber: {
                    userId,
                    dayNumber: state.currentDay,
                },
            },
        });

        if (!dailyQ || dailyQ.questionId !== data.questionId) {
            throw new Error("Invalid question or not assigned for today.");
        }
        if (dailyQ.answered) {
            throw new Error("Already answered.");
        }

        // 2. Create Answer
        const answer = await prisma.answer.create({
            data: {
                userId,
                questionId: data.questionId,
                selectedOption: data.selectedOption,
                explanation: data.explanation,
                responseTimeSeconds: data.responseTimeSeconds,
                clientTimezone: data.clientTimezone,
            },
        });

        // 3. Update Assignment
        const now = new Date();
        await prisma.userDailyQuestion.update({
            where: { id: dailyQ.id },
            data: {
                answered: true,
                answeredAt: now,
            },
        });

        // 4. Update User State (Streak + Next Day)
        const nextDay = state.currentDay + 1;

        // Set next available to 24 hours from now (or strictly next midnight? Blueprint suggests 24h logic).
        // Let's go with 24 hours from now to ensure spacing.
        // Or set to "start of next day" in user's timezone? For MVP, 24h from now is robust.
        const nextAvailable = new Date(now.getTime() + 24 * 60 * 60 * 1000);

        // Streak logic: If last answer was < 48 hours ago, increment. Else reset to 1.
        let newStreak = 1;
        if (state.lastAnsweredAt) {
            const hoursDiff = (now.getTime() - state.lastAnsweredAt.getTime()) / (1000 * 60 * 60);
            if (hoursDiff <= 48) {
                newStreak = state.streakDays + 1;
            }
        } else {
            // First answer
            newStreak = 1;
        }

        await prisma.userQuestionState.update({
            where: { userId },
            data: {
                currentDay: nextDay,
                lastAnsweredAt: now,
                nextAvailableAt: nextAvailable,
                streakDays: newStreak,
                totalAnswered: { increment: 1 },
            },
        });

        return {
            success: true,
            dayCompleted: state.currentDay,
            nextDay,
            nextAvailableAt: nextAvailable,
            streak: newStreak,
        };
    }
}
