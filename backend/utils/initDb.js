const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '../.env') });

async function initDatabase() {
  const host = process.env.DB_HOST || 'localhost';
  const user = process.env.DB_USER || 'root';
  const password = process.env.DB_PASSWORD || '';

  console.log(`Connecting to MySQL server at ${host}...`);

  try {
    // 1. Connect without selecting a database first
    const connection = await mysql.createConnection({
      host,
      user,
      password,
      multipleStatements: true
    });

    console.log('Connected! Executing schema.sql...');

    // 2. Read and run schema.sql
    const schemaSql = fs.readFileSync(
      path.join(__dirname, '../database/schema.sql'),
      'utf8'
    );
    await connection.query(schemaSql);
    console.log('Schema created successfully.');

    // 3. Read and run seed.sql
    console.log('Executing seed.sql...');
    const seedSql = fs.readFileSync(
      path.join(__dirname, '../database/seed.sql'),
      'utf8'
    );
    await connection.query(seedSql);
    console.log('Database seeded successfully with initial data!');

    await connection.end();
    process.exit(0);
  } catch (error) {
    console.error('Database initialization failed:', error.message);
    process.exit(1);
  }
}

initDatabase();