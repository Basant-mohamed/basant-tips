import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { alternates } from "@/lib/site";
import PageHeader from "@/components/PageHeader";
import WorkWithMe from "@/components/WorkWithMe";

export async function generateMetadata({ params }: PageProps<"/[locale]/work-with-me">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "work" });
  return { title: t("title"), description: t("metaDescription"), alternates: alternates(locale, "/work-with-me") };
}

export default async function WorkWithMePage({ params }: PageProps<"/[locale]/work-with-me">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("work");

  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />
      <WorkWithMe />
    </>
  );
}
