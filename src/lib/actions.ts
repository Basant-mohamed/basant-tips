"use server";

import { z } from "zod";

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

/** Emails a contact message to CONTACT_TO_EMAIL with Resend. */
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

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    console.warn("[contact] Resend is not configured; message from", parsed.data.email);
    return process.env.NODE_ENV === "production" ? { ok: false, error: "server" } : { ok: true };
  }

  const { name, email, message } = parsed.data;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Basant's Tips <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `Basant's Tips: message from ${name}`,
      text: `${name} <${email}>\n\n${message}`,
    }),
  });
  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text());
    return { ok: false, error: "server" };
  }
  return { ok: true };
}
