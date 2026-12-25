import { DatabaseSync } from "node:sqlite";
import { createHash } from "node:crypto";
import { isIP } from "node:net";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
let db: DatabaseSync | undefined;
// Single host, shared persistent directory across Node workers.
export function allowed(req: Request, scope: string, limit: number) {
  try {
    if (!db) {
      const dir = process.env.RATE_LIMIT_DIR || ".alliance-runtime";
      mkdirSync(dir, { recursive: true, mode: 0o700 });
      const connection = new DatabaseSync(join(dir, "limits.sqlite"));
      connection.exec(
        "PRAGMA busy_timeout=2500; CREATE TABLE IF NOT EXISTS buckets (key TEXT PRIMARY KEY, expires INTEGER, hits INTEGER)",
      );
      db = connection;
    }
    const addr =
      process.env.TRUST_PROXY === "true"
        ? req.headers.get("x-real-ip") || ""
        : "";
    const now = Date.now();
    const key = createHash("sha256")
      .update(scope + ":" + (isIP(addr) ? addr : "shared"))
      .digest("hex");
    db.prepare("DELETE FROM buckets WHERE expires<=?").run(now);
    const row = db
      .prepare(
        "INSERT INTO buckets VALUES(?,?,1) ON CONFLICT(key) DO UPDATE SET hits=hits+1 RETURNING hits",
      )
      .get(key, now + 60000);
    return Number(row?.hits) <= limit;
  } catch {
    return false;
  }
}
export async function jsonBody(req: Request) {
  if (
    req.headers.get("content-type")?.split(";")[0] !== "application/json" ||
    !req.body
  )
    return null;
  const reader = req.body.getReader(),
    decoder = new TextDecoder();
  let size = 0,
    body = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 16384) {
        await reader.cancel();
        return null;
      }
      body += decoder.decode(value, { stream: true });
    }
    const data = JSON.parse(body + decoder.decode());
    return data && typeof data === "object" && !Array.isArray(data)
      ? data
      : null;
  } catch {
    return null;
  }
}
