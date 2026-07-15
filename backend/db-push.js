import pg from 'pg';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '.env') });

const { Client } = pg;

async function pushDb() {
  const connectionString = process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/portfolio_db';
  const url = new URL(connectionString);
  const dbName = url.pathname.slice(1);
  
  // Connect to the default 'postgres' database to create our target database
  const defaultUrl = new URL(connectionString);
  defaultUrl.pathname = '/postgres';
  
  const client = new Client({ connectionString: defaultUrl.toString() });
  
  try {
    await client.connect();
    const res = await client.query(`SELECT datname FROM pg_catalog.pg_database WHERE datname = '${dbName}'`);
    if (res.rowCount === 0) {
      console.log(`Creating database "${dbName}"...`);
      await client.query(`CREATE DATABASE "${dbName}"`);
      console.log(`Database "${dbName}" created successfully.`);
    } else {
      console.log(`Database "${dbName}" already exists.`);
    }
  } catch (err) {
    console.error('Error ensuring database exists:', err);
  } finally {
    await client.end();
  }

  // Now connect to the actual database to create tables
  const targetClient = new Client({ connectionString });
  try {
    await targetClient.connect();
    console.log("Initializing tables...");
    const query = `
      CREATE TABLE IF NOT EXISTS messages (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        message TEXT NOT NULL,
        read BOOLEAN DEFAULT false,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `;
    await targetClient.query(query);
    console.log("Tables initialized successfully.");
  } catch (err) {
    console.error('Error creating tables:', err);
  } finally {
    await targetClient.end();
  }

  console.log("Database push complete.");
  process.exit(0);
}

pushDb();
