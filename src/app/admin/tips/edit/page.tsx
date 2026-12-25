import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { fileTips, mergeTips, savedTips, type TipDoc } from "@/lib/tips";
import AdminHeader from "@/components/admin/AdminHeader";
import TipEditor from "@/components/admin/TipEditor";

export const dynamic = "force-dynamic";

export default async function EditTipPage({ searchParams }: PageProps<"/admin/tips/edit">) {
  await requireAdmin();
  const { slug } = await searchParams;
  const saved = await savedTips();
  const blank: TipDoc = {
    slug: "",
    date: new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo" }).format(new Date()),
    pillar: "front-end",
    published: false,
    title: { ar: "", en: "" },
    description: { ar: "", en: "" },
    body: { ar: "", en: "" },
  };
  const tip = slug ? mergeTips(saved).find((t) => t.slug === slug) : blank;
  if (!tip) notFound();

  const builtIn = fileTips().some((t) => t.slug === tip.slug);
  const edited = saved.some((t) => t.slug === tip.slug);

  return (
    <div className="min-h-screen">
      <AdminHeader active="tips" />
      <TipEditor initial={tip} isNew={!slug} builtIn={builtIn} edited={edited} />
    </div>
  );
}
