import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { alternates } from "@/lib/site";
import SocialLinks from "@/components/SocialLinks";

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
  return (
    <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 py-14 md:grid-cols-[2fr_3fr]">
      <Image
        src="/brand/basant-portrait.jpg"
        alt="Basant Mohamed"
        width={853}
        height={1280}
        priority
        className="w-full rounded-3xl shadow-lg"
      />
      <div>
        <h1 className="text-4xl font-extrabold">{t("about.title")}</h1>
        <p className="mt-6 text-2xl font-bold text-brand-deep">{t("about.lead")}</p>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/85">
          <p>{t("about.p1")}</p>
          <p>{t("about.p2")}</p>
          <p>{t("about.p3")}</p>
        </div>
        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="font-extrabold text-brand">{t("about.missionTitle")}</h2>
          <p className="mt-2 text-lg">{t("about.mission")}</p>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link href="/contact" className="rounded-full bg-brand px-6 py-3 font-bold text-white hover:bg-brand-deep">
            {t("nav.contact")}
          </Link>
          <SocialLinks className="text-brand-deep" />
        </div>
      </div>
    </div>
  );
}
