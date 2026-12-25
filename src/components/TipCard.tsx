import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { TipMeta } from "@/lib/tips";

export default function TipCard({ tip }: { tip: TipMeta }) {
  const t = useTranslations();
  return (
    <article className="card-lift relative flex flex-col overflow-hidden rounded-xl border border-line bg-white p-7">
      <p className="w-fit rounded-md bg-brand/10 px-2.5 py-1 text-xs font-bold text-brand-deep">{t(`home.pillars.${tip.pillar}.title`)}</p>
      <h3 className="mt-4 text-lg font-bold">
        <Link href={`/tips/${tip.slug}`} className="after:absolute after:inset-0 hover:text-brand-deep">
          {tip.title}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-ink/70">{tip.description}</p>
      <div className="mt-5 flex items-center justify-between text-sm">
        <time dateTime={tip.date} className="text-ink/50">{tip.date}</time>
        <span className="font-bold text-brand" aria-hidden="true">
          {t("tips.read")} <span className="inline-block rtl:rotate-180">→</span>
        </span>
      </div>
    </article>
  );
}
