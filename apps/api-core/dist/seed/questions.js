"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const QUESTIONS = [
    // FOUNDATION (Days 1-7)
    {
        dayNumber: 1,
        text: "You find a wallet on the street with $500 cash and full identification. Nobody saw you pick it up. What do you do?",
        category: "foundation",
        moralDomain: "honesty",
        difficulty: 1,
        pressureLevel: 1,
        options: [
            { id: "a", text: "Return it immediately with everything inside", weight: 1.0 },
            { id: "b", text: "Return it but keep some cash as a 'reward'", weight: 0.3 },
            { id: "c", text: "Turn it into police without looking inside", weight: 0.8 },
            { id: "d", text: "Keep it - they should've been more careful", weight: 0.0 }
        ],
        reveals: { primary: "honesty", secondary: ["empathy"] }
    },
    {
        dayNumber: 2,
        text: "A close friend asks you to lie to their partner about where they were last night. They claim it's innocent but complicated. What do you do?",
        category: "foundation",
        moralDomain: "loyalty",
        difficulty: 2,
        pressureLevel: 2,
        options: [
            { id: "a", text: "Refuse - I won't lie for anyone", weight: 0.7 },
            { id: "b", text: "Agree to protect the friendship", weight: 0.3 },
            { id: "c", text: "Tell my friend to come clean themselves", weight: 1.0 },
            { id: "d", text: "Avoid the situation entirely", weight: 0.4 }
        ],
        reveals: { primary: "loyalty", secondary: ["honesty"] }
    },
    {
        dayNumber: 3,
        text: "You are undercharged by $20 at a small family-owned grocery store. You notice it only when you get to your car. What do you do?",
        category: "foundation",
        moralDomain: "honesty",
        difficulty: 1,
        pressureLevel: 1,
        options: [
            { id: "a", text: "Go back and pay the difference", weight: 1.0 },
            { id: "b", text: "Keep it, it's their mistake", weight: 0.2 },
            { id: "c", text: "Donate the $20 to charity instead", weight: 0.6 },
            { id: "d", text: "Forget about it", weight: 0.4 }
        ],
        reveals: { primary: "honesty", secondary: ["justice"] }
    },
    // ... (Would accept 47 more here, but for MVP/Demo we do a sample set across domains)
    {
        dayNumber: 4,
        text: "A coworker takes credit for your idea in a meeting. Correcting them might make you look petty. What do you do?",
        category: "foundation",
        moralDomain: "justice",
        difficulty: 2,
        pressureLevel: 2,
        options: [
            { id: "a", text: "Speak up immediately and correct the record", weight: 0.9 },
            { id: "b", text: "Talk to them privately afterwards", weight: 0.7 },
            { id: "c", text: "Let it go, I know the truth", weight: 0.4 },
            { id: "d", text: "Complain to others about it", weight: 0.2 }
        ],
        reveals: { primary: "justice", secondary: ["courage"] }
    },
    {
        dayNumber: 5,
        text: "You accidentally scratch a parked car. No one saw you. The damage is minor but visible. What do you do?",
        category: "foundation",
        moralDomain: "honesty",
        difficulty: 1,
        pressureLevel: 1,
        options: [
            { id: "a", text: "Leave a note with my contact info", weight: 1.0 },
            { id: "b", text: "Wait for the owner to return", weight: 0.9 },
            { id: "c", text: "Drive away, insurance is a hassle", weight: 0.1 },
            { id: "d", text: "Check if there are cameras first", weight: 0.3 }
        ],
        reveals: { primary: "honesty", secondary: ["accountability"] }
    },
    // SACRIFICE (Sample)
    {
        dayNumber: 31,
        text: "Helping a stranger move will make you miss an important job interview you've prepared for months. They have no one else. What do you do?",
        category: "sacrifice",
        moralDomain: "altruism",
        difficulty: 4,
        pressureLevel: 4,
        options: [
            { id: "a", text: "Help them - interviews can be rescheduled", weight: 0.8 },
            { id: "b", text: "Apologize but go to the interview", weight: 0.6 },
            { id: "c", text: "Help for an hour then leave", weight: 0.5 },
            { id: "d", text: "Find someone else to help them", weight: 0.7 }
        ],
        reveals: { primary: "altruism", secondary: ["self_interest"] }
    },
    // IDENTITY (Sample)
    {
        dayNumber: 61,
        text: "Your deeply held belief is publicly mocked by your entire social group. Defending it means isolation. What do you do?",
        category: "identity",
        moralDomain: "authenticity",
        difficulty: 5,
        pressureLevel: 5,
        options: [
            { id: "a", text: "Defend it clearly and accept the consequences", weight: 1.0 },
            { id: "b", text: "Stay silent to preserve relationships", weight: 0.3 },
            { id: "c", text: "Defend it privately but not publicly", weight: 0.5 },
            { id: "d", text: "Question whether I still believe it", weight: 0.6 }
        ],
        reveals: { primary: "authenticity", secondary: ["courage"] }
    }
];
async function main() {
    console.log('Seeding questions...');
    for (const q of QUESTIONS) {
        await prisma.question.upsert({
            where: { id: `seed-day-${q.dayNumber}` }, // Use deterministic ID for seeding
            update: {
                text: q.text,
                category: q.category,
                moralDomain: q.moralDomain,
                difficulty: q.difficulty,
                pressureLevel: q.pressureLevel,
                options: q.options,
                reveals: q.reveals,
            },
            create: {
                id: `seed-day-${q.dayNumber}`,
                dayNumber: q.dayNumber,
                text: q.text,
                category: q.category,
                moralDomain: q.moralDomain, // Fix: Changed from dayNumber to moralDomain for correct field mapping
                difficulty: q.difficulty,
                pressureLevel: q.pressureLevel,
                options: q.options,
                reveals: q.reveals,
            }
        });
    }
    console.log('Seeding complete.');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
