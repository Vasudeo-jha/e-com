import pg from "pg";
import { env } from "./env.js";

const { Pool, types } = pg;

// Return NUMERIC (money) as JS numbers instead of strings.
// NUMERIC(12,2) values stay well within float64's exact-integer range.
types.setTypeParser(types.builtins.NUMERIC, (value) => (value === null ? null : Number(value)));
// Return BIGINT (e.g. COUNT(*)) as numbers.
types.setTypeParser(types.builtins.INT8, (value) => (value === null ? null : Number(value)));

export const pool = new Pool({
  host: env.DATABASE_HOST,
  port: env.DATABASE_PORT,
  database: env.DATABASE_NAME,
  user: env.DATABASE_USER,
  password: env.DATABASE_PASSWORD,
  ssl: env.DATABASE_SSL ? { rejectUnauthorized: false } : false,
  max: env.DATABASE_POOL_MAX,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 5_000,
});

pool.on("error", (err) => {
  console.error("Unexpected PostgreSQL pool error:", err);
});

/**
 * Run a parameterized query. Always pass user input via `params`, never by
 * string concatenation.
 *   query("SELECT * FROM users WHERE id = $1", [id])
 */
export function query(text, params) {
  return pool.query(text, params);
}

/**
 * Run `fn` inside a transaction. `fn` receives a dedicated client; use
 * `client.query(...)` for every statement that must be atomic.
 *   await withTransaction(async (client) => { ... });
 */
export async function withTransaction(fn) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await fn(client);
    await client.query("COMMIT");
    return result;
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}
