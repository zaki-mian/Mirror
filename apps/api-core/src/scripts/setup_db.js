const { Client } = require('pg');

async function setup() {
    const client = new Client({
        connectionString: 'postgresql://secant@localhost:5432/postgres'
    });

    try {
        await client.connect();
        console.log('✅ Connected as secant to postgres db');

        // Check if user exists
        const userRes = await client.query("SELECT 1 FROM pg_roles WHERE rolname='mirror_user'");
        if (userRes.rowCount === 0) {
            console.log('Creating mirror_user...');
            await client.query("CREATE USER mirror_user WITH PASSWORD 'mirror_password' CREATEDB");
        } else {
            console.log('mirror_user exists.');
        }

        // Check if db exists
        const dbRes = await client.query("SELECT 1 FROM pg_database WHERE datname='mirror_db'");
        if (dbRes.rowCount === 0) {
            console.log('Creating mirror_db...');
            await client.query("CREATE DATABASE mirror_db OWNER mirror_user");
        } else {
            console.log('mirror_db exists.');
        }

        // Grant privileges just in case
        await client.query("GRANT ALL PRIVILEGES ON DATABASE mirror_db TO mirror_user");
        // Also grant schema usage if needed (Postgres 15+)
        // We might need to connect to mirror_db to do that.

        console.log('✅ Setup complete.');
    } catch (e) {
        console.error('❌ Setup failed:', e);
    } finally {
        await client.end();
    }
}

setup();
