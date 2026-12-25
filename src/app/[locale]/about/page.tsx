import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { alternates, social } from "@/lib/site";
import { getLanding } from "@/lib/content/landing";
import type { Locale } from "@/i18n/routing";
import PageHeader from "@/components/PageHeader";
import SocialLinks from "@/components/SocialLinks";
import SectionHeading, { highlight } from "@/components/SectionHeading";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return {
    title: t("title"),
    description: t("lead"),
    alternates: alternates(locale, "/about"),
    openGraph: { type: "profile", images: [{ url: "/brand/basant-portrait.jpg", width: 853, height: 1280 }] },
  };
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const { about } = await getLanding();
  const pick = (p: Record<Locale, string>) => p[locale as Locale] || p.en || p.ar;

  const info = [
    { icon: "10+", title: t("about.experienceTitle"), text: t("about.experience") },
    { icon: "★", title: t("about.missionTitle"), text: t("about.mission") },
  ];

  return (
    <>
      <PageHeader title={t("about.title")} intro={t("about.lead")} />

      <section className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 lg:grid-cols-2">
        <div className="relative mx-auto w-full max-w-md">
          <Image
            src="/brand/basant-portrait.jpg"
            alt="Basant Mohamed"
            width={853}
            height={1280}
            priority
            sizes="(min-width: 1024px) 448px, 90vw"
            className="aspect-4/5 w-full rounded-2xl object-cover object-top shadow-xl"
          />
        </div>

        <div>
          <SectionHeading eyebrow={t("about.eyebrow")} title={t.rich("about.heading", highlight)} />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/75">
            {[about.p1, about.p2, about.p3].map((p, i) => pick(p) && <p key={i}>{pick(p)}</p>)}
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {info.map((item) => (
              <div key={item.title} className="rounded-xl border border-line bg-white p-6">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-base font-bold text-brand"
                  dir="ltr"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <h2 className="mt-4 text-lg font-bold">{item.title}</h2>
                <p className="mt-2 text-ink/70">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link href="/work-with-me" className="btn-gradient">
              {t("nav.work")}
            </Link>
            <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline">
              {t("about.linkedin")}
            </a>
            <SocialLinks className="text-brand-deep" />
          </div>
        </div>
      </section>

      {about.highlights.length > 0 && (
        <section className="border-t border-line bg-cream py-20">
          <div className="mx-auto max-w-3xl px-4">
            <SectionHeading title={t("about.highlights")} />
            <ol className="mt-10 space-y-8 border-s-2 border-line ps-6">
              {about.highlights.map((h, i) => (
                <li key={i}>
                  {h.when && <p className="text-sm font-bold text-brand" dir="auto">{h.when}</p>}
                  <h3 className="mt-1 text-lg font-bold">{pick(h.title)}</h3>
                  {pick(h.text) && <p className="mt-1 text-muted">{pick(h.text)}</p>}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
    </>
  );
}
