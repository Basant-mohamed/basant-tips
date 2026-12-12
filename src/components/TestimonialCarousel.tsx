"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type Quote = { name: string; role: string; quote: string };

/**
 * Quote cards that slide sideways: one per view on phones, two on tablets, three on desktop.
 * Swipe or scroll to move, or use the dots. It advances on its own every few seconds, pausing while the
 * pointer or keyboard focus is inside and when the visitor prefers reduced motion.
 */
export default function TestimonialCarousel({
  items,
  dotLabel,
  sampleLabel,
}: {
  items: Quote[];
  dotLabel: string;
  /** When set, every card shows this badge (used for made-up test quotes). */
  sampleLabel?: string;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const paused = useRef(false);

  const step = useCallback(() => {
    const el = track.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return 1;
    return first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
  }, []);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const perView = Math.max(1, Math.round(el.clientWidth / step()));
    setPages(Math.max(1, items.length - perView + 1));
  }, [items.length, step]);

  const goTo = useCallback(
    (i: number) => {
      const el = track.current;
      if (!el) return;
      const rtl = getComputedStyle(el).direction === "rtl";
      el.scrollTo({ left: (rtl ? -1 : 1) * i * step(), behavior: "smooth" });
    },
    [step],
  );

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  useEffect(() => {
    if (pages < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      if (!paused.current && !document.hidden) goTo((page + 1) % pages);
    }, 5000);
    return () => clearInterval(timer);
  }, [page, pages, goTo]);

  return (
    <div
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      <ul
        ref={track}
        onScroll={(e) => setPage(Math.round(Math.abs(e.currentTarget.scrollLeft) / step()))}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-1 pt-2 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((q, i) => (
          <li key={i} className="w-full shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
            <figure className="relative flex h-full flex-col rounded-3xl bg-white p-8 shadow-sm transition hover:shadow-lg">
              {sampleLabel && (
                <span className="mb-4 w-fit rounded-full border border-dashed border-brand px-3 py-0.5 text-xs font-bold text-brand-deep">
                  {sampleLabel}
                </span>
              )}
              <blockquote className="flex-1 text-ink/80 italic">“{q.quote}”</blockquote>
              <figcaption className="mt-8 pe-14">
                <p className="text-lg font-black">{q.name}</p>
                <p className="text-sm font-bold text-brand">{q.role}</p>
              </figcaption>
              <svg
                aria-hidden="true"
                viewBox="0 0 48 40"
                className="absolute end-8 bottom-8 h-9 w-11 fill-brand/80 rtl:-scale-x-100"
              >
                <path d="M0 40V22C0 9 7 1 20 0v8c-6 1-9 5-9 12h9v20H0zm28 0V22c0-13 7-21 20-22v8c-6 1-9 5-9 12h9v20H28z" />
              </svg>
            </figure>
          </li>
        ))}
      </ul>

      {pages > 1 && (
        <div className="mt-4 flex justify-center gap-2">
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={dotLabel.replace("{n}", String(i + 1))}
              aria-current={i === page ? "true" : undefined}
              onClick={() => goTo(i)}
              className={`h-2.5 rounded-full transition-all ${i === page ? "w-7 bg-brand" : "w-2.5 bg-ink/20 hover:bg-ink/40"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
