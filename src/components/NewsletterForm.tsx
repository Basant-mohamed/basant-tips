"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { subscribe, type FormState } from "@/lib/actions";

export default function NewsletterForm({ source = "newsletter", title, text }: { source?: string; title?: string; text?: string }) {
  const t = useTranslations();
  const [state, action, pending] = useActionState<FormState, FormData>(subscribe, { ok: false });

  return (
    <section className="relative isolate overflow-hidden rounded-[2.5rem] bg-linear-to-br from-brand to-brand-deep p-8 text-white md:p-12">
      <span aria-hidden="true" className="absolute -top-16 -right-16 -z-10 h-56 w-56 rounded-full bg-white/10" />
      <span aria-hidden="true" className="absolute -bottom-20 left-1/4 -z-10 h-48 w-48 rounded-full bg-white/10" />
      <h2 className="font-script text-3xl md:text-4xl">{title ?? t("newsletter.title")}</h2>
      <p className="mt-2 text-white/90">{text ?? t("newsletter.text")}</p>
      {state.ok ? (
        <p role="status" className="mt-6 rounded-xl bg-white/15 p-4 font-semibold">
          {t("newsletter.done")}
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
