"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

type Key = "home" | "topics" | "course" | "videos" | "testimonials" | "contact" | "courses" | "workshops" | "tips" | "about";
type Item = { key: Key; href: string | { pathname: "/"; hash: string } };

/** Like the template: the main links jump to sections of the home page; the other pages sit under "Pages". */
function menu(showTestimonials: boolean) {
  const section = (key: Key): Item => ({ key, href: { pathname: "/", hash: key } });
  const main: Item[] = [
    { key: "home", href: "/" },
    section("topics"),
    section("course"),
    section("videos"),
    ...(showTestimonials ? [section("testimonials")] : []),
  ];
  const pages: Item[] = (["courses", "workshops", "tips", "about"] as const).map((key) => ({ key, href: `/${key}` }));
  const contact: Item = { key: "contact", href: "/contact" };
  return { main, pages, contact };
}

/**
 * At the top of the page the menu is a gradient tab hanging from the top edge (concave top corners,
 * rounded bottom). Once the page scrolls it widens into a full-width gradient bar with a shadow.
 */
export default function Header({ showTestimonials = false }: { showTestimonials?: boolean }) {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const other = locale === "ar" ? "en" : "ar";
  const { main, pages, contact } = menu(showTestimonials);
  const pageActive = pages.some((p) => typeof p.href === "string" && pathname.startsWith(p.href));
  const pill = (active: boolean) =>
    `block rounded-full px-3 py-2 tracking-wide transition lg:px-4 ${
      active ? "bg-white/20 text-white" : "text-white/85 hover:bg-white/10 hover:text-white"
    }`;

  // Close the "Pages" dropdown after a choice or a click elsewhere.
  useEffect(() => {
    const close = (e: MouseEvent) => {
      document.querySelectorAll<HTMLDetailsElement>("details[data-pages][open]").forEach((d) => {
        if (!d.contains(e.target as Node) || (e.target as HTMLElement).closest("a")) d.open = false;
      });
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 md:px-6 ${scrolled || open ? "" : "md:bg-white"}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:m-2 focus:rounded focus:bg-white focus:p-2">
        {t("skip")}
      </a>
      <div
        className={`nav-gradient mx-auto text-white transition-all duration-500 ${
          scrolled || open ? "max-w-none shadow-lg md:-mx-6" : "nav-tab md:max-w-6xl"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 md:px-8">
          <Link href="/" className="shrink-0" aria-label="Basant's Tips">
            <Image src="/brand/logo-white.png" alt="Basant's Tips" width={120} height={62} priority />
          </Link>

          <nav aria-label={t("menu")} className="hidden md:block">
            <ul className="flex items-center gap-1 text-[15px] font-semibold lg:gap-3">
              {main.map(({ key, href }) => (
                <li key={key}>
                  <Link
                    href={href}
                    aria-current={key === "home" && pathname === "/" ? "page" : undefined}
                    className={pill(key === "home" && pathname === "/")}
                  >
                    {t(key)}
                  </Link>
                </li>
              ))}
              <li>
                <details data-pages className="relative">
                  <summary className={`${pill(pageActive)} flex cursor-pointer list-none items-center gap-1 [&::-webkit-details-marker]:hidden`}>
                    {t("pages")}
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </summary>
                  <ul className="absolute end-0 top-full mt-2 w-48 overflow-hidden rounded-2xl bg-white py-2 text-ink shadow-xl">
                    {pages.map(({ key, href }) => {
                      const active = typeof href === "string" && pathname.startsWith(href);
                      return (
                        <li key={key}>
                          <Link
                            href={href}
                            aria-current={active ? "page" : undefined}
                            className={`block px-5 py-2.5 transition hover:bg-cream hover:text-brand ${active ? "text-brand" : ""}`}
                          >
                            {t(key)}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </details>
              </li>
              <li>
                <Link href={contact.href} aria-current={pathname.startsWith("/contact") ? "page" : undefined} className={pill(pathname.startsWith("/contact"))}>
                  {t("contact")}
                </Link>
              </li>
              <li className="ms-2">
                <Link
                  href={pathname}
                  locale={other}
                  className="block rounded-full bg-white px-4 py-1.5 font-bold text-brand-deep transition hover:bg-cream"
                >
                  {t("switch")}
                </Link>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            className="rounded p-2 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={t("menu")}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
            </svg>
          </button>
        </div>

        {open && (
          <nav id="mobile-nav" aria-label={t("menu")} className="border-t border-white/20 md:hidden">
            <ul className="flex flex-col px-4 py-2 font-semibold">
              {[...main, ...pages, contact].map(({ key, href }) => (
                <li key={key}>
                  <Link href={href} className="block py-3" onClick={() => setOpen(false)}>
                    {t(key)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={pathname} locale={other} className="block py-3" onClick={() => setOpen(false)}>
                  {t("switch")}
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
