import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { alternates } from "@/lib/site";
import PageHeader from "@/components/PageHeader";
import NewsletterForm from "@/components/NewsletterForm";

export async function generateMetadata({ params }: PageProps<"/[locale]/workshops">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "workshops" });
  return { title: t("title"), description: t("intro"), alternates: alternates(locale, "/workshops") };
}

export default async function WorkshopsPage({ params }: PageProps<"/[locale]/workshops">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("workshops");
  const topics = t.raw("topics") as string[];
  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />
      <div className="mx-auto max-w-6xl space-y-14 px-4 py-14">
        <section>
          <h2 className="text-2xl font-extrabold">{t("upcoming")}</h2>
          <p className="mt-3 rounded-xl border border-dashed border-line bg-cream p-8 text-muted">{t("none")}</p>
        </section>
        <section>
          <h2 className="text-2xl font-extrabold">{t("topicsTitle")}</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {topics.map((topic, i) => (
              <li key={topic} className="flex items-center gap-4 rounded-xl border border-line bg-white p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand/10 font-bold text-brand">{i + 1}</span>
                <span className="font-semibold">{topic}</span>
              </li>
            ))}
          </ul>
        </section>
        <NewsletterForm source="workshops" title={t("interestTitle")} text={t("none")} />
      </div>
    </>
  );
}
