"use client";

import Image from "next/image";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

const items = ["courses", "workshops", "tips", "about", "contact"] as const;

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const other = locale === "ar" ? "en" : "ar";

  return (
    <header className="sticky top-0 z-40 border-b border-sand bg-cream/90 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:m-2 focus:rounded focus:bg-white focus:p-2">
        {t("skip")}
      </a>
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="shrink-0" aria-label="Basant's Tips">
          <Image src="/brand/logo-outline.png" alt="Basant's Tips" width={148} height={80} priority />
        </Link>

        <nav aria-label={t("menu")} className="hidden md:block">
          <ul className="flex items-center gap-6 font-semibold">
            {items.map((key) => {
              const href = `/${key}`;
              const active = pathname.startsWith(href);
              return (
                <li key={key}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={active ? "text-brand" : "hover:text-brand"}
                  >
                    {t(key)}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link href={pathname} locale={other} className="rounded-full border border-brand px-3 py-1 text-brand hover:bg-brand hover:text-white">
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
        <nav id="mobile-nav" aria-label={t("menu")} className="border-t border-sand bg-cream md:hidden">
          <ul className="flex flex-col px-4 py-2 font-semibold">
            {items.map((key) => (
              <li key={key}>
                <Link href={`/${key}`} className="block py-3" onClick={() => setOpen(false)}>
                  {t(key)}
                </Link>
              </li>
            ))}
            <li>
              <Link href={pathname} locale={other} className="block py-3 text-brand" onClick={() => setOpen(false)}>
                {t("switch")}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
