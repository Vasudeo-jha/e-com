import { query } from "../config/db.js";
import { sendSuccess } from "../utils/response.js";

export async function getHealth(_req, res) {
  const { rows } = await query("SELECT NOW() AS db_time");
  sendSuccess(res, {
    message: "Service is healthy",
    data: { status: "ok", database: "connected", dbTime: rows[0].db_time },
  });
}
