import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { mergeTips, savedTips, type TipDoc } from "@/lib/tips";
import { storeKind } from "@/lib/content/store";
import AdminHeader from "@/components/admin/AdminHeader";

export const dynamic = "force-dynamic";

export default async function TipsAdminPage() {
  await requireAdmin();
  let tips: TipDoc[] = [];
  let error = "";
  try {
    tips = mergeTips(await savedTips());
  } catch (e) {
    error = e instanceof Error ? e.message : "Could not load the tips.";
  }

  return (
    <div className="min-h-screen">
      <AdminHeader active="tips" />
      <main className="mx-auto max-w-4xl px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-black">Tips</h1>
          <Link href="/admin/tips/edit" className="btn-gradient">
            + New tip
          </Link>
        </div>
        {storeKind === "none" && (
          <p className="mt-4 rounded-xl bg-sand px-4 py-3 text-sm">
            No database connected, so tips can&apos;t be saved. Add the Upstash Redis keys to the site&apos;s environment.
          </p>
        )}
        {error && <p className="mt-4 rounded-xl bg-sand px-4 py-3 text-sm text-brand-deep">{error}</p>}
        <ul className="mt-6 space-y-3">
          {tips.map((t) => (
            <li key={t.slug}>
              <Link
                href={`/admin/tips/edit?slug=${t.slug}`}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-5 shadow-sm transition hover:shadow"
              >
                <span className="font-bold" dir="auto">{t.title.en || t.title.ar}</span>
                <span className="flex items-center gap-3 text-xs text-ink/60">
                  {t.date}
                  <span className={`rounded-full px-2 py-0.5 font-bold ${t.published ? "bg-green-100 text-green-800" : "bg-sand"}`}>
                    {t.published ? "Published" : "Draft"}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
