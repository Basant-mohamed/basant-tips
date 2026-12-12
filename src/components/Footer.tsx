import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  const t = useTranslations();
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <Image src="/brand/logo-white-on-orange.jpg" alt="Basant's Tips" width={120} height={120} className="rounded-lg" />
          <p className="mt-3 text-white/70">{t("meta.tagline")}</p>
        </div>
        <nav aria-label={t("footer.pillars")}>
          <ul className="space-y-2">
            {(["courses", "workshops", "tips", "about", "contact"] as const).map((k) => (
              <li key={k}>
                <Link href={`/${k}`} className="text-white/80 hover:text-white">
                  {t(`nav.${k}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="mb-3 font-semibold">{t("contact.follow")}</p>
          <SocialLinks />
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-sm text-white/60">
        © {new Date().getFullYear()} Basant&apos;s Tips. {t("footer.rights")}
      </p>
    </footer>
  );
}
