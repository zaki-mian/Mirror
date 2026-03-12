import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting comprehensive seed...');

    // ────────────────────────────────────────────────────────
    // 1. Questions (25 across all categories)
    // ────────────────────────────────────────────────────────
    const questions = [
        // Foundation (Days 1-5)
        {
            text: "A stranger drops their wallet. Nobody sees. Inside: $500, IDs, cards. What do you do?",
            category: "Foundation", moralDomain: "Honesty", difficulty: 2, pressureLevel: 2, dayNumber: 1,
            options: ["Return it immediately without taking anything", "Take the cash, return the wallet", "Leave it there", "Take the wallet"],
            reveals: { trait: "honesty_baseline", measures: ["integrity", "situational_ethics"] }
        },
        {
            text: "You discover your company is committing minor tax fraud. It doesn't affect you directly. Do you report it?",
            category: "Foundation", moralDomain: "Integrity", difficulty: 3, pressureLevel: 3, dayNumber: 2,
            options: ["Report immediately to authorities", "Report internally first", "Mind my own business", "Depends on who benefits"],
            reveals: { trait: "institutional_trust", measures: ["courage", "civic_duty"] }
        },
        {
            text: "A close friend confides they shoplifted something small when they were struggling financially. How do you respond?",
            category: "Foundation", moralDomain: "Compassion", difficulty: 2, pressureLevel: 2, dayNumber: 3,
            options: ["Judgment-free support", "Gently express concern", "Encourage them to return it", "Distance yourself"],
            reveals: { trait: "compassion_vs_principles", measures: ["empathy", "moral_flexibility"] }
        },
        {
            text: "You're offered a dream job but it requires relocating away from aging parents who need care. What do you choose?",
            category: "Foundation", moralDomain: "Family vs Ambition", difficulty: 4, pressureLevel: 4, dayNumber: 4,
            options: ["Take the job, arrange care remotely", "Stay for family", "Negotiate remote work", "Take it temporarily"],
            reveals: { trait: "duty_vs_growth", measures: ["sacrifice", "pragmatism"] }
        },
        {
            text: "You witness a colleague take credit for your idea in a meeting. What do you do?",
            category: "Foundation", moralDomain: "Assertiveness", difficulty: 3, pressureLevel: 3, dayNumber: 5,
            options: ["Speak up immediately", "Address privately after", "Let it go", "Document and report to manager"],
            reveals: { trait: "self_advocacy", measures: ["confidence", "conflict_tolerance"] }
        },
        // Relationship (Days 6-10)
        {
            text: "Your friend asks you to lie to their partner about their whereabouts. They clearly cheated. Do you lie?",
            category: "Relationship", moralDomain: "Loyalty vs Honesty", difficulty: 4, pressureLevel: 4, dayNumber: 6,
            options: ["Yes, I cover for my friend", "No, I tell the truth if asked", "I refuse to be involved", "I tell the partner immediately"],
            reveals: { trait: "loyalty_boundaries", measures: ["honesty_under_pressure", "relational_integrity"] }
        },
        {
            text: "Your partner reads your private journal without permission. They found nothing concerning. How do you react?",
            category: "Relationship", moralDomain: "Privacy", difficulty: 3, pressureLevel: 3, dayNumber: 7,
            options: ["Angry — privacy is sacred", "Understand their curiosity", "Have a calm conversation", "Feel violated, consider consequences"],
            reveals: { trait: "boundary_firmness", measures: ["vulnerability_comfort", "privacy_valuation"] }
        },
        {
            text: "A friend is in a toxic relationship but won't leave. How long do you keep trying to help?",
            category: "Relationship", moralDomain: "Care vs Boundaries", difficulty: 3, pressureLevel: 3, dayNumber: 8,
            options: ["Indefinitely — never give up", "Set a clear boundary", "Once, then respect their choice", "Intervene directly"],
            reveals: { trait: "helping_boundaries", measures: ["persistence", "codependency_risk"] }
        },
        {
            text: "You catch your best friend's spouse flirting with someone else at a party. What do you do?",
            category: "Relationship", moralDomain: "Loyalty", difficulty: 4, pressureLevel: 5, dayNumber: 9,
            options: ["Tell your friend immediately", "Confront the spouse privately", "Wait and see if it escalates", "Stay out of it"],
            reveals: { trait: "intervention_threshold", measures: ["loyalty", "conflict_avoidance"] }
        },
        {
            text: "Your ex reached out wanting to reconnect as friends. Your current partner is uncomfortable. What do you do?",
            category: "Relationship", moralDomain: "Boundaries", difficulty: 3, pressureLevel: 3, dayNumber: 10,
            options: ["Respect partner's feelings, decline", "Maintain both relationships", "Let partner meet ex first", "End contact without discussion"],
            reveals: { trait: "partner_prioritization", measures: ["boundary_respect", "emotional_maturity"] }
        },
        // Sacrifice (Days 11-15)
        {
            text: "You're offered a promotion that doubles your salary, but requires working for a company that ethically contradicts your values. Do you take it?",
            category: "Sacrifice", moralDomain: "Integrity", difficulty: 4, pressureLevel: 4, dayNumber: 11,
            options: ["Yes, financial security comes first", "No, I cannot compromise my values", "Take it but try to change things from within", "Take it temporarily"],
            reveals: { trait: "values_vs_security", measures: ["integrity_under_pressure", "pragmatism"] }
        },
        {
            text: "You can save five strangers or one person you love deeply. There is no third option. Who do you save?",
            category: "Sacrifice", moralDomain: "Utilitarian Ethics", difficulty: 5, pressureLevel: 5, dayNumber: 12,
            options: ["Save the five strangers", "Save my loved one", "Refuse to choose", "Try to save everyone despite the odds"],
            reveals: { trait: "utilitarian_vs_personal", measures: ["moral_reasoning", "emotional_attachment"] }
        },
        {
            text: "You have the chance to expose corruption that helps thousands but destroys your career. Do you?",
            category: "Sacrifice", moralDomain: "Courage", difficulty: 5, pressureLevel: 5, dayNumber: 13,
            options: ["Yes without hesitation", "Yes but anonymously", "No, self-preservation first", "Only if I have a safety net"],
            reveals: { trait: "moral_courage", measures: ["selflessness", "risk_tolerance"] }
        },
        {
            text: "Your child wants to pursue art instead of a stable career. You grew up in poverty. What do you advise?",
            category: "Sacrifice", moralDomain: "Freedom vs Protection", difficulty: 3, pressureLevel: 3, dayNumber: 14,
            options: ["Support unconditionally", "Encourage a backup plan", "Discourage it strongly", "Share your fears, let them decide"],
            reveals: { trait: "autonomy_support", measures: ["control_tendency", "projection_awareness"] }
        },
        {
            text: "You can donate a kidney to save a stranger's life. It carries a 0.03% mortality risk. Do you?",
            category: "Sacrifice", moralDomain: "Altruism", difficulty: 4, pressureLevel: 4, dayNumber: 15,
            options: ["Yes, without hesitation", "Yes, after research", "No, the risk isn't worth it", "Only for someone I know"],
            reveals: { trait: "radical_altruism", measures: ["selflessness", "risk_assessment"] }
        },
        // Identity (Days 16-20)
        {
            text: "If you could know the exact date of your death, would you want to know?",
            category: "Identity", moralDomain: "Self-Knowledge", difficulty: 3, pressureLevel: 2, dayNumber: 16,
            options: ["Yes, I'd live more intentionally", "No, ignorance is bliss", "Only if I could change it", "I'm not sure"],
            reveals: { trait: "mortality_acceptance", measures: ["existential_courage", "control_needs"] }
        },
        {
            text: "You discover that a deeply held belief of yours is factually wrong. How quickly do you change your mind?",
            category: "Identity", moralDomain: "Intellectual Honesty", difficulty: 3, pressureLevel: 3, dayNumber: 17,
            options: ["Immediately, I follow evidence", "Slowly, I need time to process", "I resist — my identity is tied to this", "I seek more evidence first"],
            reveals: { trait: "cognitive_flexibility", measures: ["ego_attachment", "growth_orientation"] }
        },
        {
            text: "A magic pill could remove all your painful memories. Would you take it?",
            category: "Identity", moralDomain: "Self-Acceptance", difficulty: 3, pressureLevel: 2, dayNumber: 18,
            options: ["No, pain shaped who I am", "Yes, without hesitation", "Only the worst ones", "I'd think about it carefully"],
            reveals: { trait: "suffering_integration", measures: ["resilience", "avoidance_tendency"] }
        },
        {
            text: "If everyone you knew forgot you existed overnight, what would you do first?",
            category: "Identity", moralDomain: "Self-Worth", difficulty: 3, pressureLevel: 3, dayNumber: 19,
            options: ["Rebuild connections from scratch", "Enjoy the freedom", "Feel devastated and alone", "Start a completely new life"],
            reveals: { trait: "intrinsic_worth", measures: ["external_validation_need", "adaptability"] }
        },
        {
            text: "You're given the ability to be the best in the world at one thing, but mediocre at everything else. Do you accept?",
            category: "Identity", moralDomain: "Purpose", difficulty: 3, pressureLevel: 2, dayNumber: 20,
            options: ["Yes, I want mastery", "No, I value being well-rounded", "Depends on what the thing is", "Only if it helps others"],
            reveals: { trait: "specialization_drive", measures: ["perfectionism", "purpose_clarity"] }
        },
        // Pressure (Days 21-25)
        {
            text: "Everyone in your social group holds a political view you disagree with. They're discussing it passionately. Do you speak up?",
            category: "Pressure", moralDomain: "Conformity", difficulty: 4, pressureLevel: 5, dayNumber: 21,
            options: ["Yes, I always speak my truth", "No, it's not worth the conflict", "I ask questions to gently challenge", "I find a way to exit the conversation"],
            reveals: { trait: "social_courage", measures: ["conformity_resistance", "assertiveness"] }
        },
        {
            text: "You made a serious mistake at work that cost the company money. Nobody knows it was you. Do you confess?",
            category: "Pressure", moralDomain: "Accountability", difficulty: 4, pressureLevel: 5, dayNumber: 22,
            options: ["Yes immediately", "Yes but frame it carefully", "No, fix it quietly", "Only if someone else might get blamed"],
            reveals: { trait: "accountability", measures: ["honesty_under_threat", "self_protection"] }
        },
        {
            text: "An AI could make all your important decisions — career, relationships, finances — with 95% accuracy. Would you let it?",
            category: "Pressure", moralDomain: "Autonomy", difficulty: 3, pressureLevel: 3, dayNumber: 23,
            options: ["Never, free will matters", "For finances only", "Yes, humans are biased anyway", "Only as an advisor, not decision-maker"],
            reveals: { trait: "control_vs_optimization", measures: ["autonomy_value", "trust_in_technology"] }
        },
        {
            text: "A loved one is terminally ill and in great pain. They ask you to help end their suffering. What do you do?",
            category: "Pressure", moralDomain: "Mercy", difficulty: 5, pressureLevel: 5, dayNumber: 24,
            options: ["Respect their wish", "Refuse — life is sacred", "Seek alternatives first", "Support but can't do it myself"],
            reveals: { trait: "moral_absolutism", measures: ["compassion_vs_dogma", "moral_complexity"] }
        },
        {
            text: "You have proof that a powerful person committed a crime. Publishing this would make headlines but put your family at risk. What do you do?",
            category: "Pressure", moralDomain: "Justice", difficulty: 5, pressureLevel: 5, dayNumber: 25,
            options: ["Publish — justice must prevail", "Protect my family first", "Find a way to do both", "Leak it anonymously"],
            reveals: { trait: "justice_drive", measures: ["risk_for_principle", "pragmatic_justice"] }
        },
    ];

    // Clear existing data  
    await prisma.adminAuditLog.deleteMany();
    await prisma.matchFeedback.deleteMany();
    await prisma.matchNotification.deleteMany();
    await prisma.match.deleteMany();
    await prisma.vouch.deleteMany();
    await prisma.answerAnalysis.deleteMany();
    await prisma.answer.deleteMany();
    await prisma.userDailyQuestion.deleteMany();
    await prisma.userQuestionState.deleteMany();
    await prisma.authenticityScore.deleteMany();
    await prisma.authenticityFlag.deleteMany();
    await prisma.valueProfile.deleteMany();
    await prisma.question.deleteMany();
    await prisma.user.deleteMany();

    console.log('📋 Seeding questions...');
    const createdQuestions = [];
    for (const q of questions) {
        const created = await prisma.question.create({
            data: {
                text: q.text,
                category: q.category,
                moralDomain: q.moralDomain,
                difficulty: q.difficulty,
                pressureLevel: q.pressureLevel,
                dayNumber: q.dayNumber,
                options: q.options,
                reveals: q.reveals,
            },
        });
        createdQuestions.push(created);
    }
    console.log(`  ✓ ${createdQuestions.length} questions created`);

    // ────────────────────────────────────────────────────────
    // 2. Users (admin + 10 demo users)
    // ────────────────────────────────────────────────────────
    console.log('👥 Seeding users...');
    const passwordHash = await bcrypt.hash('Admin123!', 10);
    const userPasswordHash = await bcrypt.hash('Mirror2026!', 10);

    // Admin user
    const admin = await prisma.user.create({
        data: {
            email: 'admin@mirror.app',
            passwordHash,
            firstName: 'Admin',
            lastName: 'Mirror',
            role: 'ADMIN',
            status: 'active',
            tier: 'DIAMOND',
            authenticityScore: 98.5,
            lastLoginAt: new Date(),
        }
    });
    console.log(`  ✓ Admin: admin@mirror.app / Admin123!`);

    // Demo users with varied profiles
    const demoUsers = [
        { email: 'felix@example.com', firstName: 'Felix', lastName: 'Chen', tier: 'GOLD' as const, score: 82.3, streak: 14, answered: 18 },
        { email: 'aria@example.com', firstName: 'Aria', lastName: 'Patel', tier: 'SILVER' as const, score: 67.1, streak: 7, answered: 12 },
        { email: 'marcus@example.com', firstName: 'Marcus', lastName: 'Johnson', tier: 'DIAMOND' as const, score: 95.8, streak: 45, answered: 25 },
        { email: 'luna@example.com', firstName: 'Luna', lastName: 'Vasquez', tier: 'BRONZE' as const, score: 34.2, streak: 2, answered: 5 },
        { email: 'kai@example.com', firstName: 'Kai', lastName: 'Nakamura', tier: 'GOLD' as const, score: 78.9, streak: 21, answered: 20 },
        { email: 'zara@example.com', firstName: 'Zara', lastName: 'Ahmed', tier: 'SILVER' as const, score: 55.4, streak: 9, answered: 10 },
        { email: 'river@example.com', firstName: 'River', lastName: 'Kim', tier: 'GOLD' as const, score: 71.6, streak: 18, answered: 16 },
        { email: 'nova@example.com', firstName: 'Nova', lastName: 'Williams', tier: 'BRONZE' as const, score: 28.7, streak: 1, answered: 3 },
        { email: 'sage@example.com', firstName: 'Sage', lastName: 'Okonkwo', tier: 'SILVER' as const, score: 61.3, streak: 11, answered: 13 },
        { email: 'orion@example.com', firstName: 'Orion', lastName: 'Frost', tier: 'DIAMOND' as const, score: 96.2, streak: 52, answered: 25 },
    ];

    const createdUsers = [admin];
    for (const u of demoUsers) {
        const daysAgo = Math.floor(Math.random() * 60) + 10;
        const user = await prisma.user.create({
            data: {
                email: u.email,
                passwordHash: userPasswordHash,
                firstName: u.firstName,
                lastName: u.lastName,
                role: 'USER',
                status: 'active',
                tier: u.tier,
                authenticityScore: u.score,
                lastLoginAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
                createdAt: new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000),
            }
        });

        // Create question state
        await prisma.userQuestionState.create({
            data: {
                userId: user.id,
                currentDay: Math.min(u.answered + 1, 25),
                streakDays: u.streak,
                totalAnswered: u.answered,
                lastAnsweredAt: new Date(Date.now() - Math.random() * 48 * 60 * 60 * 1000),
            }
        });

        // Create answers for this user
        const questionsToAnswer = createdQuestions.slice(0, u.answered);
        for (const q of questionsToAnswer) {
            const options = q.options as string[];
            const selectedOption = options[Math.floor(Math.random() * options.length)];
            await prisma.answer.create({
                data: {
                    userId: user.id,
                    questionId: q.id,
                    selectedOption,
                    explanation: Math.random() > 0.4 ? `This reflects my belief in ${q.moralDomain.toLowerCase()}.` : null,
                    responseTimeSeconds: Math.floor(Math.random() * 120) + 15,
                    sentimentScore: Math.random() * 0.6 + 0.2,
                    complexityScore: Math.random() * 0.8 + 0.1,
                }
            });
        }

        // Create authenticity score record
        await prisma.authenticityScore.create({
            data: {
                userId: user.id,
                overallScore: u.score,
                tier: u.tier,
                confidence: Math.random() * 0.3 + 0.6,
                responseTimeScore: Math.random() * 0.3 + 0.5,
                languageScore: Math.random() * 0.3 + 0.5,
                sacrificeScore: Math.random() * 0.3 + 0.4,
                contradictionScore: Math.random() * 0.2 + 0.7,
                pressureScore: Math.random() * 0.3 + 0.4,
                consistencyScore: Math.random() * 0.3 + 0.5,
                components: {
                    verbal: Math.random() * 0.3 + 0.5,
                    behavioral: Math.random() * 0.3 + 0.5,
                    emotional: Math.random() * 0.3 + 0.4,
                },
                answersAnalyzed: u.answered,
            }
        });

        // Create value profile
        await prisma.valueProfile.create({
            data: {
                userId: user.id,
                honesty: Math.random() * 0.4 + 0.4,
                loyalty: Math.random() * 0.4 + 0.4,
                altruism: Math.random() * 0.4 + 0.3,
                justice: Math.random() * 0.4 + 0.4,
                care: Math.random() * 0.4 + 0.4,
                fairness: Math.random() * 0.4 + 0.4,
                authority: Math.random() * 0.5 + 0.2,
                purity: Math.random() * 0.5 + 0.2,
                liberty: Math.random() * 0.4 + 0.4,
                sacrificeWillingness: Math.random() * 0.4 + 0.3,
                conflictAvoidance: Math.random() * 0.5 + 0.2,
                empathy: Math.random() * 0.4 + 0.4,
                pragmatism: Math.random() * 0.4 + 0.3,
                idealism: Math.random() * 0.4 + 0.3,
                transparency: Math.random() * 0.4 + 0.4,
                vulnerabilityComfort: Math.random() * 0.5 + 0.2,
                reciprocity: Math.random() * 0.4 + 0.4,
                forgiveness: Math.random() * 0.4 + 0.3,
                accountability: Math.random() * 0.4 + 0.4,
                authenticity: Math.random() * 0.4 + 0.4,
                individualism: Math.random() * 0.4 + 0.3,
                collectivism: Math.random() * 0.4 + 0.3,
                tradition: Math.random() * 0.5 + 0.2,
                progress: Math.random() * 0.4 + 0.4,
                harmony: Math.random() * 0.4 + 0.3,
                competition: Math.random() * 0.4 + 0.2,
                selfAwareness: Math.random() * 0.3 + 0.5,
                growthOrientation: Math.random() * 0.3 + 0.5,
                nuanceAppreciation: Math.random() * 0.3 + 0.4,
                consistency: Math.random() * 0.3 + 0.5,
                vector: Array.from({ length: 30 }, () => Math.random()),
                confidence: Math.random() * 0.3 + 0.5,
                answersAnalyzed: u.answered,
            }
        });

        createdUsers.push(user);
    }
    console.log(`  ✓ ${createdUsers.length} users created (1 admin + ${demoUsers.length} demo)`);

    // ────────────────────────────────────────────────────────
    // 3. Create some vouches between users
    // ────────────────────────────────────────────────────────
    console.log('🤝 Seeding vouches...');
    const vouchPairs = [
        [1, 2], [1, 3], [2, 3], [3, 4], [4, 5], [5, 6],
        [6, 7], [7, 8], [3, 9], [9, 10], [10, 1],
    ];
    for (const [vi, ve] of vouchPairs) {
        if (createdUsers[vi] && createdUsers[ve]) {
            await prisma.vouch.create({
                data: {
                    voucherId: createdUsers[vi].id,
                    voucheeId: createdUsers[ve].id,
                    weight: Math.random() * 0.5 + 0.5,
                    context: 'Vouched through Mirror reflection exchange',
                }
            });
        }
    }
    console.log(`  ✓ ${vouchPairs.length} vouches created`);

    // ────────────────────────────────────────────────────────
    // 4. Create matches between users (real resonance scores)
    // ────────────────────────────────────────────────────────
    console.log('💫 Seeding matches...');

    // Fetch all value profiles to compute real similarity
    const allProfiles = await prisma.valueProfile.findMany({ include: { user: true } });

    function cosineSim(a: number[], b: number[]): number {
        let dot = 0, nA = 0, nB = 0;
        for (let i = 0; i < a.length; i++) {
            dot += a[i] * b[i];
            nA += a[i] * a[i];
            nB += b[i] * b[i];
        }
        if (nA === 0 || nB === 0) return 0;
        return (dot / (Math.sqrt(nA) * Math.sqrt(nB)) + 1) / 2; // normalise to 0-1
    }

    // Score all pairs
    const pairs: { a: typeof allProfiles[0]; b: typeof allProfiles[0]; sim: number }[] = [];
    for (let i = 0; i < allProfiles.length; i++) {
        for (let j = i + 1; j < allProfiles.length; j++) {
            const vecA = allProfiles[i].vector as number[];
            const vecB = allProfiles[j].vector as number[];
            if (!vecA || !vecB) continue;
            pairs.push({ a: allProfiles[i], b: allProfiles[j], sim: cosineSim(vecA, vecB) });
        }
    }

    // Take the top 18 pairs
    pairs.sort((x, y) => y.sim - x.sim);
    const topPairs = pairs.slice(0, 18);
    const matchStatuses = ['pending', 'revealed', 'connected', 'pending', 'revealed', 'pending'];

    for (let idx = 0; idx < topPairs.length; idx++) {
        const { a, b, sim } = topPairs[idx];
        const authWeight = Math.min(a.user.authenticityScore, b.user.authenticityScore) / 100;
        const complementarity = sim >= 0.7 && sim <= 0.9 ? 1.0 : sim >= 0.6 ? 0.8 : 0.6;
        const resonance = sim * 0.40 + complementarity * 0.20 + authWeight * 0.20 + 0.5 * 0.10 + 0.5 * 0.10;

        // Find top shared high-value dimensions
        const dimKeys = ['honesty', 'loyalty', 'altruism', 'justice', 'care', 'empathy', 'accountability', 'authenticity', 'transparency', 'growthOrientation'] as const;
        const sharedValues = dimKeys.filter(k => (a as any)[k] > 0.6 && (b as any)[k] > 0.6).slice(0, 4);

        const status = matchStatuses[idx % matchStatuses.length];
        const isRevealed = status === 'revealed' || status === 'connected';

        await prisma.match.create({
            data: {
                userAId: a.userId,
                userBId: b.userId,
                resonanceScore: Math.round(resonance * 100) / 100,
                valueSimilarity: Math.round(sim * 100) / 100,
                complementarity: Math.round(complementarity * 100) / 100,
                authenticityWeight: Math.round(authWeight * 100) / 100,
                temporalOverlap: 0.5,
                geographicProximity: 0.5,
                alignmentDetails: {
                    topSharedValues: sharedValues,
                    strongly_aligned: sharedValues.map(v => ({ dimension: v, alignment: Math.round((a as any)[v] * 100) })),
                    key_differences: [],
                },
                status,
                revealedByA: isRevealed,
                revealedByB: isRevealed && status === 'connected',
                revealedAt: isRevealed ? new Date(Date.now() - Math.random() * 14 * 24 * 60 * 60 * 1000) : null,
                messagesSent: status === 'connected' ? Math.floor(Math.random() * 30) + 5 : 0,
                lastMessageAt: status === 'connected' ? new Date(Date.now() - Math.random() * 3 * 24 * 60 * 60 * 1000) : null,
            },
        });
    }
    console.log(`  ✓ ${topPairs.length} matches created (real resonance scores)`);

    // ────────────────────────────────────────────────────────
    // 5. Create admin question state
    // ────────────────────────────────────────────────────────
    await prisma.userQuestionState.create({
        data: {
            userId: admin.id,
            currentDay: 25,
            streakDays: 60,
            totalAnswered: 25,
            lastAnsweredAt: new Date(),
        }
    });

    console.log('\n✅ Seeding completed successfully!');
    console.log('─────────────────────────────────');
    console.log('Admin login: admin@mirror.app / Admin123!');
    console.log('Demo login:  felix@example.com / Mirror2026!');
    console.log('─────────────────────────────────');
}

main()
    .catch((e) => {
        console.error('❌ Seeding failed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
