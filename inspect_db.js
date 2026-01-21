import pg from 'pg';

const { Client } = pg;

const connectionString = 'postgresql://postgres:Vtubelgaum123%23@db.asoyyccrjhlfmizinqod.supabase.co:5432/postgres';

const client = new Client({
    connectionString,
    ssl: {
        rejectUnauthorized: false
    }
});

async function inspect() {
    try {
        await client.connect();
        console.log('Connected successfully.');

        const res = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `);

        console.log('Tables in public schema:');
        res.rows.forEach(row => console.log(`- ${row.table_name}`));

        await client.end();
    } catch (err) {
        console.error('Connection error:', err);
    }
}

inspect();
