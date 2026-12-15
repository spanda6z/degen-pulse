/**
 * Railway Postgres client (pg).
 * Uses DATABASE_URL from Railway (auto-injected when you link a Postgres service).
 */

import { Pool, type QueryResultRow } from "pg";

declare global {
  // eslint-disable-next-line no-var
  var __degenPool: Pool | undefined;
}

function createPool(): Pool {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not set. Link a Railway Postgres service or set DATABASE_URL in variables."
    );
  }

  return new Pool({
    connectionString,
    ssl:
      process.env.DATABASE_SSL === "false"
        ? false
        : { rejectUnauthorized: false },
    max: 10,
  });
}

export function getPool(): Pool {
  if (process.env.NODE_ENV === "production") {
    return createPool();
  }
  if (!global.__degenPool) {
    global.__degenPool = createPool();
  }
  return global.__degenPool;
}

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[]
) {
  const pool = getPool();
  return pool.query<T>(text, params);
}

/** Returns empty rows instead of throwing when DATABASE_URL is missing. */
export async function querySafe<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[]
) {
  if (!process.env.DATABASE_URL) {
    return { rows: [] as T[], rowCount: 0 };
  }
  try {
    return await query<T>(text, params);
  } catch (err) {
    console.error("[db] query failed", err);
    return { rows: [] as T[], rowCount: 0 };
  }
}
