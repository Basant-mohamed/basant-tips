import { WithCup } from "@/components/CupIcon";
import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { alternates } from "@/lib/site";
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

  const info = [
    { icon: "10+", title: t("about.experienceTitle"), text: t("about.experience") },
    { icon: "★", title: t("about.missionTitle"), text: t("about.mission") },
  ];

  return (
    <>
      <PageHeader title={t("about.title")} intro={t("about.lead")} />

      <section className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 lg:grid-cols-2">
        <div className="relative mx-auto w-full max-w-md">
          <div aria-hidden="true" className="absolute -inset-3 -z-10 -rotate-3 rounded-[3rem] bg-linear-to-br from-brand to-brand-deep" />
          <Image
            src="/brand/basant-portrait.jpg"
            alt="Basant Mohamed"
            width={853}
            height={1280}
            priority
            sizes="(min-width: 1024px) 448px, 90vw"
            className="aspect-4/5 w-full rounded-[3rem] object-cover object-top shadow-2xl"
          />
        </div>

        <div>
          <SectionHeading eyebrow={t("about.eyebrow")} title={t.rich("about.heading", highlight)} />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/80">
            <p>{t("about.p1")}</p>
            <p>{t("about.p2")}</p>
            <p>
              <WithCup className="text-brand">{t("about.p3")}</WithCup>
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {info.map((item) => (
              <div key={item.title} className="card-lift rounded-3xl bg-white p-6 shadow-sm">
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-linear-to-br from-brand to-brand-deep text-lg font-extrabold text-white shadow-lg"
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
            <Link href="/contact" className="btn-gradient">
              {t("nav.contact")}
            </Link>
            <SocialLinks className="text-brand-deep" />
          </div>
        </div>
      </section>
    </>
  );
}
