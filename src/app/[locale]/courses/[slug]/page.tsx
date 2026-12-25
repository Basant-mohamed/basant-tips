import CupIcon from "@/components/CupIcon";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { courses, getCourse } from "@/content/courses";
import { alternates, siteUrl, url, shareImage } from "@/lib/site";
import JsonLd from "@/components/JsonLd";

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => courses.map((c) => ({ locale, slug: c.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/courses/[slug]">): Promise<Metadata> {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  const course = getCourse(slug);
  if (!course) return {};
  return {
    title: course.title[locale],
    description: course.summary[locale],
    alternates: alternates(locale, `/courses/${slug}`),
    openGraph: {
      siteName: "Basant's Tips",
      locale: locale === "ar" ? "ar_EG" : "en_US",
      images: [course.shareImage ? { url: course.shareImage, width: 1200, height: 675 } : shareImage],
    },
  };
}

export default async function CoursePage({ params }: PageProps<"/[locale]/courses/[slug]">) {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  setRequestLocale(locale);
  const course = getCourse(slug);
  if (!course) notFound();
  const t = await getTranslations();

  const enroll = (
    <a
      href={course.udemyUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="btn-gradient text-lg"
    >
      {t("courses.enroll")}
    </a>
  );

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Course",
              name: course.title[locale],
              description: course.summary[locale],
              url: url(locale, `/courses/${slug}`),
              inLanguage: "ar",
              ...(course.image ? { image: `${siteUrl}${course.image}` } : {}),
              provider: { "@id": `${siteUrl}/#org` },
              instructor: { "@id": `${siteUrl}/#basant` },
              offers: { "@type": "Offer", category: "Paid", url: course.udemyUrl },
            },
            {
              "@type": "FAQPage",
              mainEntity: course.faq[locale].map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: t("nav.home"), item: url(locale) },
                { "@type": "ListItem", position: 2, name: t("nav.courses"), item: url(locale, "/courses") },
                { "@type": "ListItem", position: 3, name: course.title[locale] },
              ],
            },
          ],
        }}
      />
      <section className="border-b border-line bg-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2">
          <div>
            <Link href="/courses" className="text-sm font-semibold text-muted hover:text-brand-deep">{t("courses.back")}</Link>
            <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">{course.title[locale]}</h1>
            <p className="mt-4 text-lg leading-relaxed text-muted">{course.summary[locale]}</p>
            <div className="mt-8"><a href={course.udemyUrl} target="_blank" rel="noopener noreferrer" className="btn-gradient">{t("courses.enroll")}</a></div>
          </div>
          {course.image && (
            <Image src={course.image} alt={course.title[locale]} width={750} height={422} priority className="rounded-xl border border-line shadow-lg" />
          )}
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2">
        <section>
          <h2 className="text-2xl font-extrabold">{t("courses.outcomes")}</h2>
          <ul className="mt-4 space-y-3">
            {course.outcomes[locale].map((o) => (
              <li key={o} className="flex gap-3">
                <span className="mt-1 text-brand" aria-hidden="true">✔</span>
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="text-2xl font-extrabold">{t("courses.audience")}</h2>
          <ul className="mt-4 space-y-3">
            {course.audience[locale].map((a) => (
              <li key={a} className="flex gap-3">
                <CupIcon className="mt-0.5 shrink-0 text-brand" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mx-auto max-w-3xl px-4 pb-16">
        <h2 className="text-2xl font-extrabold">{t("courses.faq")}</h2>
        <div className="mt-4 space-y-3">
          {course.faq[locale].map((f) => (
            <details key={f.q} className="rounded-lg border border-line bg-white p-5">
              <summary className="cursor-pointer font-bold">{f.q}</summary>
              <p className="mt-2 text-ink/80">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-10 text-center">{enroll}</div>
      </section>
    </>
  );
}
