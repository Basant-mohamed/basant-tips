import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { redisCommand, storeKind } from "@/lib/content/store";

/**
 * Counts attempts per visitor to slow down bots and password guessing. Uses the database when there is one;
 * otherwise this server's memory, which is only a partial guard when several servers run.
 */
const memory = new Map<string, { count: number; ends: number }>();

/** A scrambled form of the visitor's IP address, so the address itself is never stored. */
async function visitorKey(action: string) {
  const h = await headers();
  // Set by Vercel (and most proxies); a server with no proxy in front can't trust it.
  const ip = h.get("x-real-ip") || h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  return `limit:${action}:${createHash("sha256").update(ip).digest("hex").slice(0, 24)}`;
}

function countInMemory(key: string, seconds: number) {
  const now = Date.now();
  if (memory.size > 5000) for (const [k, v] of memory) if (v.ends < now) memory.delete(k);
  const current = memory.get(key);
  const next = current && current.ends > now ? { ...current, count: current.count + 1 } : { count: 1, ends: now + seconds * 1000 };
  memory.set(key, next);
  return next.count;
}

/** Records one attempt and says whether it is over the limit for this time window. */
export async function tooMany(action: string, max: number, seconds: number): Promise<boolean> {
  const key = await visitorKey(action);
  if (storeKind === "redis") {
    try {
      const count = Number(await redisCommand(["INCR", key]));
      await redisCommand(["EXPIRE", key, seconds, "NX"]);
      return count > max;
    } catch (e) {
      console.error("[limit] database unavailable, counting in memory", e);
    }
  }
  return countInMemory(key, seconds) > max;
}

export async function clearAttempts(action: string) {
  const key = await visitorKey(action);
  memory.delete(key);
  if (storeKind === "redis") await redisCommand(["DEL", key]).catch(() => {});
}
