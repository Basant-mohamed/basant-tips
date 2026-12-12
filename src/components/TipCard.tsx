import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { TipMeta } from "@/lib/tips";

export default function TipCard({ tip }: { tip: TipMeta }) {
  const t = useTranslations();
  return (
    <article className="flex flex-col rounded-2xl border border-sand bg-white p-6">
      <p className="text-sm font-bold text-brand">{t(`home.pillars.${tip.pillar}.title`)}</p>
      <h3 className="mt-2 text-lg font-bold">
        <Link href={`/tips/${tip.slug}`} className="hover:text-brand">{tip.title}</Link>
      </h3>
      <p className="mt-2 flex-1 text-ink/75">{tip.description}</p>
      <time dateTime={tip.date} className="mt-4 text-sm text-ink/50">{tip.date}</time>
    </article>
  );
}
