// Loads database/seed.sql (development sample data).
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pool } from "../src/config/db.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SEED_FILE = path.resolve(__dirname, "../../database/seed.sql");

try {
  const sql = await fs.readFile(SEED_FILE, "utf8");
  await pool.query(sql);
  console.log("Seed data loaded.");
} catch (err) {
  console.error(`Seeding failed: ${err.message}`);
  process.exitCode = 1;
} finally {
  await pool.end();
}
