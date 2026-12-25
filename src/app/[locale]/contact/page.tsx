import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { alternates } from "@/lib/site";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import SocialLinks from "@/components/SocialLinks";
import SectionHeading, { highlight } from "@/components/SectionHeading";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return { title: t("title"), description: t("intro"), alternates: alternates(locale, "/contact") };
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <>
      <PageHeader title={t("contact.title")} intro={t("contact.intro")} />
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 py-20 lg:grid-cols-[2fr_3fr]">
        <aside>
          <SectionHeading eyebrow={t("contact.eyebrow")} title={t.rich("contact.formTitle", highlight)} text={t("contact.intro")} />
          <p className="mt-10 flex items-center gap-4 rounded-xl border border-line bg-white p-5">
            <span className="text-3xl font-bold text-brand" dir="ltr">10+</span>
            <span className="font-semibold text-ink/65">{t("contact.years")}</span>
          </p>
          <div className="mt-10">
            <p className="mb-4 font-bold">{t("contact.follow")}</p>
            <SocialLinks className="text-brand-deep" />
          </div>
        </aside>
        <ContactForm />
      </div>
    </>
  );
}
