import fs from "node:fs";
import path from "node:path";
import { unstable_cache } from "next/cache";
import matter from "gray-matter";
import { marked } from "marked";
import { z } from "zod";
import type { Locale } from "@/i18n/routing";
import { readDoc } from "@/lib/content/store";

/**
 * Tips come from two places: the Markdown files in src/content/tips (<slug>.<locale>.md) and the ones
 * written in the admin panel. A saved tip with the same slug as a file replaces the file.
 */
const dir = path.join(process.cwd(), "src", "content", "tips");

export type Pillar = "front-end" | "code-quality" | "career";

export type TipMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  pillar: Pillar;
};

const text = (max: number) => z.string().trim().max(max);
const both = (max: number) => z.object({ ar: text(max), en: text(max) });

export const tipSchema = z
  .object({
    slug: z.string().max(80).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use small English letters, numbers and dashes"),
    date: z.iso.date("Pick a date"),
    pillar: z.enum(["front-end", "code-quality", "career"]),
    published: z.boolean(),
    title: both(150),
    description: both(300),
    body: both(30000),
  })
  .superRefine((tip, ctx) => {
    if (!tip.title.ar && !tip.title.en) ctx.addIssue({ code: "custom", path: ["title"], message: "Write a title first" });
    if (!tip.published) return;
    for (const field of ["title", "description", "body"] as const)
      for (const lang of ["en", "ar"] as const)
        if (!tip[field][lang])
          ctx.addIssue({ code: "custom", path: [field, lang], message: "Needed in both languages before publishing" });
  });

export type TipDoc = z.infer<typeof tipSchema>;

export const TIPS_KEY = "tips";
export const TIPS_TAG = "tips";

export function fileTips(): TipDoc[] {
  const bySlug = new Map<string, TipDoc>();
  for (const file of fs.readdirSync(dir)) {
    const match = file.match(/^(.+)\.(ar|en)\.md$/);
    if (!match) continue;
    const [, slug, lang] = match as unknown as [string, string, Locale];
    const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
    const tip = bySlug.get(slug) ?? {
      slug,
      date: String(data.date),
      pillar: data.pillar as Pillar,
      published: true,
      title: { ar: "", en: "" },
      description: { ar: "", en: "" },
      body: { ar: "", en: "" },
    };
    tip.title[lang] = data.title;
    tip.description[lang] = data.description;
    tip.body[lang] = content.trim();
    bySlug.set(slug, tip);
  }
  return [...bySlug.values()];
}

/** The tips saved by the admin panel. Throws if the database can't be read. */
export async function savedTips(): Promise<TipDoc[]> {
  const doc = await readDoc(TIPS_KEY);
  return Array.isArray(doc) ? (doc as TipDoc[]) : [];
}

export function mergeTips(saved: TipDoc[]): TipDoc[] {
  const all = new Map(fileTips().map((t) => [t.slug, t]));
  for (const tip of saved) all.set(tip.slug, tip);
  return [...all.values()].sort((a, b) => (a.date < b.date ? 1 : -1));
}

const published = unstable_cache(
  async () => {
    let saved: TipDoc[] = [];
    try {
      saved = await savedTips();
    } catch (e) {
      console.error("[tips] could not read saved tips, showing the built-in ones", e);
    }
    return mergeTips(saved).filter((t) => t.published);
  },
  [TIPS_KEY],
  { tags: [TIPS_TAG] },
);

const toMeta = (t: TipDoc, locale: Locale): TipMeta => ({
  slug: t.slug,
  date: t.date,
  pillar: t.pillar,
  title: t.title[locale],
  description: t.description[locale],
});

/** Published tips for a language, newest first. */
export async function getTips(locale: Locale): Promise<TipMeta[]> {
  return (await published()).map((t) => toMeta(t, locale));
}

export async function getTipSlugs(): Promise<string[]> {
  return (await published()).map((t) => t.slug);
}

export async function getTip(locale: Locale, slug: string) {
  const tip = (await published()).find((t) => t.slug === slug);
  if (!tip) return null;
  return { meta: toMeta(tip, locale), html: await marked.parse(tip.body[locale]) };
}

/** Other tips to read next: same topic first, then the newest. */
export async function getRelatedTips(locale: Locale, slug: string, pillar: Pillar, count = 2): Promise<TipMeta[]> {
  const others = (await getTips(locale)).filter((t) => t.slug !== slug);
  return [...others.filter((t) => t.pillar === pillar), ...others.filter((t) => t.pillar !== pillar)].slice(0, count);
}
