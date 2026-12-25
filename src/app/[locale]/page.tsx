import { WithCup } from "@/components/CupIcon";
import { Fragment } from "react";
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
import { homeTestimonials } from "@/content/testimonials";
import SectionHeading, { highlight } from "@/components/SectionHeading";
import { getLanding, pillars } from "@/lib/content/landing";
import { withHighlight } from "@/lib/content/rich";

export const revalidate = 86400;

const pillarIcons: Record<string, string> = { "front-end": "</>", "code-quality": "{ }", career: "★" };

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const tMeta = await getTranslations("meta");
  const tWork = await getTranslations("work");
  const videos = await getLatestVideos(6);
  const landing = await getLanding();
  const featured = courses.find((c) => c.slug === landing.course.slug) ?? courses.find((c) => c.featured);
  const allTips = await getTips(locale);
  const { quotes, samples: useSamples } = homeTestimonials(landing.testimonials);
  const hero = landing.hero;
  const pick = (v: { ar: string; en: string }, fallback: string) => v[locale] || fallback;

  return (
    <>
      {/* Hero: text on one side, portrait on the other. */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:py-24 lg:grid-cols-[7fr_5fr]">
          <div>
            <p className="font-script text-2xl text-brand"><WithCup>{pick(hero.tagline, tMeta("tagline"))}</WithCup></p>
            <h1 className="mt-5 text-4xl leading-tight font-bold tracking-tight md:text-5xl md:leading-[1.15]">{hero.title[locale] ? withHighlight(hero.title[locale]) : t.rich("heroTitle", highlight)}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{pick(hero.text, t("heroText"))}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/courses" className="btn-gradient">
                {pick(hero.ctaCourses, t("ctaCourses"))}
              </Link>
              <a href={social.youtube} target="_blank" rel="noopener noreferrer" className="btn-outline">
                {pick(hero.ctaYoutube, t("ctaYoutube"))}
              </a>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6 text-sm font-semibold text-ink/70">
              {(t.raw("heroFacts") as string[]).map((fact) => (
                <li key={fact} className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-brand" aria-hidden="true">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                  {fact}
                </li>
              ))}
            </ul>
          </div>

          <div className="mx-auto w-full max-w-sm lg:max-w-none">
            <Image
              src={hero.photo}
              alt="Basant Mohamed"
              width={720}
              height={900}
              priority
              sizes="(min-width: 1024px) 440px, 80vw"
              className="aspect-4/5 w-full rounded-2xl bg-sand object-cover object-top shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Topics as tabs: topic names on one side, photo and details of the chosen topic on the other. */}
      <section id="topics" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24">
        <SectionHeading center eyebrow={t("pillarsEyebrow")} title={t.rich("pillarsTitle", highlight)} />
        <div className="mt-12">
          <VerticalTabs
            label={t("pillarsEyebrow")}
            labels={pillars.map((p) => (
              <span key={p} className="flex items-center gap-3">
                <span className="font-mono text-sm opacity-80" dir="ltr" aria-hidden="true">
                  {pillarIcons[p]}
                </span>
                {pick(landing.topics[p].title, t(`pillars.${p}.title`))}
              </span>
            ))}
            panels={pillars.map((p) => {
              const related = allTips.filter((tip) => tip.pillar === p).slice(0, 3);
              return (
                <Fragment key={p}>
                  <div className="relative">
                    <Image
                      src={landing.topics[p].image}
                      alt=""
                      width={900}
                      height={600}
                      sizes="(min-width: 1024px) 400px, (min-width: 768px) 45vw, 90vw"
                      className="aspect-3/2 w-full rounded-xl object-cover"
                    />
                    <span
                      className="absolute -bottom-5 inset-s-6 flex h-12 w-12 items-center justify-center rounded-lg bg-brand font-mono text-base font-bold text-white shadow-md ring-4 ring-white"
                      dir="ltr"
                      aria-hidden="true"
                    >
                      {pillarIcons[p]}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{pick(landing.topics[p].title, t(`pillars.${p}.title`))}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{pick(landing.topics[p].text, t(`pillars.${p}.text`))}</p>
                    <ul className="mt-5 flex flex-wrap gap-2 text-sm font-semibold">
                      {landing.topics[p].tags[locale].map((tag) => (
                        <li key={tag} className="rounded-md border border-line bg-cream px-2.5 py-1 text-ink/75">
                          {tag}
                        </li>
                      ))}
                    </ul>
                    {related.length > 0 && (
                      <>
                        <p className="mt-6 text-sm font-bold text-muted">{t("pillarsLatest")}</p>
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
                </Fragment>
              );
            })}
          />
        </div>
      </section>

      {/* Featured course in a wavy band */}
      {featured && (
        <div id="course" className="scroll-mt-24">
          <CourseCta
            course={featured}
            eyebrow={pick(landing.course.eyebrow, t("ctaEyebrow"))}
            title={pick(landing.course.title, t("ctaTitle"))}
            text={pick(landing.course.text, t("ctaText"))}
            image={landing.course.image}
          />
        </div>
      )}

      {/* Latest videos */}
      {videos.length > 0 && (
        <section id="videos" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24">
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
                  className="card-lift group block overflow-hidden rounded-xl border border-line bg-white"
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
                      className="absolute inset-0 m-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-brand shadow-md transition group-hover:scale-105"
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

      {/* Work with me */}
      <section className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6 px-4 py-20">
          <SectionHeading eyebrow={tWork("homeEyebrow")} title={tWork.rich("homeTitle", highlight)} text={tWork("homeText")} />
          <Link href="/work-with-me" className="btn-gradient">
            {tWork("homeCta")}
          </Link>
        </div>
      </section>

      {/* Testimonials: shown once there are quotes in src/content/testimonials.ts */}
      {quotes.length > 0 && (
        <section id="testimonials" className="scroll-mt-24 border-t border-line bg-cream py-24">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeading center eyebrow={t("testimonialsEyebrow")} title={t.rich("testimonialsTitle", highlight)} />
            <div className="mt-12">
              <TestimonialCarousel
                dotLabel={t("testimonialsDot", { n: "{n}" })}
                items={quotes.map((q, i) => ({ name: useSamples ? t("testimonialsSampleName", { n: i + 1 }) : q.name, role: q.role[locale], quote: q.quote[locale] }))}
                sampleLabel={useSamples ? t("testimonialsSample") : undefined}
              />
            </div>
          </div>
        </section>
      )}

    </>
  );
}
