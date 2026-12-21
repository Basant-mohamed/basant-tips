import CupIcon from "@/components/CupIcon";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { courses, getCourse } from "@/content/courses";
import { alternates, siteUrl, url } from "@/lib/site";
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
    openGraph: course.image ? { images: [{ url: course.image, width: 1500, height: 844 }] } : undefined,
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
      <section className="rounded-b-[3rem] bg-linear-to-br from-brand to-brand-deep text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2">
          <div>
            <Link href="/courses" className="text-white/80 hover:text-white">{t("courses.back")}</Link>
            <h1 className="mt-3 text-3xl font-extrabold md:text-4xl">{course.title[locale]}</h1>
            <p className="mt-4 text-lg text-white/90">{course.summary[locale]}</p>
            <div className="mt-8"><a href={course.udemyUrl} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-white px-8 py-4 text-lg font-bold text-brand-deep shadow-lg transition hover:-translate-y-0.5">{t("courses.enroll")}</a></div>
          </div>
          {course.image && (
            <Image src={course.image} alt={course.title[locale]} width={750} height={422} priority className="rounded-2xl shadow-xl" />
          )}
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-2">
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
            <details key={f.q} className="rounded-2xl bg-white p-5 shadow-sm open:shadow-md">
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
