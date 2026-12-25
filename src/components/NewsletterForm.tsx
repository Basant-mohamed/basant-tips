"use client";

import { useActionState } from "react";
import type React from "react";
import { useLocale, useTranslations } from "next-intl";
import { subscribe, type FormState } from "@/lib/actions";

/**
 * Tips sign-up. "banner" is a light bordered box for pages; "dark" sits on the dark footer.
 */
export default function NewsletterForm({
  source = "newsletter",
  title,
  text,
  variant = "banner",
  eyebrow,
}: {
  source?: string;
  title?: React.ReactNode;
  text?: string;
  variant?: "banner" | "dark";
  eyebrow?: string;
}) {
  const t = useTranslations();
  const locale = useLocale();
  const [state, action, pending] = useActionState<FormState, FormData>(subscribe, { ok: false });
  const dark = variant === "dark";

  return (
    <section className={dark ? "" : "rounded-xl border border-line bg-cream p-8 md:p-10"}>
      {eyebrow && (
        <p className={`text-xs font-bold uppercase tracking-[0.18em] ${dark ? "text-white/50" : "text-brand"}`}>{eyebrow}</p>
      )}
      <h2 className={`${eyebrow ? "mt-3" : ""} text-2xl font-bold tracking-tight md:text-3xl`}>{title ?? t("newsletter.title")}</h2>
      <p className={`mt-2 ${dark ? "text-white/60" : "text-muted"}`}>{text ?? t("newsletter.text")}</p>
      {state.ok ? (
        <p
          role="status"
          className={`mt-6 rounded-lg p-4 font-semibold ${dark ? "bg-white/10" : "border border-line bg-white text-ink"}`}
        >
          {t("newsletter.done")}
        </p>
      ) : (
        <form action={action} className="mt-6 flex max-w-xl flex-col gap-3 sm:flex-row">
          <input type="hidden" name="source" value={source} />
          <input type="hidden" name="locale" value={locale} />
          <label htmlFor={`nl-${source}`} className="sr-only">
            {t("newsletter.placeholder")}
          </label>
          <input
            id={`nl-${source}`}
            type="email"
            name="email"
            required
            dir="ltr"
            placeholder={t("newsletter.placeholder")}
            className={`min-w-0 flex-1 rounded-lg px-4 py-3 outline-none ring-brand/50 focus:ring-2 ${
              dark ? "bg-white/10 text-white placeholder:text-white/40" : "border border-line bg-white text-ink placeholder:text-ink/40"
            }`}
          />
          <button disabled={pending} className="btn-gradient disabled:opacity-60">
            {pending ? "…" : t("newsletter.button")}
          </button>
        </form>
      )}
      {state.error && (
        <p role="alert" className={`mt-3 font-semibold ${dark ? "text-brand" : "text-brand-deep"}`}>
          {t(`errors.${state.error}`)}
        </p>
      )}
    </section>
  );
}
