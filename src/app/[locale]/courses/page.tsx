import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { courses } from "@/content/courses";
import { alternates } from "@/lib/site";
import PageHeader from "@/components/PageHeader";
import CourseCard from "@/components/CourseCard";
import NewsletterForm from "@/components/NewsletterForm";

export async function generateMetadata({ params }: PageProps<"/[locale]/courses">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "courses" });
  return { title: t("title"), description: t("intro"), alternates: alternates(locale, "/courses") };
}

export default async function CoursesPage({ params }: PageProps<"/[locale]/courses">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("courses");
  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-6 md:grid-cols-2">
          {courses.map((c) => (
            <CourseCard key={c.slug} course={c} />
          ))}
        </div>
        <div className="mt-16">
          <NewsletterForm source="courses" />
        </div>
      </div>
    </>
  );
}
