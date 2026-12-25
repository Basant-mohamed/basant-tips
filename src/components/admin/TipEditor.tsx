"use client";

import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { marked } from "marked";
import { deleteTip, saveTip } from "@/app/admin/actions";
import type { TipDoc } from "@/lib/tips";

const field = "mt-1 w-full rounded-xl border border-line bg-white px-4 py-2.5 outline-none ring-brand/40 focus:ring-2";
const toSlug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
const languages = [
  { id: "en", label: "English", dir: "ltr" },
  { id: "ar", label: "العربية", dir: "rtl" },
] as const;

export default function TipEditor({ initial, isNew, builtIn, edited }: { initial: TipDoc; isNew: boolean; builtIn: boolean; edited: boolean }) {
  const [tip, setTip] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [original, setOriginal] = useState(isNew ? "" : initial.slug);
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [preview, setPreview] = useState(false);
  const [slugTouched, setSlugTouched] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string }>();
  const [pending, start] = useTransition();
  const dirty = JSON.stringify(tip) !== JSON.stringify(saved);
  const dir = languages.find((l) => l.id === lang)!.dir;

  // Warn before leaving with unsaved changes.
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (dirty) e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const change = (patch: Partial<TipDoc>) => {
    setTip((t) => ({ ...t, ...patch }));
    setMessage(undefined);
  };

  const save = (published: boolean) =>
    start(async () => {
      const next = { ...tip, published };
      const result = await saveTip(next, original);
      if (result.error) return setMessage({ ok: false, text: `Not saved: ${result.error}` });
      setTip(next);
      setSaved(next);
      setOriginal(next.slug);
      window.history.replaceState(null, "", `/admin/tips/edit?slug=${next.slug}`);
      setMessage({ ok: true, text: published ? "Published. It's on the site now." : "Draft saved. It isn't on the site." });
    });

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 pb-32">
      <Link href="/admin/tips" className="font-bold text-brand">← All tips</Link>
      <h1 className="mt-3 text-2xl font-black">{original ? "Edit tip" : "New tip"}</h1>

      <div className="mt-6 flex gap-2">
        {languages.map((l) => (
          <button
            key={l.id}
            type="button"
            aria-pressed={lang === l.id}
            onClick={() => setLang(l.id)}
            className={`rounded-full px-5 py-2 font-bold ${lang === l.id ? "bg-brand text-white" : "bg-white text-ink/70"}`}
          >
            {l.label}
          </button>
        ))}
        <button type="button" aria-pressed={preview} onClick={() => setPreview((p) => !p)} className="btn-outline ms-auto">
          {preview ? "Back to writing" : "Preview"}
        </button>
      </div>

      {preview ? (
        <article dir={dir} lang={lang} className="mt-6 rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="text-3xl font-extrabold">{tip.title[lang]}</h2>
          <div
            className="prose mt-6 max-w-none prose-pre:bg-ink prose-code:before:content-none prose-code:after:content-none [&_pre]:text-left [&_pre]:[direction:ltr]"
            dangerouslySetInnerHTML={{ __html: marked.parse(tip.body[lang], { async: false }) }}
          />
        </article>
      ) : (
        <div className="mt-6 space-y-5">
          <label className="block">
            <span className="text-sm font-bold">Title</span>
            <input
              id="title"
              dir={dir}
              value={tip.title[lang]}
              onChange={(e) => {
                const title = { ...tip.title, [lang]: e.target.value };
                change({ title, ...(!original && !slugTouched ? { slug: toSlug(title.en) } : {}) });
              }}
              className={field}
            />
          </label>
          <label className="block">
            <span className="text-sm font-bold">Short description (shown on cards and in Google)</span>
            <textarea
              id="description"
              dir={dir}
              rows={2}
              value={tip.description[lang]}
              onChange={(e) => change({ description: { ...tip.description, [lang]: e.target.value } })}
              className={field}
            />
          </label>
          <label className="block">
            <span className="text-sm font-bold">The tip</span>
            <textarea
              id="body"
              dir={dir}
              rows={18}
              style={{ unicodeBidi: "plaintext" }}
              value={tip.body[lang]}
              onChange={(e) => change({ body: { ...tip.body, [lang]: e.target.value } })}
              className={`${field} leading-relaxed`}
            />
            <span className="mt-1 block text-xs text-ink/60">
              ## Heading · **bold** · - list item · [link](https://…) · put code between two lines of ```
            </span>
          </label>

          <div className="grid gap-4 md:grid-cols-3">
            <label className="block">
              <span className="text-sm font-bold">Topic</span>
              <select value={tip.pillar} onChange={(e) => change({ pillar: e.target.value as TipDoc["pillar"] })} className={field}>
                <option value="front-end">Front-end</option>
                <option value="code-quality">Code quality & thinking</option>
                <option value="career">Leadership & career</option>
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-bold">Date</span>
              <input type="date" value={tip.date} onChange={(e) => change({ date: e.target.value })} className={field} />
            </label>
            <label className="block">
              <span className="text-sm font-bold">Page address</span>
              <input
                id="slug"
                dir="ltr"
                disabled={!!original}
                value={tip.slug}
                placeholder="my-new-tip"
                onChange={(e) => {
                  setSlugTouched(true);
                  change({ slug: e.target.value });
                }}
                className={`${field} disabled:opacity-60`}
              />
            </label>
          </div>

          {original && (edited || !builtIn) && (
            <button
              type="button"
              disabled={pending}
              onClick={() => {
                if (confirm(builtIn ? "Go back to the original text of this tip? Your changes are removed." : "Delete this tip?"))
                  start(() => deleteTip(original));
              }}
              className="text-sm font-semibold text-brand-deep hover:underline"
            >
              {builtIn ? "Restore original text" : "Delete tip"}
            </button>
          )}
        </div>
      )}

      {/* Save bar */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-sand bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <p role="status" className={`text-sm font-semibold ${message?.ok === false ? "text-brand-deep" : "text-ink/70"}`}>
            {message?.text ?? (dirty ? "You have unsaved changes." : saved.published ? "Published." : "Draft.")}
          </p>
          <div className="flex gap-2">
            <button type="button" disabled={pending} onClick={() => save(false)} className="btn-outline disabled:opacity-50">
              {saved.published ? "Unpublish" : "Save draft"}
            </button>
            <button type="button" disabled={pending} onClick={() => save(true)} className="btn-gradient disabled:opacity-50">
              {pending ? "Saving…" : saved.published ? "Save & publish" : "Publish"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
