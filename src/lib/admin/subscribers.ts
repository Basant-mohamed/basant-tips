import { listAll, listPush, listReplace } from "@/lib/content/store";

export type Subscriber = {
  email: string;
  /** Where on the site they signed up. */
  source: string;
  locale: string;
  createdAt: string;
  /** Whether Brevo has the address. */
  synced: boolean;
};

const KEY = "subscribers";
const MAX = 50_000;

/**
 * Sign-ups are only ever added on the public side (never rewritten), so two people signing up at the
 * same moment can't erase each other. Repeats of one email are merged when reading.
 */
export async function saveSubscriber(s: Omit<Subscriber, "createdAt">): Promise<void> {
  const same = ((await listAll(KEY)) as Subscriber[]).filter((x) => x.email === s.email);
  if (same.length && (!s.synced || same.some((x) => x.synced))) return;
  await listPush(KEY, { ...s, createdAt: new Date().toISOString() }, MAX);
}

/** One entry per email, newest sign-up first, dated from the first time they signed up. */
export async function getSubscribers(): Promise<Subscriber[]> {
  const byEmail = new Map<string, Subscriber>();
  for (const s of [...((await listAll(KEY)) as Subscriber[])].reverse()) {
    const first = byEmail.get(s.email);
    if (first) first.synced ||= s.synced;
    else byEmail.set(s.email, { ...s });
  }
  return [...byEmail.values()].reverse();
}

export async function removeSubscriber(email: string): Promise<void> {
  await listReplace(KEY, ((await listAll(KEY)) as Subscriber[]).filter((s) => s.email !== email));
}
