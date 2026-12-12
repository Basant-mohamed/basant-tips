import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Course } from "@/content/courses";
import type { Locale } from "@/i18n/routing";

export default function CourseCard({ course }: { course: Course }) {
  const t = useTranslations("courses");
  const locale = useLocale() as Locale;
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      {course.image ? (
        <Image src={course.image} alt={course.title[locale]} width={750} height={422} className="aspect-video w-full object-cover" />
      ) : (
        <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-brand to-brand-deep">
          <Image src="/brand/icon-cup-orange.jpg" alt="" width={120} height={120} className="rounded-xl" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold">{course.title[locale]}</h3>
        <p className="mt-2 flex-1 text-ink/75">{course.summary[locale]}</p>
        <Link href={`/courses/${course.slug}`} className="mt-4 font-bold text-brand hover:text-brand-deep">
          {t("details")} <span aria-hidden="true" className="inline-block rtl:rotate-180">→</span>
        </Link>
      </div>
    </article>
  );
}
