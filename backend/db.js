import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function initDB() {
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
  await pool.query(query);
}

initDB().catch(err => console.error("Failed to initialize database:", err));

export async function getMessages() {
  const result = await pool.query('SELECT * FROM messages ORDER BY created_at DESC');
  return result.rows.map(row => ({
    id: row.id,
    name: row.name,
    email: row.email,
    message: row.message,
    read: row.read,
    createdAt: row.created_at
  }));
}

export async function addMessage(msg) {
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const createdAt = new Date().toISOString();
  
  const query = `
    INSERT INTO messages (id, name, email, message, read, created_at)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *;
  `;
  const values = [id, msg.name, msg.email, msg.message, false, createdAt];
  const result = await pool.query(query, values);
  const row = result.rows[0];
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    message: row.message,
    read: row.read,
    createdAt: row.created_at
  };
}

export async function markRead(id, read = true) {
  const query = `
    UPDATE messages SET read = $1 WHERE id = $2 RETURNING *;
  `;
  const result = await pool.query(query, [read, id]);
  if (result.rows.length === 0) return null;
  const row = result.rows[0];
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    message: row.message,
    read: row.read,
    createdAt: row.created_at
  };
}

export async function deleteMessage(id) {
  const query = `
    DELETE FROM messages WHERE id = $1 RETURNING *;
  `;
  const result = await pool.query(query, [id]);
  return result.rowCount > 0;
}
