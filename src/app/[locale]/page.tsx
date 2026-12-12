import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { courses } from "@/content/courses";
import { getTips } from "@/lib/tips";
import { getLatestVideos } from "@/lib/youtube";
import { social } from "@/lib/site";
import CourseCard from "@/components/CourseCard";
import TipCard from "@/components/TipCard";
import NewsletterForm from "@/components/NewsletterForm";

export const revalidate = 86400;

const pillarIcons: Record<string, string> = { "front-end": "</>", "code-quality": "{ }", career: "★" };

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const videos = await getLatestVideos(6);
  const tips = getTips(locale).slice(0, 3);
  const featured = courses.filter((c) => c.featured);

  const stats = [
    { value: "+500", label: t("statsStudents") },
    { value: "+128", label: t("statsVideos") },
    { value: "+2000", label: t("statsFollowers") },
  ];

  return (
    <>
      {/* Hero: banner photo on the right, text on the left half in both languages. */}
      <section className="relative isolate overflow-hidden bg-brand-deep text-white">
        <Image
          src="/brand/hero-basant-orange.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-right"
        />
        <div className="absolute inset-0 -z-10 bg-brand-deep/75 lg:hidden" />
        <div className="mx-auto flex min-h-[520px] max-w-6xl items-center px-4 py-16" dir="ltr">
          <div className="max-w-xl lg:w-1/2" dir={locale === "ar" ? "rtl" : "ltr"}>
            <Image src="/brand/logo-outline.png" alt="Basant's Tips" width={220} height={119} className="mb-6 hidden drop-shadow sm:block" />
            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">{t("heroTitle")}</h1>
            <p className="mt-4 text-lg text-white/90">{t("heroText")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/courses" className="rounded-full bg-white px-6 py-3 font-bold text-brand-deep hover:bg-cream">
                {t("ctaCourses")}
              </Link>
              <a href={social.youtube} target="_blank" rel="noopener noreferrer" className="rounded-full border-2 border-white px-6 py-3 font-bold hover:bg-white/10">
                {t("ctaYoutube")}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl font-extrabold">{t("pillarsTitle")}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {(["front-end", "code-quality", "career"] as const).map((p) => (
            <div key={p} className="rounded-2xl bg-white p-6 shadow-sm">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand font-mono font-bold text-white" dir="ltr" aria-hidden="true">
                {pillarIcons[p]}
              </span>
              <h3 className="mt-4 text-xl font-bold">{t(`pillars.${p}.title`)}</h3>
              <p className="mt-2 text-ink/75">{t(`pillars.${p}.text`)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-ink text-white">
        <dl className="mx-auto grid max-w-6xl grid-cols-3 gap-4 px-4 py-10 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-3xl font-extrabold text-brand md:text-5xl" dir="ltr">{s.value}</dd>
              <dd className="mt-1 text-white/80">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Courses */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl font-extrabold">{t("coursesTitle")}</h2>
          <Link href="/courses" className="font-bold text-brand">{t("allCourses")}</Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {featured.map((c) => (
            <CourseCard key={c.slug} course={c} />
          ))}
          <Link
            href="/workshops"
            className="flex flex-col justify-end rounded-2xl bg-gradient-to-br from-ink to-brand-dark p-8 text-white shadow-sm transition hover:-translate-y-1"
          >
            <span className="text-5xl" aria-hidden="true">☕</span>
            <span className="mt-6 text-2xl font-extrabold">{t("workshopsTitle")}</span>
            <span className="mt-2 text-white/85">{t("workshopsText")}</span>
            <span className="mt-6 font-bold text-brand">{t("workshopsCta")}</span>
          </Link>
        </div>
      </section>

      {/* Latest videos */}
      {videos.length > 0 && (
        <section className="bg-sand/60">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-3xl font-extrabold">{t("videosTitle")}</h2>
              <a href={social.youtube} target="_blank" rel="noopener noreferrer" className="font-bold text-brand">
                {t("videosMore")}
              </a>
            </div>
            <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
              {videos.map((v) => (
                <li key={v.id}>
                  <a
                    href={v.isShort ? `https://www.youtube.com/shorts/${v.id}` : `https://www.youtube.com/watch?v=${v.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block overflow-hidden rounded-xl bg-white shadow-sm"
                  >
                    <Image
                      src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                      alt=""
                      width={480}
                      height={360}
                      className="aspect-video w-full object-cover transition group-hover:scale-105"
                    />
                    <p className="line-clamp-2 p-3 text-sm font-semibold">{v.title}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Latest tips */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl font-extrabold">{t("tipsTitle")}</h2>
          <Link href="/tips" className="font-bold text-brand">{t("allTips")}</Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {tips.map((tip) => (
            <TipCard key={tip.slug} tip={tip} />
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-16">
        <NewsletterForm source="home" />
      </div>
    </>
  );
}
