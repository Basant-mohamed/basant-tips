"use server";

import { z } from "zod";
import { tooMany } from "@/lib/rate-limit";
import { saveSubscriber } from "@/lib/admin/subscribers";
import { saveMessage, TOPICS, TOPIC_LABELS, type Topic } from "@/lib/admin/messages";

export type FormState = { ok: boolean; error?: "name" | "email" | "message" | "server" | "rate" };

const emailSchema = z.email();

/**
 * Saves a sign-up for the admin panel (Admin → Subscribers) and adds it to the Brevo list.
 * The visitor sees success if either worked, so an email is never lost silently.
 */
export async function subscribe(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const source = String(formData.get("source") ?? "newsletter").slice(0, 100);
  const locale = String(formData.get("locale") ?? "").slice(0, 5);
  if (!emailSchema.safeParse(email).success) return { ok: false, error: "email" };

  if (await tooMany("subscribe", 5, 600)) return { ok: false, error: "rate" };

  const synced = await addToBrevo(email, source);

  let saved = false;
  try {
    await saveSubscriber({ email, source, locale, synced });
    saved = true;
  } catch (e) {
    console.error("[newsletter] could not save the sign-up", e);
  }

  if (saved || synced) return { ok: true };
  if (process.env.NODE_ENV !== "production") {
    console.warn("[newsletter] not saved and not sent to Brevo:", email);
    return { ok: true };
  }
  return { ok: false, error: "server" };
}

async function addToBrevo(email: string, source: string): Promise<boolean> {
  const key = process.env.BREVO_API_KEY;
  const listId = Number(process.env.BREVO_LIST_ID);
  if (!key || !listId) return false;
  try {
    const res = await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: { "api-key": key, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({ email, listIds: [listId], updateEnabled: true, attributes: { SOURCE: source } }),
      signal: AbortSignal.timeout(8000),
    });
    // 201 created, 204 updated. Brevo answers 400 "duplicate" for an existing contact, which is fine.
    if (res.ok) return true;
    const body = await res.text();
    if (body.includes("duplicate")) return true;
    console.error("[newsletter] Brevo error", res.status, body);
  } catch (e) {
    console.error("[newsletter] Brevo request failed", e);
  }
  return false;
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

  if (await tooMany("contact", 5, 600)) return { ok: false, error: "rate" };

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
