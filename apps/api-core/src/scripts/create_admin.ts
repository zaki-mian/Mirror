import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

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

    const passwordHash = await bcrypt.hash(password, 10);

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
