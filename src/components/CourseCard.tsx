import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Course } from "@/content/courses";
import type { Locale } from "@/i18n/routing";

export default function CourseCard({ course }: { course: Course }) {
  const t = useTranslations("courses");
  const locale = useLocale() as Locale;
  return (
    <article className="card-lift flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm">
      <div className="relative">
        {course.image ? (
          <Image src={course.image} alt={course.title[locale]} width={750} height={422} className="aspect-video w-full object-cover" />
        ) : (
          <div className="flex aspect-video items-center justify-center bg-linear-to-br from-brand to-brand-deep">
            <Image src="/brand/icon-cup-orange.jpg" alt="" width={120} height={120} className="rounded-xl" />
          </div>
        )}
        <span className="absolute -bottom-4 inset-s-6 rounded-full bg-linear-to-r from-brand to-brand-deep px-4 py-1.5 text-sm font-bold text-white shadow-lg">
          Udemy
        </span>
      </div>
      <div className="flex flex-1 flex-col p-7 pt-9">
        <h3 className="text-xl font-bold">{course.title[locale]}</h3>
        <p className="mt-2 flex-1 text-ink/70">{course.summary[locale]}</p>
        <div className="mt-6">
          <Link href={`/courses/${course.slug}`} className="btn-gradient">
            {t("details")}
          </Link>
        </div>
      </div>
    </article>
  );
}
