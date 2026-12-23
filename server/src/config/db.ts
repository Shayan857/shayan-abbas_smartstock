// src/config/db.ts
//
// Creates a single PostgreSQL connection pool that the whole backend shares.
// Reads credentials from environment variables (loaded from .env by server.ts).

import { Pool } from "pg";

if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL is not set."
  );
}

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: true,
  },
  max: 10,
  connectionTimeoutMillis: 5000,
  idleTimeoutMillis: 30000,
});

export async function testConnection(): Promise<void> {
  const result = await pool.query<{ now: Date }>("SELECT NOW() AS now");
  console.log("PostgreSQL connected. Server time: " + result.rows[0].now);
}
