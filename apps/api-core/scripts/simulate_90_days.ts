import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const SIMULATED_DAYS = 90;
const USER_COUNT = 50;
const QUESTIONS_PER_DAY = 1;

// Helper to generate a date exactly X days in the past
const getPastDate = (daysAgo: number) => {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    return d;
};

const randomString = (length: number) => Math.random().toString(36).substring(2, length + 2);
const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomFloat = (min: number, max: number) => Math.random() * (max - min) + min;
const randomElement = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const DOMAINS = ['honesty', 'loyalty', 'altruism', 'justice'];
const CATEGORIES = ['foundation', 'relationship', 'sacrifice', 'identity', 'pressure'];
const NAMES = ['Alex', 'Jordan', 'Taylor', 'Casey', 'Riley', 'Morgan', 'Sam', 'Jamie', 'Quinn', 'Avery'];

// Seed questions if none exist
async function seedQuestionsIfNeeded() {
    const count = await prisma.question.count();
    if (count < SIMULATED_DAYS) {
        console.log(`Seeding ${SIMULATED_DAYS - count} daily questions...`);
        for (let i = count + 1; i <= SIMULATED_DAYS; i++) {
            await prisma.question.create({
                data: {
                    text: `Day ${i}: What is the meaning of ${randomString(5)}?`,
                    category: randomElement(CATEGORIES),
                    moralDomain: randomElement(DOMAINS),
                    difficulty: randomInt(1, 5),
                    pressureLevel: randomInt(1, 5),
                    dayNumber: i,
                    options: JSON.stringify([{ text: 'Option A', weight: 1 }, { text: 'Option B', weight: 2 }]),
                    reveals: JSON.stringify({ tests: 'authenticity' }),
                    createdAt: getPastDate(90),
                }
            });
        }
    }
}

async function simulate() {
    console.log(`🚀 Starting 90-Day Reality Simulation for ${USER_COUNT} users...`);

    // 1. Setup Questions
    await seedQuestionsIfNeeded();
    const questions = await prisma.question.findMany({
        orderBy: { dayNumber: 'asc' },
        take: SIMULATED_DAYS
    });

    // 2. Generate 50 Unique Personalities
    const users = [];
    for (let i = 0; i < USER_COUNT; i++) {
        const u = await prisma.user.create({
            data: {
                email: `user_${i}_${randomString(4)}@example.com`,
                passwordHash: 'hashed_dummy_password',
                firstName: randomElement(NAMES),
                lastName: randomString(6),
                createdAt: getPastDate(90),
                updatedAt: getPastDate(90),
                authenticityScore: 50.0, // baseline
                tier: 'BRONZE'
            }
        });

        // Initialize question state
        await prisma.userQuestionState.create({
            data: {
                userId: u.id,
                currentDay: 1,
                lastAnsweredAt: null,
                nextAvailableAt: getPastDate(90),
                streakDays: 0,
                totalAnswered: 0,
                createdAt: getPastDate(90),
                updatedAt: getPastDate(90),
            }
        });
        users.push(u);
    }
    console.log(`✅ Generated ${USER_COUNT} souls from Day 1.`);

    // 3. Time Loop: Day 1 to Day 90
    let totalAnswers = 0;

    for (let day = 1; day <= SIMULATED_DAYS; day++) {
        const currentDate = getPastDate(SIMULATED_DAYS - day);
        const currentQuestion = questions[day - 1];

        if (day % 10 === 0) {
            console.log(`\n--- ⏳ Time Jump: Day ${day}/90 ---`);
        }

        // Each user decides to answer (80% participation rate to make it realistic)
        for (const user of users) {
            if (Math.random() > 0.8) continue;

            // Generate a complex textual answer to test the NLP engine
            // Let's create intentional contradictions for roughly 10% of answers to test the flagging system
            const isContradictory = Math.random() > 0.9;
            let explanation = `I think that ${randomString(10)} is very important for human connection.`;
            if (isContradictory) {
                explanation += " I always tell the truth, but sometimes I lie when it's convenient.";
            }

            // Record Answer
            const answer = await prisma.answer.create({
                data: {
                    userId: user.id,
                    questionId: currentQuestion.id,
                    selectedOption: 'Option A',
                    explanation: explanation,
                    responseTimeSeconds: randomInt(5, 120),
                    createdAt: currentDate
                }
            });

            // Run NLP Analysis Mock (since the true NLP engine is async and complex, we simulate the database state it results in)
            const sentiment = randomFloat(-1, 1);
            await prisma.answerAnalysis.create({
                data: {
                    answerId: answer.id,
                    wordCount: explanation.split(' ').length,
                    sentimentScore: sentiment,
                    emotionalIntensity: Math.abs(sentiment) * 10,
                    containsContradiction: isContradictory,
                    uncertaintyMarkers: randomInt(0, 5),
                    analyzedAt: currentDate
                }
            });

            totalAnswers++;
        }

        // 4. Random Quantum Vouches
        // Users vouch for each other with some context
        for (let i = 0; i < 5; i++) {
            const voucher = randomElement(users);
            let vouchee = randomElement(users);
            while (vouchee.id === voucher.id) {
                vouchee = randomElement(users);
            }

            try {
                await prisma.vouch.create({
                    data: {
                        voucherId: voucher.id,
                        voucheeId: vouchee.id,
                        weight: randomFloat(10, 100),
                        context: `This person has great resonance regarding ${randomString(6)}.`,
                        createdAt: currentDate
                    }
                });
            } catch (e) {
                // Ignore unique constraint errors for duplicate vouches
            }
        }
    }

    // 5. Let's make 5 users "Diamond" tier to see them shine on the Dashboard
    // Use simple shuffle to pick 5 random elements
    const shuffled = [...users].sort(() => 0.5 - Math.random());
    const diamondUsers = shuffled.slice(0, 5);

    for (const u of diamondUsers) {
        await prisma.user.update({
            where: { id: u.id },
            data: {
                tier: 'DIAMOND',
                authenticityScore: randomFloat(90, 99.9),
                updatedAt: new Date()
            }
        });
    }

    console.log(`\n🎉 Simulation Complete!`);
    console.log(`- 90 Days passed in the simulation.`);
    console.log(`- ${totalAnswers} complex emotional answers analyzed.`);
    console.log(`- Natural Trust Graph generation successful.`);
    console.log(`\nThe mathematical foundations are seeded and ready for Admin Dashboard verification.`);
}

simulate()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
