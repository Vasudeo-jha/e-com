import app from "./src/app.js";
import { env } from "./src/config/env.js";
import { pool } from "./src/config/db.js";

async function start() {
  // Fail fast if the database is unreachable.
  await pool.query("SELECT 1");
  console.log(`Connected to PostgreSQL database "${env.DATABASE_NAME}"`);

  const server = app.listen(env.PORT, () => {
    console.log(`API running on http://localhost:${env.PORT}/api/v1`);
    console.log(`Docs at      http://localhost:${env.PORT}/api/docs`);
  });

  const shutdown = (signal) => {
    console.log(`${signal} received, shutting down...`);
    server.close(async () => {
      await pool.end();
      process.exit(0);
    });
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

start().catch((err) => {
  console.error("Failed to start server:", err.message);
  process.exit(1);
});
