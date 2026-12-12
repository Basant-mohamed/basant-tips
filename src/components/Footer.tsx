import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  const t = useTranslations();
  return (
    <footer className="mt-auto rounded-t-[3rem] bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <Image src="/brand/logo-white-on-orange.jpg" alt="Basant's Tips" width={110} height={110} className="rounded-2xl shadow-lg" />
          <p className="font-script mt-4 text-xl text-white/80">{t("meta.tagline")} ☕</p>
        </div>
        <nav aria-label={t("footer.pillars")}>
          <ul className="grid grid-cols-2 gap-3">
            {(["courses", "workshops", "tips", "about", "contact"] as const).map((k) => (
              <li key={k}>
                <Link href={`/${k}`} className="text-white/75 transition hover:text-brand">
                  {t(`nav.${k}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="mb-4 font-bold">{t("contact.follow")}</p>
          <SocialLinks className="text-white" />
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-sm text-white/55">
        © {new Date().getFullYear()} Basant&apos;s Tips. {t("footer.rights")}
      </p>
    </footer>
  );
}
