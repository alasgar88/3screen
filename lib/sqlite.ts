// lib/sqlite.ts
import sqlite3 from 'sqlite3';
import path from 'path';

let dbInstance: sqlite3.Database | null = null;

function initDb(): sqlite3.Database {
  if (!dbInstance) {
    dbInstance = new sqlite3.Database(
      path.join(process.cwd(), 'stocks.db'),
      (err) => {
        if (err) {
          console.error('❌ Failed to connect to SQLite DB:', err.message);
        } else {
          console.log('✅ Connected to SQLite DB');
        }
      }
    );
  }
  return dbInstance;
}

export const db = initDb();
