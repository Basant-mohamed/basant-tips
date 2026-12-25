import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getTips } from "@/lib/tips";
import { alternates } from "@/lib/site";
import PageHeader from "@/components/PageHeader";
import TipCard from "@/components/TipCard";
import NewsletterForm from "@/components/NewsletterForm";

export async function generateMetadata({ params }: PageProps<"/[locale]/tips">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "tips" });
  return { title: t("title"), description: t("intro"), alternates: alternates(locale, "/tips") };
}

export default async function TipsPage({ params }: PageProps<"/[locale]/tips">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations();
  const tips = await getTips(locale);
  const pillars = ["front-end", "code-quality", "career"] as const;
  return (
    <>
      <PageHeader title={t("tips.title")} intro={t("tips.intro")} />
      <div className="mx-auto max-w-6xl px-4 py-14">
        {pillars.map((p) => {
          const list = tips.filter((tip) => tip.pillar === p);
          if (!list.length) return null;
          return (
            <section key={p} id={p} className="mb-12 scroll-mt-28">
              <h2 className="text-2xl font-extrabold">{t(`home.pillars.${p}.title`)}</h2>
              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {list.map((tip) => (
                  <TipCard key={tip.slug} tip={tip} />
                ))}
              </div>
            </section>
          );
        })}
        <NewsletterForm source="tips" />
      </div>
    </>
  );
}
