"use client";

import { useActionState, useEffect, useState } from "react";
import { saveContent, type SaveState } from "@/app/admin/actions";
import type { Landing, Pillar } from "@/lib/content/landing";

type Pair = { ar: string; en: string };
type CourseOption = { slug: string; title: string; image?: string };

const tabs = [
  { id: "hero", label: "Texts & hero" },
  { id: "course", label: "Featured course" },
  { id: "topics", label: "Topics" },
  { id: "testimonials", label: "Testimonials" },
  { id: "about", label: "About page" },
] as const;
type Tab = (typeof tabs)[number]["id"];

const topicNames: Record<Pillar, string> = {
  "front-end": "Front-end",
  "code-quality": "Code quality & thinking",
  career: "Leadership & career",
};

export default function AdminEditor({ initial, images, courses }: { initial: Landing; images: string[]; courses: CourseOption[] }) {
  const [data, setData] = useState<Landing>(initial);
  const [saved, setSaved] = useState(JSON.stringify(initial));
  const [tab, setTab] = useState<Tab>("hero");
  const [state, action, pending] = useActionState<SaveState, FormData>(saveContent, {});
  const dirty = JSON.stringify(data) !== saved;

  // After a successful save, the current form is the saved version.
  useEffect(() => {
    if (state.ok) setSaved(JSON.stringify(data));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.at]);

  // Warn before leaving with unsaved changes.
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (dirty) e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  /** Immutable update of one nested value. */
  const set = (path: (string | number)[], value: unknown) =>
    setData((d) => {
      const copy = structuredClone(d) as unknown as Record<string, unknown>;
      let node = copy as Record<string | number, unknown>;
      for (const key of path.slice(0, -1)) node = node[key] as Record<string | number, unknown>;
      node[path[path.length - 1]] = value;
      return copy as unknown as Landing;
    });

  return (
    <form action={action} className="mx-auto max-w-6xl px-4 pb-32">
      <input type="hidden" name="content" value={JSON.stringify(data)} />

      <nav className="mt-6 flex flex-wrap gap-2" aria-label="Sections">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            aria-pressed={tab === t.id}
            className={`rounded-full px-5 py-2 font-bold transition ${
              tab === t.id ? "bg-linear-to-r from-brand to-brand-deep text-white shadow" : "bg-white text-ink/70 hover:text-brand"
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <datalist id="site-images">
        {images.map((src) => (
          <option key={src} value={src} />
        ))}
      </datalist>

      {tab === "hero" && (
        <Card title="Top of the home page" note="Wrap one word in <em>…</em> in the title to show it in the orange script font.">
          <BothField label="Tagline (also in the intro and the footer)" value={data.hero.tagline} onChange={(v) => set(["hero", "tagline"], v)} />
          <BothField label="Big title" value={data.hero.title} onChange={(v) => set(["hero", "title"], v)} />
          <BothField label="Intro text" multiline value={data.hero.text} onChange={(v) => set(["hero", "text"], v)} />
          <BothField label="Button: courses" value={data.hero.ctaCourses} onChange={(v) => set(["hero", "ctaCourses"], v)} />
          <BothField label="Button: YouTube" value={data.hero.ctaYoutube} onChange={(v) => set(["hero", "ctaYoutube"], v)} />
          <ImageField label="Your photo" value={data.hero.photo} onChange={(v) => set(["hero", "photo"], v)} />
        </Card>
      )}

      {tab === "course" && (
        <Card title="Featured course (the wavy orange band)">
          <label className="block">
            <span className="text-sm font-bold">Course</span>
            <select
              value={data.course.slug}
              onChange={(e) => {
                const c = courses.find((x) => x.slug === e.target.value);
                set(["course", "slug"], e.target.value);
                if (c?.image) set(["course", "image"], c.image);
              }}
              className="mt-1 w-full rounded-xl bg-cream px-4 py-3"
            >
              {courses.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.title}
                </option>
              ))}
            </select>
          </label>
          <BothField label="Small line above the title" value={data.course.eyebrow} onChange={(v) => set(["course", "eyebrow"], v)} />
          <BothField label="Title" value={data.course.title} onChange={(v) => set(["course", "title"], v)} />
          <BothField label="Text" multiline value={data.course.text} onChange={(v) => set(["course", "text"], v)} />
          <ImageField label="Course picture" value={data.course.image} onChange={(v) => set(["course", "image"], v)} />
        </Card>
      )}

      {tab === "topics" &&
        (Object.keys(topicNames) as Pillar[]).map((p) => (
          <Card key={p} title={`Topic: ${topicNames[p]}`}>
            <BothField label="Title" value={data.topics[p].title} onChange={(v) => set(["topics", p, "title"], v)} />
            <BothField label="Text" multiline value={data.topics[p].text} onChange={(v) => set(["topics", p, "text"], v)} />
            <BothField
              label="Tags (separate with commas)"
              value={{ ar: data.topics[p].tags.ar.join("، "), en: data.topics[p].tags.en.join(", ") }}
              onChange={(v) =>
                set(["topics", p, "tags"], {
                  ar: splitTags(v.ar),
                  en: splitTags(v.en),
                })
              }
            />
            <ImageField label="Picture" value={data.topics[p].image} onChange={(v) => set(["topics", p, "image"], v)} />
          </Card>
        ))}

      {tab === "testimonials" && (
        <Card
          title="Student reviews"
          note="Only add real reviews, shared with the student's permission. The section and its menu link show once there is at least one."
        >
          {data.testimonials.length === 0 && <p className="rounded-xl bg-cream p-4 text-ink/70">No reviews yet.</p>}
          {data.testimonials.map((q, i) => (
            <div key={i} className="rounded-2xl border border-sand p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <strong>Review {i + 1}</strong>
                <div className="flex gap-2 text-sm font-semibold">
                  <SmallButton disabled={i === 0} onClick={() => set(["testimonials"], move(data.testimonials, i, i - 1))}>
                    ↑ Up
                  </SmallButton>
                  <SmallButton
                    disabled={i === data.testimonials.length - 1}
                    onClick={() => set(["testimonials"], move(data.testimonials, i, i + 1))}
                  >
                    ↓ Down
                  </SmallButton>
                  <SmallButton
                    danger
                    onClick={() => {
                      if (confirm(`Remove the review by ${q.name || `review ${i + 1}`}?`))
                        set(["testimonials"], data.testimonials.filter((_, j) => j !== i));
                    }}
                  >
                    Remove
                  </SmallButton>
                </div>
              </div>
              <div className="mt-4 space-y-4">
                <label className="block">
                  <span className="text-sm font-bold">Name</span>
                  <input
                    value={q.name}
                    onChange={(e) => set(["testimonials", i, "name"], e.target.value)}
                    className="mt-1 w-full rounded-xl bg-cream px-4 py-2.5"
                  />
                </label>
                <BothField label="Who they are (e.g. junior front-end developer)" value={q.role} onChange={(v) => set(["testimonials", i, "role"], v)} />
                <BothField
                  label="Their words (keep the original in both if there's no translation)"
                  multiline
                  value={q.quote}
                  onChange={(v) => set(["testimonials", i, "quote"], v)}
                />
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={() => set(["testimonials"], [...data.testimonials, { name: "", role: { ar: "", en: "" }, quote: { ar: "", en: "" } }])}
            className="btn-outline"
          >
            + Add a review
          </button>
        </Card>
      )}

      {tab === "about" && (
        <>
          <Card title="Your story">
            <BothField label="First paragraph" multiline value={data.about.p1} onChange={(v) => set(["about", "p1"], v)} />
            <BothField label="Second paragraph" multiline value={data.about.p2} onChange={(v) => set(["about", "p2"], v)} />
            <BothField label="Third paragraph" multiline value={data.about.p3} onChange={(v) => set(["about", "p3"], v)} />
          </Card>
          <Card title="Highlights" note="Roles, projects and achievements, newest first. The section shows once there is at least one.">
            {data.about.highlights.map((h, i) => (
              <div key={i} className="rounded-2xl border border-sand p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <strong>Highlight {i + 1}</strong>
                  <div className="flex gap-2 text-sm font-semibold">
                    <SmallButton disabled={i === 0} onClick={() => set(["about", "highlights"], move(data.about.highlights, i, i - 1))}>
                      ↑ Up
                    </SmallButton>
                    <SmallButton
                      disabled={i === data.about.highlights.length - 1}
                      onClick={() => set(["about", "highlights"], move(data.about.highlights, i, i + 1))}
                    >
                      ↓ Down
                    </SmallButton>
                    <SmallButton
                      danger
                      onClick={() => {
                        if (confirm(`Remove highlight ${i + 1}?`))
                          set(["about", "highlights"], data.about.highlights.filter((_, j) => j !== i));
                      }}
                    >
                      Remove
                    </SmallButton>
                  </div>
                </div>
                <div className="mt-4 space-y-4">
                  <label className="block">
                    <span className="text-sm font-bold">When (e.g. 2022 – now)</span>
                    <input
                      dir="ltr"
                      value={h.when}
                      onChange={(e) => set(["about", "highlights", i, "when"], e.target.value)}
                      className="mt-1 w-full rounded-xl bg-cream px-4 py-2.5"
                    />
                  </label>
                  <BothField label="Title" value={h.title} onChange={(v) => set(["about", "highlights", i, "title"], v)} />
                  <BothField label="Short description" multiline value={h.text} onChange={(v) => set(["about", "highlights", i, "text"], v)} />
                </div>
              </div>
            ))}
            <button
              type="button"
              disabled={data.about.highlights.length >= 12}
              onClick={() => set(["about", "highlights"], [...data.about.highlights, { when: "", title: { ar: "", en: "" }, text: { ar: "", en: "" } }])}
              className="btn-outline"
            >
              + Add a highlight
            </button>
          </Card>
        </>
      )}

      {/* Save bar */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-sand bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <p className="text-sm font-semibold" role="status">
            {state.error ? (
              <span className="text-brand-deep">Not saved: {state.error}</span>
            ) : dirty ? (
              <span className="text-ink/70">You have unsaved changes.</span>
            ) : state.ok ? (
              <span className="text-green-700">Saved. The site shows the change now.</span>
            ) : (
              <span className="text-ink/50">No changes.</span>
            )}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={!dirty || pending}
              onClick={() => setData(JSON.parse(saved))}
              className="rounded-full px-5 py-2.5 font-bold text-ink/70 hover:text-brand disabled:opacity-40"
            >
              Undo changes
            </button>
            <button disabled={!dirty || pending} className="btn-gradient disabled:opacity-50">
              {pending ? "Saving…" : "Save & publish"}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}

function splitTags(value: string) {
  return value
    .split(/[,،]/)
    .map((t) => t.trim())
    .filter(Boolean);
}

function move<T>(list: T[], from: number, to: number) {
  const copy = [...list];
  const [item] = copy.splice(from, 1);
  copy.splice(to, 0, item);
  return copy;
}

function Card({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="mt-6 rounded-3xl bg-white p-6 shadow-sm md:p-8">
      <h2 className="text-xl font-black">{title}</h2>
      {note && <p className="mt-1 text-sm text-ink/60">{note}</p>}
      <div className="mt-6 space-y-6">{children}</div>
    </section>
  );
}

/** One field in Arabic and English side by side. */
function BothField({ label, value, onChange, multiline = false }: { label: string; value: Pair; onChange: (v: Pair) => void; multiline?: boolean }) {
  const Input = multiline ? "textarea" : "input";
  const cls = `mt-1 w-full rounded-xl bg-cream px-4 py-2.5 outline-none ring-brand/40 focus:ring-2 ${multiline ? "min-h-24" : ""}`;
  return (
    <fieldset>
      <legend className="text-sm font-bold">{label}</legend>
      <div className="mt-1 grid gap-3 md:grid-cols-2">
        <label className="block">
          <span className="text-xs font-semibold text-ink/50">English</span>
          <Input dir="ltr" value={value.en} onChange={(e) => onChange({ ...value, en: e.target.value })} className={cls} />
        </label>
        <label className="block">
          <span className="text-xs font-semibold text-ink/50">العربية</span>
          <Input dir="rtl" lang="ar" value={value.ar} onChange={(e) => onChange({ ...value, ar: e.target.value })} className={cls} />
        </label>
      </div>
    </fieldset>
  );
}

function ImageField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className="text-sm font-bold">{label}</span>
      <div className="mt-1 flex items-center gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={value} alt="" className="h-16 w-24 shrink-0 rounded-lg bg-sand object-cover" />
        <input
          list="site-images"
          dir="ltr"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/brand/photo.jpg"
          className="w-full rounded-xl bg-cream px-4 py-2.5 font-mono text-sm"
        />
      </div>
      <span className="mt-1 block text-xs text-ink/50">Pick one of the site&apos;s pictures from the list, or type its path.</span>
    </label>
  );
}

function SmallButton({ children, onClick, disabled, danger }: { children: React.ReactNode; onClick: () => void; disabled?: boolean; danger?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`rounded-full px-3 py-1 transition disabled:opacity-30 ${danger ? "text-brand-deep hover:bg-sand" : "hover:bg-cream"}`}
    >
      {children}
    </button>
  );
}
