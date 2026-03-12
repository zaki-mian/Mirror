import { PrismaClient } from '@prisma/client';
import { AuthenticityService } from './src/services/authenticity.service';
import { MatchingService } from './src/services/matching.service';
import { QuestionsService } from './src/services/questions.service';

const prisma = new PrismaClient();
const authService = new AuthenticityService();
const matchService = new MatchingService();
const questionService = new QuestionsService();

async function main() {
    console.log("Starting Blueprint Verification...");

    // 1. Create a Test User
    const email = `test.blueprint.${Date.now()}@mirror.com`;
    const user = await prisma.user.create({
        data: {
            email,
            passwordHash: 'hash',
            firstName: 'BlueprintUser',
            role: 'USER'
        }
    });
    console.log(`Created user: ${user.id}`);

    // 2. Answer Questions (Day 1 - 7)
    // We need to simulate answering multiple questions.
    // Since strict daily limits are on, we might need to manually override UserQuestionState for testing
    // OR we answer Day 1, then manually update DB to fast-forward time.

    // Day 1
    const d1 = await questionService.getTodaysQuestion(user.id);
    if (!d1.available || !d1.question) throw new Error("Day 1 question not available");

    console.log(`Day 1 Question: ${d1.question.text}`);

    await questionService.submitAnswer(user.id, {
        questionId: d1.question.id,
        selectedOption: 'a', // Usually weight 1.0 (Honest)
        explanation: "I believe honesty is the best policy always.",
        responseTimeSeconds: 15, // Optimal
    });
    console.log("Answered Day 1.");

    // Fast forward state to Day 2
    await prisma.userQuestionState.update({
        where: { userId: user.id },
        data: {
            currentDay: 2,
            nextAvailableAt: new Date(Date.now() - 1000) // Available now
        }
    });

    // Day 2
    const d2 = await questionService.getTodaysQuestion(user.id);
    if (!d2.available || !d2.question) throw new Error("Day 2 question not available");

    await questionService.submitAnswer(user.id, {
        questionId: d2.question.id,
        selectedOption: 'a', // Probably loyal or honest
        explanation: "I would never betray a friend, even if it's hard.",
        responseTimeSeconds: 20,
    });
    console.log("Answered Day 2.");

    // Day 3
    await prisma.userQuestionState.update({ where: { userId: user.id }, data: { currentDay: 3, nextAvailableAt: new Date(Date.now() - 1000) } });
    const d3 = await questionService.getTodaysQuestion(user.id);
    if (d3.question) {
        await questionService.submitAnswer(user.id, { questionId: d3.question.id, selectedOption: 'a', explanation: "Explanation 3", responseTimeSeconds: 20 });
        console.log("Answered Day 3.");
    }

    // Day 4
    await prisma.userQuestionState.update({ where: { userId: user.id }, data: { currentDay: 4, nextAvailableAt: new Date(Date.now() - 1000) } });
    const d4 = await questionService.getTodaysQuestion(user.id);
    if (d4.question) {
        await questionService.submitAnswer(user.id, { questionId: d4.question.id, selectedOption: 'a', explanation: "Explanation 4", responseTimeSeconds: 20 });
        console.log("Answered Day 4.");
    }

    // Day 5
    await prisma.userQuestionState.update({ where: { userId: user.id }, data: { currentDay: 5, nextAvailableAt: new Date(Date.now() - 1000) } });
    const d5 = await questionService.getTodaysQuestion(user.id);
    if (d5.question) {
        await questionService.submitAnswer(user.id, { questionId: d5.question.id, selectedOption: 'a', explanation: "Explanation 5", responseTimeSeconds: 20 });
        console.log("Answered Day 5.");
    }

    // 3. Verify Authenticity Score
    const score = await authService.calculateScore(user.id);
    console.log(`Calculated Authenticity Score: ${score}`);

    const authRecord = await prisma.authenticityScore.findUnique({ where: { userId: user.id } });
    if (!authRecord) throw new Error("Authenticity Record not created");

    console.log("Authenticity Breakdown:", JSON.stringify(authRecord.components, null, 2));

    // 4. Verify Value Profile
    await matchService.updateValueProfile(user.id);
    const profile = await prisma.valueProfile.findUnique({ where: { userId: user.id } });

    if (!profile) throw new Error("Value Profile not created");
    console.log("Value Profile Vector Length:", (profile.vector as any[]).length);
    console.log("Honesty Dimension:", profile.honesty);

    console.log("Verification Successful!");
}

main()
    .catch(console.error)
    .finally(async () => await prisma.$disconnect());
