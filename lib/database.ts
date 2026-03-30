import { createClient } from '@libsql/client';
import path from 'path';

const dbPath = path.join(process.cwd(), 'data', 'abotracker.db');

// Create client with local SQLite file
const db = createClient({
  url: `file:${dbPath}`,
});

let initialized = false;

export async function getDatabase() {
  if (!initialized) {
    await initDatabase();
    initialized = true;
  }
  return db;
}

export async function initDatabase() {
  // Users table
  await db.execute(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      name TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Subscriptions table
  await db.execute(`
    CREATE TABLE IF NOT EXISTS subscriptions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      amount REAL NOT NULL,
      currency TEXT DEFAULT 'EUR',
      start_date TEXT NOT NULL,
      billing_cycle TEXT NOT NULL,
      minimum_contract_months INTEGER,
      icon TEXT DEFAULT 'Package',
      color TEXT DEFAULT '#6366f1',
      category TEXT NOT NULL,
      notify_days_before INTEGER DEFAULT 30,
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
    )
  `);

  // Create indexes for better performance
  await db.execute(`
    CREATE INDEX IF NOT EXISTS idx_subscriptions_user_id 
    ON subscriptions(user_id)
  `);

  await db.execute(`
    CREATE INDEX IF NOT EXISTS idx_users_email 
    ON users(email)
  `);

  console.log('✅ Database initialized successfully');
}

// Initialize database on module load
initDatabase().catch((error) =>  
  console.error('❌ Database initialization error:', error)
);

