"use server";

import { z } from "zod";
import { saveMessage, TOPICS, TOPIC_LABELS, type Topic } from "@/lib/admin/messages";

export type FormState = { ok: boolean; error?: "name" | "email" | "message" | "server" };

const emailSchema = z.email();

/** Adds an email to the Brevo list. Without Brevo keys it only logs (handy in development). */
export async function subscribe(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("email") ?? "").trim();
  const source = String(formData.get("source") ?? "newsletter").slice(0, 40);
  if (!emailSchema.safeParse(email).success) return { ok: false, error: "email" };

  const key = process.env.BREVO_API_KEY;
  const listId = Number(process.env.BREVO_LIST_ID);
  if (!key || !listId) {
    console.warn(`[newsletter] Brevo is not configured; would subscribe ${email} (${source})`);
    return process.env.NODE_ENV === "production" ? { ok: false, error: "server" } : { ok: true };
  }

  const res = await fetch("https://api.brevo.com/v3/contacts", {
    method: "POST",
    headers: { "api-key": key, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({ email, listIds: [listId], updateEnabled: true, attributes: { SOURCE: source } }),
  });
  // 201 created, 204 updated. Brevo answers 400 "duplicate" for an existing contact, which is fine.
  if (res.ok) return { ok: true };
  const body = await res.text();
  if (body.includes("duplicate")) return { ok: true };
  console.error("[newsletter] Brevo error", res.status, body);
  return { ok: false, error: "server" };
}

const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.email(),
  message: z.string().trim().min(10).max(4000),
});

/**
 * Saves a contact message for the admin panel (Admin → Messages) and emails a copy with Resend.
 * The visitor sees success if either worked, so a message is never lost silently.
 */
export async function sendContact(_prev: FormState, formData: FormData): Promise<FormState> {
  // Honeypot field: real people never fill it.
  if (formData.get("company")) return { ok: true };

  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: String(formData.get("email") ?? "").trim(),
    message: formData.get("message"),
  });
  if (!parsed.success) {
    const field = parsed.error.issues[0]?.path[0];
    return { ok: false, error: field === "name" || field === "email" || field === "message" ? field : "server" };
  }
  const { name, email, message } = parsed.data;
  const locale = String(formData.get("locale") ?? "").slice(0, 5);

  const topic = TOPICS.find((t) => t === formData.get("topic"));

  const emailed = await emailContact(name, email, message, topic);

  let saved = false;
  try {
    await saveMessage({ name, email, message, topic, locale, emailed });
    saved = true;
  } catch (e) {
    console.error("[contact] could not save the message", e);
  }

  if (saved || emailed) return { ok: true };
  if (process.env.NODE_ENV !== "production") {
    console.warn("[contact] not saved or emailed (no database or Resend); message from", email);
    return { ok: true };
  }
  return { ok: false, error: "server" };
}

async function emailContact(name: string, email: string, message: string, topic?: Topic): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Basant's Tips <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: `Basant's Tips: ${topic ? `${TOPIC_LABELS[topic]} request` : "message"} from ${name}`,
        text: `${name} <${email}>\n\n${message}`,
      }),
    });
    if (!res.ok) console.error("[contact] Resend error", res.status, await res.text());
    return res.ok;
  } catch (e) {
    console.error("[contact] Resend request failed", e);
    return false;
  }
}
