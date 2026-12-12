import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-7xl font-extrabold text-brand">404</p>
      <h1 className="mt-4 text-2xl font-bold">{t("title")}</h1>
      <Link href="/" className="mt-8 inline-block rounded-full bg-brand px-6 py-3 font-bold text-white">
        {t("back")}
      </Link>
    </div>
  );
}
