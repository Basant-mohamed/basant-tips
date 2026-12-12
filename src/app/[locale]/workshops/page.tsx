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
          <p className="mt-3 rounded-2xl border border-dashed border-brand/40 bg-white p-6 text-ink/80">{t("none")}</p>
        </section>
        <section>
          <h2 className="text-2xl font-extrabold">{t("topicsTitle")}</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {topics.map((topic, i) => (
              <li key={topic} className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand font-bold text-white">{i + 1}</span>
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
