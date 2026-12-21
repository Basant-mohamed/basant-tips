import { WithCup } from "./CupIcon";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Course } from "@/content/courses";
import type { Locale } from "@/i18n/routing";

/** Full-width wavy orange band promoting one course: framed course image on one side, text and buttons on the other. */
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
    <section className="relative isolate overflow-hidden text-white">
      <div aria-hidden="true" className="wave-band absolute inset-0 -z-10">
        <Image src="/backgrounds/team.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="wave-band-tint absolute inset-0" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-28 md:py-40 lg:grid-cols-[5fr_6fr]">
        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <Image
            src={image}
            alt={course.title[locale]}
            width={750}
            height={422}
            sizes="(min-width: 1024px) 480px, 90vw"
            className="w-full rounded-3xl shadow-2xl ring-8 ring-white/35"
          />
        </div>
        <div>
          <p className="text-lg font-medium text-white/90"><WithCup>{eyebrow}</WithCup></p>
          <h2 className="mt-4 text-4xl leading-tight font-black md:text-6xl md:leading-[1.15]">{title}</h2>
          <p className="mt-6 max-w-xl text-lg text-white/90">{text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={course.udemyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-8 py-3.5 font-bold text-brand-deep shadow-lg transition hover:-translate-y-0.5"
            >
              {t("courses.enroll")}
            </a>
            <Link
              href={`/courses/${course.slug}`}
              className="rounded-full border-2 border-white px-8 py-3 font-bold transition hover:bg-white/15"
            >
              {t("courses.details")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
