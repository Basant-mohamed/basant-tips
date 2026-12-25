import type { MetadataRoute } from "next";
import { courses } from "@/content/courses";
import { getTips, getTipSlugs } from "@/lib/tips";
import { url } from "@/lib/site";

const pages = ["", "/courses", "/workshops", "/tips", "/about", "/work-with-me", "/contact"];

function entry(path: string, lastModified?: string): MetadataRoute.Sitemap[number] {
  return {
    url: url("ar", path),
    lastModified: lastModified ?? new Date(),
    alternates: { languages: { ar: url("ar", path), en: url("en", path) } },
  };
}

// One entry per page; the English version is linked through hreflang alternates.
export default function sitemap(): MetadataRoute.Sitemap {
  const tipDates = Object.fromEntries(getTips("ar").map((t) => [t.slug, t.date]));
  return [
    ...pages.map((p) => entry(p)),
    ...courses.map((c) => entry(`/courses/${c.slug}`)),
    ...getTipSlugs().map((slug) => entry(`/tips/${slug}`, tipDates[slug])),
  ];
}
