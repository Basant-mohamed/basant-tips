"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Course } from "@/content/courses";
import type { Locale } from "@/i18n/routing";

/** Course picker: a vertical tab list beside the selected course. */
export default function CourseTabs({ courses }: { courses: Course[] }) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const course = courses[index];

  function onKeyDown(e: KeyboardEvent) {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (index + step + courses.length) % courses.length;
    setIndex(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_3fr]">
      <div role="tablist" aria-orientation="vertical" className="flex flex-col gap-3" onKeyDown={onKeyDown}>
        {courses.map((c, i) => {
          const selected = i === index;
          return (
            <button
              key={c.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`${id}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${id}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setIndex(i)}
              className={`rounded-2xl p-[2px] text-start transition ${
                selected ? "bg-linear-to-r from-brand to-brand-deep shadow-md" : "bg-sand hover:bg-brand/40"
              }`}
            >
              <span className={`block rounded-[14px] px-5 py-4 font-bold ${selected ? "bg-transparent text-white" : "bg-white"}`}>
                {c.title[locale]}
              </span>
            </button>
          );
        })}
      </div>

      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${index}`}
        className="grid items-center gap-8 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-2 md:p-8"
      >
        <div className="relative">
          {course.image ? (
            <Image
              src={course.image}
              alt={course.title[locale]}
              width={750}
              height={422}
              className="aspect-video w-full rounded-2xl object-cover"
            />
          ) : (
            <div className="flex aspect-video items-center justify-center rounded-2xl bg-linear-to-br from-brand to-brand-deep">
              <Image src="/brand/icon-cup-orange.jpg" alt="" width={120} height={120} className="rounded-xl" />
            </div>
          )}
          <span className="absolute -bottom-4 inset-s-6 rounded-full bg-linear-to-r from-brand to-brand-deep px-5 py-2 text-sm font-bold text-white shadow-lg">
            Udemy
          </span>
        </div>
        <div>
          <h3 className="text-2xl font-extrabold">{course.title[locale]}</h3>
          <p className="mt-3 text-ink/75">{course.summary[locale]}</p>
          <ul className="mt-5 space-y-2 text-sm">
            {course.outcomes[locale].slice(0, 3).map((o) => (
              <li key={o} className="flex gap-2">
                <span className="text-brand" aria-hidden="true">✔</span>
                <span>{o}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={`/courses/${course.slug}`} className="btn-gradient">
              {t("courses.details")}
            </Link>
            <a href={course.udemyUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
              {t("courses.enroll")}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
