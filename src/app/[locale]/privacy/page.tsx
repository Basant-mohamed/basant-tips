import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { alternates } from "@/lib/site";
import PageHeader from "@/components/PageHeader";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "privacy" });
  return { title: t("title"), description: t("intro"), alternates: alternates(locale, "/privacy") };
}

/** The text lives in messages/*.json. Update it (and the date) when the site starts collecting something new. */
export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("privacy");
  const sections = t.raw("sections") as { title: string; text: string[] }[];

  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />
      <div className="mx-auto flex max-w-3xl flex-col gap-10 px-4 py-16">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="text-2xl font-bold">{s.title}</h2>
            {s.text.map((p) => (
              <p key={p} className="mt-3 text-lg leading-relaxed text-ink/75">{p}</p>
            ))}
          </section>
        ))}
        <Link href="/contact" className="btn-gradient self-start">{t("contact")}</Link>
        <p className="text-sm text-muted">{t("updated")}</p>
      </div>
    </>
  );
}
