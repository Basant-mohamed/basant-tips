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

/* ---------- Lists (newest first), used for contact messages ---------- */

export async function redisCommand(command: (string | number)[]) {
  const res = await fetch(url!, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Database request failed (${res.status})`);
  return ((await res.json()) as { result: unknown }).result;
}

/** Adds an item at the front of a list, keeping at most `max` items. */
export async function listPush(key: string, item: unknown, max = 1000): Promise<void> {
  if (storeKind === "redis") {
    await redisCommand(["LPUSH", key, JSON.stringify(item)]);
    await redisCommand(["LTRIM", key, 0, max - 1]);
    return;
  }
  if (storeKind === "local") {
    const items = (await listAll(key)) as unknown[];
    await writeDoc(key, [item, ...items].slice(0, max));
    return;
  }
  throw new Error("No database is connected.");
}

export async function listAll(key: string): Promise<unknown[]> {
  if (storeKind === "redis") {
    const raw = (await redisCommand(["LRANGE", key, 0, -1])) as string[] | null;
    return (raw ?? []).map((s) => JSON.parse(s));
  }
  if (storeKind === "local") {
    const doc = await readDoc(key);
    return Array.isArray(doc) ? doc : [];
  }
  return [];
}

/** Replaces the whole list (for marking as read and deleting; the list is small). */
export async function listReplace(key: string, items: unknown[]): Promise<void> {
  if (storeKind === "redis") {
    await redisCommand(["DEL", key]);
    if (items.length) await redisCommand(["RPUSH", key, ...items.map((i) => JSON.stringify(i))]);
    return;
  }
  await writeDoc(key, items);
}
