const { Client } = require('pg');

const creds = [
    { user: 'mirror_user', password: 'mirror_password', db: 'mirror_db' },
    { user: 'postgres', password: 'password', db: 'mirror_db' },
    { user: 'postgres', password: 'postgres', db: 'mirror_db' },
    { user: 'postgres', password: '', db: 'mirror_db' },
    { user: 'secant', password: '', db: 'mirror_db' },
    { user: 'mirror_user', password: 'mirror_password', db: 'postgres' }, // Maybe different DB name?
    { user: 'postgres', password: '', db: 'postgres' }
];

async function probe() {
    for (const c of creds) {
        const url = `postgresql://${c.user}:${c.password}@localhost:5432/${c.db}`;
        console.log(`Trying ${c.user}:***@${c.db}...`);
        const client = new Client({ connectionString: url });
        try {
            await client.connect();
            console.log(`✅ SUCCESS: ${url}`);
            await client.end();
            process.exit(0);
        } catch (e) {
            console.log(`❌ FAILED: ${e.message}`);
        }
    }
    console.log('All attempts failed.');
    process.exit(1);
}

probe();
