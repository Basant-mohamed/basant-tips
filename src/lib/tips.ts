import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import type { Locale } from "@/i18n/routing";

const dir = path.join(process.cwd(), "src", "content", "tips");

export type Pillar = "front-end" | "code-quality" | "career";

export type TipMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  pillar: Pillar;
};

/** All tips for a language, newest first. Files are named <slug>.<locale>.md */
export function getTips(locale: Locale): TipMeta[] {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(`.${locale}.md`))
    .map((f) => {
      const { data } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
      return { slug: f.replace(`.${locale}.md`, ""), ...(data as Omit<TipMeta, "slug">) };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** Other tips to read next: same topic first, then the newest. */
export function getRelatedTips(locale: Locale, slug: string, pillar: Pillar, count = 2): TipMeta[] {
  const others = getTips(locale).filter((t) => t.slug !== slug);
  return [...others.filter((t) => t.pillar === pillar), ...others.filter((t) => t.pillar !== pillar)].slice(0, count);
}

export function getTipSlugs(): string[] {
  return [...new Set(fs.readdirSync(dir).map((f) => f.split(".")[0]))];
}

export async function getTip(locale: Locale, slug: string) {
  const file = path.join(dir, `${slug}.${locale}.md`);
  if (!/^[a-z0-9-]+$/.test(slug) || !fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const html = await marked.parse(content);
  return { meta: { slug, ...(data as Omit<TipMeta, "slug">) }, html };
}
