"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { endSession, passwordMatches, requireAdmin, startSession } from "@/lib/admin/auth";
import { LANDING_TAG, landingSchema, saveLanding } from "@/lib/content/landing";
import { updateMessages } from "@/lib/admin/messages";

export type LoginState = { error?: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const password = String(formData.get("password") ?? "");
  if (!passwordMatches(password)) {
    // Slow down guessing a little.
    await new Promise((r) => setTimeout(r, 800));
    return { error: "Wrong password." };
  }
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
