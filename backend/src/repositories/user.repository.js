import { query } from "../config/db.js";

// Columns safe to send to clients (never password_hash).
const PUBLIC_COLUMNS = "id, name, email, phone, role, status, created_at, updated_at";

export async function findById(id, db = { query }) {
  const { rows } = await db.query(`SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`, [id]);
  return rows[0] ?? null;
}

/** Includes password_hash. Use only for login checks. */
export async function findByEmailWithPassword(email) {
  const { rows } = await query(
    `SELECT ${PUBLIC_COLUMNS}, password_hash FROM users WHERE email = $1`,
    [email]
  );
  return rows[0] ?? null;
}

export async function emailExists(email) {
  const { rows } = await query("SELECT 1 FROM users WHERE email = $1", [email]);
  return rows.length > 0;
}

export async function create({ name, email, phone, passwordHash, role = "CUSTOMER" }) {
  const { rows } = await query(
    `INSERT INTO users (name, email, phone, password_hash, role)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, phone ?? null, passwordHash, role]
  );
  return rows[0];
}
