import Image from "next/image";
import { LogoMark, WaveEdge } from "./DarkBandDecor";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { WithCup } from "./CupIcon";
import NewsletterForm from "./NewsletterForm";
import SocialLinks from "./SocialLinks";

/** Dark, simple footer: brand and social links, the tips sign-up, and the copyright line. */
export default function Footer({ tagline }: { tagline: string }) {
  const t = useTranslations();
  return (
    <footer className="relative isolate mt-auto bg-ink text-white">
      <WaveEdge position="top" />
      <LogoMark className="-bottom-16 inset-e-[3%] w-48! opacity-80" />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 pt-16 pb-16 md:grid-cols-[5fr_7fr]">
        <div>
          <Image src="/brand/logo-white.png" alt="Basant's Tips" width={130} height={67} />
          <p className="font-script mt-4 text-lg text-white/70">
            <WithCup>{tagline}</WithCup>
          </p>
          <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-white/50">{t("footer.follow")}</p>
          <SocialLinks className="mt-3 text-white" />
        </div>

        <NewsletterForm
          variant="dark"
          source="footer"
          eyebrow={t("footer.newsletterEyebrow")}
          title={t.rich("footer.newsletterTitle", { em: (c) => <em className="highlight">{c}</em> })}
        />
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-6 text-sm text-white/50">
          © {new Date().getFullYear()} Basant&apos;s Tips. {t("footer.rights")}
          <Link href="/privacy" className="ms-4 underline transition hover:text-white">
            {t("footer.privacy")}
          </Link>
        </p>
      </div>
    </footer>
  );
}
