"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
async function createAdmin() {
    console.log('🚀 Creating Admin User...');
    const email = 'admin@mirror.com';
    const password = 'password123';
    const firstName = 'Admin';
    const lastName = 'User';
    // Check if exists
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
        console.log('⚠️ Admin already exists.');
        return;
    }
    const passwordHash = await bcryptjs_1.default.hash(password, 10);
    const user = await prisma.user.create({
        data: {
            email,
            passwordHash,
            firstName,
            lastName,
            role: 'ADMIN',
            tier: 'DIAMOND',
            authenticityScore: 100.0
        }
    });
    console.log(`✅ Admin created: ${user.email} (${user.id})`);
}
createAdmin()
    .catch(e => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
