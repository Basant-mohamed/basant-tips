"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { endSession, passwordMatches, requireAdmin, startSession } from "@/lib/admin/auth";
import { LANDING_TAG, landingSchema, saveLanding } from "@/lib/content/landing";
import { updateMessages } from "@/lib/admin/messages";
import { clearAttempts, tooMany } from "@/lib/rate-limit";
import { removeSubscriber } from "@/lib/admin/subscribers";
import { writeDoc } from "@/lib/content/store";
import { mergeTips, savedTips, tipSchema, TIPS_KEY, TIPS_TAG } from "@/lib/tips";

export type LoginState = { error?: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  // Five tries per visitor in 15 minutes; a correct password resets the count.
  if (await tooMany("login", 5, 900)) return { error: "Too many tries. Wait 15 minutes and try again." };
  const password = String(formData.get("password") ?? "");
  if (!passwordMatches(password)) {
    // Slow down guessing a little.
    await new Promise((r) => setTimeout(r, 800));
    return { error: "Wrong password." };
  }
  await clearAttempts("login");
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

export type SaveState = { ok?: boolean; error?: string; at?: number };

export async function saveContent(_prev: SaveState, formData: FormData): Promise<SaveState> {
  await requireAdmin();
  let data: unknown;
  try {
    data = JSON.parse(String(formData.get("content") ?? ""));
  } catch {
    return { error: "Could not read the form." };
  }
  const parsed = landingSchema.safeParse(data);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return { error: `${issue.path.join(" › ")}: ${issue.message}` };
  }
  try {
    await saveLanding(parsed.data);
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Saving failed." };
  }
  // Show the change on the live pages right away.
  updateTag(LANDING_TAG);
  revalidatePath("/", "layout");
  return { ok: true, at: Date.now() };
}

function refreshTips() {
  updateTag(TIPS_TAG);
  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
}

/** Saves a tip as a draft or published. `original` is the slug being edited, empty for a new tip. */
export async function saveTip(input: unknown, original: string): Promise<{ error?: string; slug?: string }> {
  await requireAdmin();
  const parsed = tipSchema.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return { error: `${issue.path.join(" › ")}: ${issue.message}` };
  }
  const tip = parsed.data;
  try {
    const saved = await savedTips();
    if (original && original !== tip.slug) return { error: "The address of a saved tip can't change." };
    if (!original && mergeTips(saved).some((t) => t.slug === tip.slug))
      return { error: "Another tip already uses this address." };
    await writeDoc(TIPS_KEY, [...saved.filter((t) => t.slug !== tip.slug), tip]);
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Saving failed." };
  }
  refreshTips();
  return { slug: tip.slug };
}

/** Removes a tip written in the panel; a built-in tip goes back to its original text. */
export async function deleteTip(slug: string) {
  await requireAdmin();
  await writeDoc(TIPS_KEY, (await savedTips()).filter((t) => t.slug !== slug));
  refreshTips();
  redirect("/admin/tips");
}

export async function deleteSubscriber(email: string) {
  await requireAdmin();
  await removeSubscriber(email);
  revalidatePath("/admin", "layout");
}

/** Messages page: mark one message read/unread, or delete it. */
export async function setMessageRead(id: string, read: boolean) {
  await requireAdmin();
  await updateMessages((list) => list.map((m) => (m.id === id ? { ...m, read } : m)));
  revalidatePath("/admin", "layout");
}

export async function deleteMessage(id: string) {
  await requireAdmin();
  await updateMessages((list) => list.filter((m) => m.id !== id));
  revalidatePath("/admin", "layout");
}
