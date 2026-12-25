import Image from "next/image";
import { LogoMark, WaveEdge } from "./DarkBandDecor";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Course } from "@/content/courses";
import type { Locale } from "@/i18n/routing";

/** Full-width dark band promoting one course: framed course image on one side, text and buttons on the other. */
export default function CourseCta({
  course,
  eyebrow,
  title,
  text,
  image,
}: {
  course: Course;
  eyebrow: string;
  title: string;
  text: string;
  image: string;
}) {
  const t = useTranslations();
  const locale = useLocale() as Locale;

  return (
    <section className="relative isolate my-14 bg-ink text-white">
      <WaveEdge position="top" />
      <WaveEdge position="bottom" />
      <LogoMark className="-bottom-10 inset-e-[4%] hidden md:block" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:py-24 lg:grid-cols-[5fr_6fr]">
        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <Image
            src={image}
            alt={course.title[locale]}
            width={750}
            height={422}
            sizes="(min-width: 1024px) 480px, 90vw"
            className="w-full rounded-xl shadow-2xl ring-1 ring-white/10"
          />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">{eyebrow}</p>
          <h2 className="mt-4 text-3xl leading-tight font-bold tracking-tight md:text-4xl">{title}</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">{text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={course.udemyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gradient"
            >
              {t("courses.enroll")}
            </a>
            <Link
              href={`/courses/${course.slug}`}
              className="rounded-lg border border-white/25 px-6 py-3 font-bold transition hover:border-white/60"
            >
              {t("courses.details")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
