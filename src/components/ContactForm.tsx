"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { sendContact, type FormState } from "@/lib/actions";

const field = "w-full rounded-full border-2 border-sand bg-cream px-5 py-3 transition focus:border-brand focus:bg-white";

export default function ContactForm() {
  const t = useTranslations();
  const [state, action, pending] = useActionState<FormState, FormData>(sendContact, { ok: false });

  if (state.ok) {
    return (
      <p role="status" className="rounded-4xl bg-white p-8 font-semibold text-brand-deep shadow-sm">
        {t("contact.sent")}
      </p>
    );
  }

  return (
    <form action={action} className="space-y-5 rounded-4xl bg-white p-8 shadow-[0_20px_50px_-30px_rgba(168,54,15,0.45)] md:p-10">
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
        <textarea id="message" name="message" required minLength={10} maxLength={4000} rows={5} className={field.replace("rounded-full", "rounded-3xl")} />
      </div>
      <div className="hidden" aria-hidden="true">
        <input name="company" tabIndex={-1} autoComplete="off" />
      </div>
      {state.error && (
        <p role="alert" className="font-semibold text-brand-deep">
          {t(`errors.${state.error}`)}
        </p>
      )}
      <button disabled={pending} className="btn-gradient">
        {pending ? t("contact.sending") : t("contact.send")}
      </button>
    </form>
  );
}
