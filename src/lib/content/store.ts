import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Where the admin panel keeps the landing page content: one JSON document.
 * - Upstash Redis (works on Vercel: add the Upstash integration, it sets KV_REST_API_URL and KV_REST_API_TOKEN).
 * - Without a database: a local file .data/<key>.json (ignored by git), in development, or on a
 *   server you run yourself with CONTENT_STORE=local. On Vercel files do not persist, so use Upstash there.
 */
const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const localDir = path.join(process.cwd(), ".data");

export const storeKind: "redis" | "local" | "none" =
  url && token
    ? "redis"
    : process.env.NODE_ENV !== "production" || process.env.CONTENT_STORE === "local"
      ? "local"
      : "none";

export async function readDoc(key: string): Promise<unknown | null> {
  if (storeKind === "redis") {
    const res = await fetch(`${url}/get/${encodeURIComponent(key)}`, {
      headers: { authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Database read failed (${res.status})`);
    const { result } = (await res.json()) as { result: string | null };
    return result ? JSON.parse(result) : null;
  }
  if (storeKind === "local") {
    try {
      return JSON.parse(await fs.readFile(path.join(localDir, `${key}.json`), "utf8"));
    } catch {
      return null;
    }
  }
  return null;
}

export async function writeDoc(key: string, value: unknown): Promise<void> {
  const body = JSON.stringify(value);
  if (storeKind === "redis") {
    const res = await fetch(`${url}/set/${encodeURIComponent(key)}`, {
      method: "POST",
      headers: { authorization: `Bearer ${token}` },
      body,
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Database write failed (${res.status})`);
    return;
  }
  if (storeKind === "local") {
    await fs.mkdir(localDir, { recursive: true });
    await fs.writeFile(path.join(localDir, `${key}.json`), JSON.stringify(value, null, 2));
    return;
  }
  throw new Error("No database is connected. Add the Upstash Redis keys (KV_REST_API_URL, KV_REST_API_TOKEN).");
}
