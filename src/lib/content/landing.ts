import { unstable_cache } from "next/cache";
import { z } from "zod";
import en from "../../../messages/en.json";
import ar from "../../../messages/ar.json";
import { courses } from "@/content/courses";
import { testimonials as fileTestimonials } from "@/content/testimonials";
import { readDoc, writeDoc } from "./store";

/** The parts of the landing page that the admin panel controls. Anything not saved yet uses the site's built-in texts. */
export const pillars = ["front-end", "code-quality", "career"] as const;
export type Pillar = (typeof pillars)[number];

const text = (max: number) => z.string().trim().max(max);
const both = (max: number) => z.object({ ar: text(max), en: text(max) });
/** A picture from the site's own files, such as /brand/basant-portrait.jpg. */
const imagePath = z
  .string()
  .trim()
  .regex(/^\/(?!\/)[\w\-./]+\.(jpe?g|png|webp|avif|gif|svg)$/i, "Use a picture path from the site, like /brand/photo.jpg")
  .refine((p) => !p.includes(".."), "Invalid path");

const topicSchema = z.object({
  title: both(60),
  text: both(300),
  tags: z.object({ ar: z.array(text(30)).max(8), en: z.array(text(30)).max(8) }),
  image: imagePath,
});

export const landingSchema = z.object({
  hero: z.object({
    tagline: both(60),
    title: both(120),
    text: both(400),
    ctaCourses: both(40),
    ctaYoutube: both(40),
    photo: imagePath,
  }),
  course: z.object({
    slug: z.string(),
    eyebrow: both(80),
    title: both(120),
    text: both(400),
    image: imagePath,
  }),
  topics: z.object({ "front-end": topicSchema, "code-quality": topicSchema, career: topicSchema }),
  about: z.object({
    p1: both(600),
    p2: both(600),
    p3: both(600),
    highlights: z.array(z.object({ when: text(30), title: both(100).refine((t) => t.ar || t.en, "Every highlight needs a title"), text: both(300) })).max(12),
  }),
  testimonials: z
    .array(z.object({ name: text(60).min(1, "Every review needs a name"), role: both(80), quote: z.object({ ar: text(600), en: text(600) }) }))
    .max(30),
});

export type Landing = z.infer<typeof landingSchema>;

const pair = (pick: (m: typeof en) => string) => ({ ar: pick(ar as typeof en), en: pick(en) });

export function defaultLanding(): Landing {
  const featured = courses.find((c) => c.featured) ?? courses[0];
  return {
    hero: {
      tagline: pair((m) => m.meta.tagline),
      title: pair((m) => m.home.heroTitle),
      text: pair((m) => m.home.heroText),
      ctaCourses: pair((m) => m.home.ctaCourses),
      ctaYoutube: pair((m) => m.home.ctaYoutube),
      photo: "/brand/basant-portrait.jpg",
    },
    course: {
      slug: featured.slug,
      eyebrow: pair((m) => m.home.ctaEyebrow),
      title: pair((m) => m.home.ctaTitle),
      text: pair((m) => m.home.ctaText),
      image: featured.image ?? "/brand/icon-cup-orange.jpg",
    },
    topics: Object.fromEntries(
      pillars.map((p) => [
        p,
        {
          title: pair((m) => m.home.pillars[p].title),
          text: pair((m) => m.home.pillars[p].text),
          tags: { ar: (ar as typeof en).home.pillars[p].tags, en: en.home.pillars[p].tags },
          image: `/topics/${p}.jpg`,
        },
      ]),
    ) as Landing["topics"],
    about: {
      p1: pair((m) => m.about.p1),
      p2: pair((m) => m.about.p2),
      p3: pair((m) => m.about.p3),
      highlights: [],
    },
    testimonials: fileTestimonials.map((q) => ({ name: q.name, role: q.role, quote: q.quote })),
  };
}

const KEY = "landing";
export const LANDING_TAG = "landing";

/** Saved content merged over the defaults, so a newly added field never breaks an older saved document. */
async function load(): Promise<Landing> {
  const defaults = defaultLanding();
  let saved: unknown = null;
  try {
    saved = await readDoc(KEY);
  } catch (e) {
    console.error("[content] could not read the landing content, using defaults", e);
  }
  if (!saved || typeof saved !== "object") return defaults;
  const merged = deepMerge(defaults, saved) as Landing;
  const parsed = landingSchema.safeParse(merged);
  return parsed.success ? parsed.data : defaults;
}

export const getLanding = unstable_cache(load, [KEY], { tags: [LANDING_TAG] });

/** Reads without the cache, for the admin panel. */
export const getLandingFresh = load;

export async function saveLanding(value: Landing) {
  await writeDoc(KEY, landingSchema.parse(value));
}

function deepMerge(base: unknown, over: unknown): unknown {
  if (Array.isArray(base) || Array.isArray(over)) return over ?? base;
  if (base && over && typeof base === "object" && typeof over === "object") {
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(over as Record<string, unknown>)) out[k] = deepMerge(out[k], v);
    return out;
  }
  return over ?? base;
}
