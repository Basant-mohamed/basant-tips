import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { getRelatedTips, getTip, getTipSlugs } from "@/lib/tips";
import { courses } from "@/content/courses";
import TipCard from "@/components/TipCard";
import CourseCard from "@/components/CourseCard";
import { alternates, shareImage, siteUrl, url } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import NewsletterForm from "@/components/NewsletterForm";

// Tips published from the admin panel after the build are rendered on their first visit.
export async function generateStaticParams() {
  const slugs = await getTipSlugs();
  return routing.locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/tips/[slug]">): Promise<Metadata> {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  const tip = await getTip(locale, slug);
  if (!tip) return {};
  return {
    title: tip.meta.title,
    description: tip.meta.description,
    alternates: alternates(locale, `/tips/${slug}`),
    // A page's openGraph replaces the site's, so the picture and site name are repeated here.
    openGraph: {
      type: "article",
      publishedTime: tip.meta.date,
      authors: ["Basant Mohamed"],
      siteName: "Basant's Tips",
      locale: locale === "ar" ? "ar_EG" : "en_US",
      images: [shareImage],
    },
  };
}

export default async function TipPage({ params }: PageProps<"/[locale]/tips/[slug]">) {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  setRequestLocale(locale);
  const tip = await getTip(locale, slug);
  if (!tip) notFound();
  const t = await getTranslations();
  const related = await getRelatedTips(locale, slug, tip.meta.pillar);
  // The course on the same topic, or the featured one when there is none.
  const course = courses.find((c) => c.pillar === tip.meta.pillar) ?? courses.find((c) => c.featured);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: tip.meta.title,
              description: tip.meta.description,
              datePublished: tip.meta.date,
              inLanguage: locale,
              url: url(locale, `/tips/${slug}`),
              image: `${siteUrl}${shareImage.url}`,
              author: { "@id": `${siteUrl}/#basant` },
              publisher: { "@id": `${siteUrl}/#org` },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: t("nav.home"), item: url(locale) },
                { "@type": "ListItem", position: 2, name: t("nav.tips"), item: url(locale, "/tips") },
                { "@type": "ListItem", position: 3, name: tip.meta.title },
              ],
            },
          ],
        }}
      />
      <article className="mx-auto max-w-3xl px-4 py-14">
        <Link href="/tips" className="font-bold text-brand">{t("tips.back")}</Link>
        <p className="mt-6 text-sm font-bold text-brand">{t(`home.pillars.${tip.meta.pillar}.title`)}</p>
        <h1 className="mt-2 text-3xl font-extrabold md:text-4xl">{tip.meta.title}</h1>
        <time dateTime={tip.meta.date} className="mt-2 block text-ink/50">{tip.meta.date}</time>
        <div
          className="prose prose-lg mt-8 max-w-none prose-headings:font-extrabold prose-a:text-brand prose-pre:bg-ink prose-code:before:content-none prose-code:after:content-none prose-code:rounded prose-code:bg-sand prose-code:px-1 [&_pre]:text-left [&_pre]:[direction:ltr] [&_pre_code]:bg-transparent [&_pre_code]:p-0"
          dangerouslySetInnerHTML={{ __html: tip.html }}
        />
      </article>
      <div className="mx-auto max-w-3xl px-4 pb-16">
        <NewsletterForm source={`tip-${slug}`} />
      </div>
      <div className="border-t border-line bg-cream">
        <div className="mx-auto max-w-3xl space-y-14 px-4 py-16">
          {related.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold">{t("tips.related")}</h2>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2">
                {related.map((r) => (
                  <li key={r.slug} className="grid">
                    <TipCard tip={r} />
                  </li>
                ))}
              </ul>
            </section>
          )}
          {course && (
            <section>
              <h2 className="text-2xl font-bold">{t("tips.course")}</h2>
              <div className="mt-6 max-w-md">
                <CourseCard course={course} />
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
