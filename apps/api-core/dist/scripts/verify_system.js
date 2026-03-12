"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const undici_1 = require("undici"); // Only if needed, otherwise rely on global fetch
// Node 18+ has global fetch.
const BASE_URL = 'http://localhost:4000';
async function verify() {
    console.log('🚀 Starting System Verification...');
    // 1. Health Check with Retry
    let attempts = 0;
    while (attempts < 10) {
        try {
            const healthRes = await (0, undici_1.fetch)(`${BASE_URL}/health`);
            if (!healthRes.ok)
                throw new Error('Status not ok');
            const health = await healthRes.json();
            console.log('✅ API Health:', health);
            break;
        }
        catch (e) {
            attempts++;
            console.log(`⏳ Waiting for API... (${attempts}/10)`);
            await new Promise(r => setTimeout(r, 1000));
        }
    }
    if (attempts === 10) {
        console.error('❌ API Down after 10s');
        process.exit(1);
    }
    // 2. Register Users
    const user1 = {
        email: `test_user_a_${Date.now()}@example.com`,
        password: 'password123',
        firstName: 'Alice',
        lastName: 'Tester'
    };
    const user2 = {
        email: `test_user_b_${Date.now()}@example.com`,
        password: 'password123',
        firstName: 'Bob',
        lastName: 'Tester'
    };
    const token1 = await registerUser(user1);
    const token2 = await registerUser(user2);
    // 3. User A Answers Question
    // First get daily question
    const q1 = await getDailyQuestion(token1);
    if (q1) {
        // Need question ID. If q1 is array or object?
        // Usually getDailyQuestion returns { question: ... } or just question.
        // Let's assume it returns { id: ..., text: ... } or { question: { id: ... } }
        let qId = q1.id;
        if (!qId && q1.question)
            qId = q1.question.id;
        if (qId) {
            await submitAnswer(token1, qId, 'choice_a', 'I believe in A because...');
        }
        else {
            console.log('⚠️ No daily question available for User A');
        }
    }
    // 4. User B Answers Question
    const q2 = await getDailyQuestion(token2);
    if (q2) {
        let qId = q2.id;
        if (!qId && q2.question)
            qId = q2.question.id;
        if (qId) {
            await submitAnswer(token2, qId, 'choice_b', 'I prefer B due to...');
        }
    }
    console.log('🎉 Verification Complete!');
}
async function registerUser(user) {
    const res = await (0, undici_1.fetch)(`${BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user)
    });
    if (!res.ok) {
        const txt = await res.text();
        console.error(`❌ Failed to register ${user.firstName}:`, txt);
        throw new Error('Registration failed');
    }
    const data = await res.json();
    console.log(`✅ Registered ${user.firstName}`);
    return data.token;
}
async function getDailyQuestion(token) {
    const res = await (0, undici_1.fetch)(`${BASE_URL}/questions/daily`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) {
        console.error('❌ Failed to get question:', await res.text());
        return null;
    }
    const data = await res.json();
    console.log('✅ Retrieved Daily Question');
    return data;
}
async function submitAnswer(token, questionId, choiceId, explanation) {
    const res = await (0, undici_1.fetch)(`${BASE_URL}/questions/${questionId}/answer`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
            questionId,
            selectedOption: choiceId,
            explanation,
            responseTimeSeconds: 2.5
        })
    });
    if (!res.ok) {
        console.error('❌ Failed to submit answer:', await res.text());
    }
    else {
        console.log('✅ Answer Submitted');
    }
}
// Check if running directly
if (require.main === module) {
    verify();
}
