"use client";

import { useActionState } from "react";
import type React from "react";
import { WithCup } from "./CupIcon";
import { useTranslations } from "next-intl";
import { subscribe, type FormState } from "@/lib/actions";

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
  variant?: "banner" | "card";
  eyebrow?: string;
}) {
  const t = useTranslations();
  const [state, action, pending] = useActionState<FormState, FormData>(subscribe, { ok: false });

  if (variant === "card") {
    return (
      <div className="rounded-3xl bg-white p-8 text-ink shadow-xl md:p-10">
        {eyebrow && <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand">{eyebrow}</p>}
        <h2 className="mt-2 text-3xl font-black md:text-4xl">{title ?? t("newsletter.title")}</h2>
        <p className="mt-3 text-ink/70">{text ?? t("newsletter.text")}</p>
        {state.ok ? (
          <p role="status" className="mt-6 rounded-xl bg-cream p-4 font-semibold text-brand-deep">
            <WithCup>{t("newsletter.done")}</WithCup>
          </p>
        ) : (
          <form action={action} className="mt-6 flex flex-col gap-4">
            <input type="hidden" name="source" value={source} />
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
              className="w-full rounded-xl bg-cream px-5 py-3 text-ink outline-none ring-brand/40 placeholder:text-ink/50 focus:ring-2"
            />
            <button disabled={pending} className="btn-gradient self-start disabled:opacity-60">
              {pending ? "…" : t("newsletter.button")}
            </button>
          </form>
        )}
        {state.error && (
          <p role="alert" className="mt-3 font-semibold text-brand-deep">
            {t(`errors.${state.error}`)}
          </p>
        )}
      </div>
    );
  }

  return (
    <section className="relative isolate overflow-hidden rounded-[2.5rem] bg-linear-to-br from-brand to-brand-deep p-8 text-white md:p-12">
      <span aria-hidden="true" className="absolute -top-16 -right-16 -z-10 h-56 w-56 rounded-full bg-white/10" />
      <span aria-hidden="true" className="absolute -bottom-20 left-1/4 -z-10 h-48 w-48 rounded-full bg-white/10" />
      <h2 className="font-script text-3xl md:text-4xl">{title ?? t("newsletter.title")}</h2>
      <p className="mt-2 text-white/90">{text ?? t("newsletter.text")}</p>
      {state.ok ? (
        <p role="status" className="mt-6 rounded-xl bg-white/15 p-4 font-semibold">
          <WithCup>{t("newsletter.done")}</WithCup>
        </p>
      ) : (
        <form action={action} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input type="hidden" name="source" value={source} />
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
            className="min-w-0 flex-1 rounded-full px-5 py-3 text-ink placeholder:text-ink/50"
          />
          <button disabled={pending} className="rounded-full bg-ink px-6 py-3 font-bold hover:bg-black disabled:opacity-60">
            {pending ? "…" : t("newsletter.button")}
          </button>
        </form>
      )}
      {state.error && (
        <p role="alert" className="mt-3 font-semibold">
          {t(`errors.${state.error}`)}
        </p>
      )}
    </section>
  );
}
