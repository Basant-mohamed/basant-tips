"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { sendContact, type FormState } from "@/lib/actions";

const field = "w-full rounded-xl border border-sand bg-white px-4 py-3 focus:border-brand";

export default function ContactForm() {
  const t = useTranslations();
  const [state, action, pending] = useActionState<FormState, FormData>(sendContact, { ok: false });

  if (state.ok) {
    return (
      <p role="status" className="rounded-2xl bg-white p-6 font-semibold text-brand-deep">
        {t("contact.sent")}
      </p>
    );
  }

  return (
    <form action={action} className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
      <div>
        <label htmlFor="name" className="mb-1 block font-semibold">{t("contact.name")}</label>
        <input id="name" name="name" required minLength={2} maxLength={80} className={field} />
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block font-semibold">{t("contact.email")}</label>
        <input id="email" name="email" type="email" required dir="ltr" className={field} />
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block font-semibold">{t("contact.message")}</label>
        <textarea id="message" name="message" required minLength={10} maxLength={4000} rows={5} className={field} />
      </div>
      <div className="hidden" aria-hidden="true">
        <input name="company" tabIndex={-1} autoComplete="off" />
      </div>
      {state.error && (
        <p role="alert" className="font-semibold text-brand-deep">
          {t(`errors.${state.error}`)}
        </p>
      )}
      <button disabled={pending} className="rounded-full bg-brand px-8 py-3 font-bold text-white hover:bg-brand-deep disabled:opacity-60">
        {pending ? t("contact.sending") : t("contact.send")}
      </button>
    </form>
  );
}
