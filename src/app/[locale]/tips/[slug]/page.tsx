import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { getTip, getTipSlugs } from "@/lib/tips";
import { alternates, siteUrl, url } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import NewsletterForm from "@/components/NewsletterForm";

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => getTipSlugs().map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/tips/[slug]">): Promise<Metadata> {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  const tip = await getTip(locale, slug);
  if (!tip) return {};
  return {
    title: tip.meta.title,
    description: tip.meta.description,
    alternates: alternates(locale, `/tips/${slug}`),
    openGraph: { type: "article", publishedTime: tip.meta.date, authors: ["Basant Mohamed"] },
  };
}

export default async function TipPage({ params }: PageProps<"/[locale]/tips/[slug]">) {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  setRequestLocale(locale);
  const tip = await getTip(locale, slug);
  if (!tip) notFound();
  const t = await getTranslations();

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
              image: `${siteUrl}/brand/og-tips-coffee.png`,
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
          className="prose prose-lg mt-8 max-w-none prose-headings:font-extrabold prose-a:text-brand prose-pre:bg-ink prose-code:before:content-none prose-code:after:content-none prose-code:rounded prose-code:bg-sand prose-code:px-1"
          dangerouslySetInnerHTML={{ __html: tip.html }}
        />
      </article>
      <div className="mx-auto max-w-3xl px-4 pb-16">
        <NewsletterForm source={`tip-${slug}`} />
      </div>
    </>
  );
}
