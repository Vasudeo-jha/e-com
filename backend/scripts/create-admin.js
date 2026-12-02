// Creates the store owner's ADMIN account, or promotes an existing user to ADMIN.
// Public sign-up can only create customers, so this is the only way to get an admin.
//
//   npm run create-admin -- --email you@shop.com --name "Your Name" --password "S3cret-pass"
//
// For an existing email the role becomes ADMIN; the password changes only if --password is given.
import { parseArgs } from "node:util";
import bcrypt from "bcrypt";
import { env } from "../src/config/env.js";
import { pool } from "../src/config/db.js";
import { registerSchema } from "../src/validators/auth.validators.js";

const { values } = parseArgs({
  options: {
    email: { type: "string" },
    name: { type: "string" },
    password: { type: "string" },
  },
});

try {
  if (!values.email) throw new Error('Missing --email. Example: --email you@shop.com --name "Owner" --password "S3cret-pass"');

  const email = registerSchema.shape.email.parse(values.email);
  const { rows } = await pool.query("SELECT id FROM users WHERE email = $1", [email]);

  if (rows[0]) {
    const passwordHash = values.password
      ? await bcrypt.hash(registerSchema.shape.password.parse(values.password), env.BCRYPT_ROUNDS)
      : null;
    await pool.query(
      `UPDATE users
       SET role = 'ADMIN', status = 'ACTIVE', password_hash = COALESCE($2, password_hash)
       WHERE id = $1`,
      [rows[0].id, passwordHash]
    );
    console.log(`Updated ${email}: role is now ADMIN${passwordHash ? ", password changed" : ""}.`);
  } else {
    if (!values.password || !values.name) throw new Error("New admin needs --name and --password.");
    const { name, password } = registerSchema.parse({ name: values.name, email, password: values.password });
    const passwordHash = await bcrypt.hash(password, env.BCRYPT_ROUNDS);
    await pool.query(
      `INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, 'ADMIN')`,
      [name, email, passwordHash]
    );
    console.log(`Created admin ${email}.`);
  }
} catch (err) {
  const message = err.issues ? err.issues.map((i) => i.message).join("; ") : err.message;
  console.error(`create-admin failed: ${message}`);
  process.exitCode = 1;
} finally {
  await pool.end();
}
