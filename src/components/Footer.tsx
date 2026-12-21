import { WithCup } from "./CupIcon";
import Image from "next/image";
import { useTranslations } from "next-intl";
import NewsletterForm from "./NewsletterForm";
import SocialLinks from "./SocialLinks";

/** Footer in the style of the template's "Contact us" area: a wavy orange band with white cards on top. */
export default function Footer({ tagline }: { tagline: string }) {
  const t = useTranslations();
  return (
    <footer className="relative isolate mt-auto overflow-hidden pt-24 text-white">
      {/* Wavy gradient background, like the template's footer-bg */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1600 686"
        preserveAspectRatio="none"
        className="absolute inset-0 -z-10 h-full w-full rtl:-scale-x-100"
      >
        <defs>
          <linearGradient id="footer-wave" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#f7c59f" />
            <stop offset="0.45" stopColor="#dd6200" />
            <stop offset="1" stopColor="#a8360f" />
          </linearGradient>
        </defs>
        <path
          fill="url(#footer-wave)"
          d="M0 352C200 330 420 410 640 450 860 480 1010 400 1090 320 1210 170 1300 0 1480 0L1600 12V686H0Z"
        />
      </svg>

      <div className="mx-auto grid max-w-6xl items-end gap-8 px-4 md:grid-cols-2">
        <div className="rounded-3xl bg-white p-8 text-ink shadow-xl md:p-10">
          <Image src="/brand/logo-white-on-orange.jpg" alt="Basant's Tips" width={90} height={90} className="rounded-2xl shadow-lg" />
          <p className="font-script mt-4 text-xl text-brand-deep"><WithCup>{tagline}</WithCup></p>
          <p className="mt-6 font-bold">{t("footer.follow")}</p>
          <SocialLinks className="mt-3 text-brand" />
        </div>

        <NewsletterForm
          variant="card"
          source="footer"
          eyebrow={t("footer.newsletterEyebrow")}
          title={t.rich("footer.newsletterTitle", {
            em: (c) => <em className="text-gradient font-script not-italic">{c}</em>,
          })}
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-10 pb-8 text-center">
        <p className="text-sm text-white/85">
          © {new Date().getFullYear()} Basant&apos;s Tips. {t("footer.rights")}
        </p>
      </div>
    </footer>
  );
}
