import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getTips } from "@/lib/tips";
import { getLatestVideos } from "@/lib/youtube";
import { social } from "@/lib/site";
import VerticalTabs from "@/components/VerticalTabs";
import CourseCta from "@/components/CourseCta";
import { courses } from "@/content/courses";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import { testimonials } from "@/content/testimonials";
import NewsletterForm from "@/components/NewsletterForm";
import SectionHeading, { highlight } from "@/components/SectionHeading";
import { BlobPortrait, ConcentricArcs, DotCircle, DotWave } from "@/components/Decor";

export const revalidate = 86400;

const pillarIcons: Record<string, string> = { "front-end": "</>", "code-quality": "{ }", career: "★" };

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const tMeta = await getTranslations("meta");
  const videos = await getLatestVideos(6);
  const featured = courses.find((c) => c.featured);
  const allTips = getTips(locale);
  const pillars = ["front-end", "code-quality", "career"] as const;

  return (
    <>
      {/* Banner: text on one side, portrait in layered gradient blobs on the other, rings at the edge. */}
      <section className="relative isolate overflow-hidden bg-white">
        <ConcentricArcs className="absolute inset-s-0 -bottom-24 -z-10 hidden h-auto w-40 md:block lg:w-54 rtl:-scale-x-100" />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-14 pb-20 md:pt-20 lg:grid-cols-2">
          <div>
            <p className="font-script text-2xl text-brand md:text-3xl">{tMeta("tagline")} ☕</p>
            <h1 className="mt-5 text-4xl leading-tight font-black md:text-6xl md:leading-[1.15]">{t.rich("heroTitle", highlight)}</h1>
            <p className="mt-5 max-w-xl text-lg text-ink/75">{t("heroText")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/courses" className="btn-gradient">
                {t("ctaCourses")}
              </Link>
              <a href={social.youtube} target="_blank" rel="noopener noreferrer" className="btn-outline">
                {t("ctaYoutube")}
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <DotCircle className="absolute -top-8 -inset-e-16 -z-10 h-auto w-64 md:w-80 lg:-inset-e-24 lg:w-95" />
            <BlobPortrait src="/brand/basant-portrait.jpg" alt="Basant Mohamed" className="relative h-auto w-full drop-shadow-xl" />
          </div>
        </div>
      </section>

      {/* Topics as tabs: topic names on one side, photo and details of the chosen topic on the other. */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <SectionHeading center eyebrow={t("pillarsEyebrow")} title={t.rich("pillarsTitle", highlight)} />
        <div className="mt-12">
          <VerticalTabs
            label={t("pillarsEyebrow")}
            labels={pillars.map((p) => (
              <span key={p} className="flex items-center gap-3">
                <span className="font-mono text-sm opacity-80" dir="ltr" aria-hidden="true">
                  {pillarIcons[p]}
                </span>
                {t(`pillars.${p}.title`)}
              </span>
            ))}
            panels={pillars.map((p) => {
              const related = allTips.filter((tip) => tip.pillar === p).slice(0, 3);
              return (
                <>
                  <div className="relative">
                    <Image
                      src={`/topics/${p}.jpg`}
                      alt=""
                      width={900}
                      height={600}
                      sizes="(min-width: 1024px) 400px, (min-width: 768px) 45vw, 90vw"
                      className="aspect-3/2 w-full rounded-2xl object-cover"
                    />
                    <span
                      className="absolute -bottom-5 inset-s-6 flex h-14 w-14 items-center justify-center rounded-full bg-linear-to-br from-brand to-brand-deep font-mono text-lg font-bold text-white shadow-lg ring-4 ring-white"
                      dir="ltr"
                      aria-hidden="true"
                    >
                      {pillarIcons[p]}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold">{t(`pillars.${p}.title`)}</h3>
                    <p className="mt-3 text-ink/75">{t(`pillars.${p}.text`)}</p>
                    <ul className="mt-5 flex flex-wrap gap-2 text-sm font-semibold">
                      {(t.raw(`pillars.${p}.tags`) as string[]).map((tag) => (
                        <li key={tag} className="rounded-full bg-sand px-3 py-1 text-brand-dark">
                          {tag}
                        </li>
                      ))}
                    </ul>
                    {related.length > 0 && (
                      <>
                        <p className="mt-6 text-sm font-bold text-ink/60">{t("pillarsLatest")}</p>
                        <ul className="mt-2 space-y-2">
                          {related.map((tip) => (
                            <li key={tip.slug} className="flex gap-2">
                              <span className="text-brand" aria-hidden="true">✔</span>
                              <Link href={`/tips/${tip.slug}`} className="font-semibold hover:text-brand-deep">
                                {tip.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                    <div className="mt-7">
                      <Link href={{ pathname: "/tips", hash: p }} className="btn-gradient">
                        {t("pillarsCta")}
                      </Link>
                    </div>
                  </div>
                </>
              );
            })}
          />
        </div>
      </section>

      {/* Featured course in a wavy band */}
      {featured && <CourseCta course={featured} />}

      {/* Latest videos */}
      {videos.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow={t("videosEyebrow")} title={t.rich("videosTitle", highlight)} />
            <a href={social.youtube} target="_blank" rel="noopener noreferrer" className="btn-outline">
              {t("videosMore")}
            </a>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3">
            {videos.map((v) => (
              <li key={v.id}>
                <a
                  href={v.isShort ? `https://www.youtube.com/shorts/${v.id}` : `https://www.youtube.com/watch?v=${v.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-lift group block overflow-hidden rounded-2xl bg-white shadow-sm"
                >
                  <span className="relative block">
                    <Image
                      src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                      alt=""
                      width={480}
                      height={360}
                      className="aspect-video w-full object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 m-auto flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-brand to-brand-deep text-white shadow-lg transition group-hover:scale-110"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </span>
                  <p className="line-clamp-2 p-4 text-sm font-semibold">{v.title}</p>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Call to action: workshops */}
      <section className="mx-auto max-w-6xl px-4 pt-20">
        <div className="relative isolate grid items-center gap-8 overflow-hidden rounded-[2.5rem] bg-linear-to-br from-brand to-brand-deep p-8 text-white md:grid-cols-[2fr_3fr] md:p-14">
          <span aria-hidden="true" className="absolute -top-20 -right-20 -z-10 h-64 w-64 rounded-full bg-white/10" />
          <span aria-hidden="true" className="absolute -bottom-24 left-1/3 -z-10 h-56 w-56 rounded-full bg-white/10" />
          <Image
            src="/brand/icon-cup-orange.jpg"
            alt=""
            width={300}
            height={300}
            className="mx-auto w-40 rounded-3xl shadow-2xl ring-8 ring-white/15 md:w-60"
          />
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/80">{t("workshopsEyebrow")}</p>
            <h2 className="font-script mt-2 text-4xl md:text-5xl">{t("workshopsTitle")}</h2>
            <p className="mt-4 text-lg text-white/90">{t("workshopsText")}</p>
            <Link
              href="/workshops"
              className="mt-8 inline-block rounded-full bg-white px-8 py-3 font-bold text-brand-deep shadow-lg transition hover:-translate-y-0.5"
            >
              {t("workshopsCta")}
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials: shown only once there are real quotes in src/content/testimonials.ts */}
      {testimonials.length > 0 && (
        <section className="relative isolate overflow-hidden pt-24 pb-10">
          <DotWave className="absolute -top-6 inset-s-0 -z-10 h-auto w-[min(600px,70vw)] rtl:-scale-x-100" />
          <DotWave className="absolute bottom-0 inset-e-0 -z-10 h-auto w-[min(600px,70vw)] rotate-180 rtl:-scale-x-100" />
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeading center eyebrow={t("testimonialsEyebrow")} title={t.rich("testimonialsTitle", highlight)} />
            <div className="mt-12">
              <TestimonialCarousel
                dotLabel={t("testimonialsDot")}
                items={testimonials.map((q) => ({ name: q.name, role: q.role[locale], quote: q.quote[locale] }))}
              />
            </div>
          </div>
        </section>
      )}

      <div className="mx-auto max-w-6xl px-4 py-20">
        <NewsletterForm source="home" />
      </div>
    </>
  );
}
