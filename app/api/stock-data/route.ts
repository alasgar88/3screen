import '@/lib/init-server'; // ✅ triggers DB connection ONCE on first API hit
import { db } from '@/lib/sqlite';
import { NextRequest } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const symbol = searchParams.get('symbol');

  if (!symbol) {
    return new Response(JSON.stringify({ error: 'Symbol is required' }), {
      status: 400,
    });
  }

  return new Promise((resolve) => {
    db.all(
      `SELECT * FROM stock_historical WHERE symbol = ? ORDER BY date ASC`,
      [symbol],
      (err, rows) => {
        if (err) {
          console.error('DB error:', err.message);
          resolve(
            new Response(JSON.stringify({ error: 'DB error' }), {
              status: 500,
            })
          );
        } else {
          resolve(
            new Response(JSON.stringify(rows), {
              status: 200,
              headers: { 'Content-Type': 'application/json' },
            })
          );
        }
      }
    );
  });
}
