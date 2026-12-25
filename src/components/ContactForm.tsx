"use client";

import { useActionState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { sendContact, type FormState } from "@/lib/actions";

const field = "w-full rounded-lg border border-line bg-white px-4 py-3 transition outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";

type Props = {
  /** When given, the form asks which offer the request is about. */
  topics?: { value: string; label: string }[];
  topic?: string;
  onTopicChange?: (value: string) => void;
};

export default function ContactForm({ topics, topic, onTopicChange }: Props = {}) {
  const t = useTranslations();
  const locale = useLocale();
  const [state, action, pending] = useActionState<FormState, FormData>(sendContact, { ok: false });

  if (state.ok) {
    return (
      <p role="status" className="rounded-xl border border-line bg-white p-8 font-semibold text-ink">
        {t("contact.sent")}
      </p>
    );
  }

  return (
    <form action={action} className="space-y-5 rounded-xl border border-line bg-white p-8 md:p-10">
      <input type="hidden" name="locale" value={locale} />
      {topics && (
        <div>
          <label htmlFor="topic" className="mb-1 block font-semibold">{t("work.topic")}</label>
          <select id="topic" name="topic" value={topic} onChange={(e) => onTopicChange?.(e.target.value)} className={field}>
            {topics.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      )}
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
        <textarea id="message" name="message" required minLength={10} maxLength={4000} rows={5} placeholder={topics ? t("work.messageHint") : undefined} className={field} />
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
