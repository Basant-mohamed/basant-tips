import { requireAdmin } from "@/lib/admin/auth";
import { getSubscribers } from "@/lib/admin/subscribers";
import { storeKind } from "@/lib/content/store";
import AdminHeader from "@/components/admin/AdminHeader";
import RemoveSubscriber from "@/components/admin/RemoveSubscriber";

export const dynamic = "force-dynamic";

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "Africa/Cairo" });

export default async function SubscribersPage() {
  await requireAdmin();
  let list: Awaited<ReturnType<typeof getSubscribers>> = [];
  let error = "";
  try {
    list = await getSubscribers();
  } catch (e) {
    error = e instanceof Error ? e.message : "Could not load the subscribers.";
  }
  const missing = list.filter((s) => !s.synced).length;

  return (
    <div className="min-h-screen">
      <AdminHeader active="subscribers" />
      <main className="mx-auto max-w-4xl px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-black">Subscribers</h1>
          {list.length > 0 && (
            <a href="/admin/subscribers/export" download className="btn-outline">
              Download CSV
            </a>
          )}
        </div>
        <p className="mt-1 text-sm text-ink/60">
          {list.length} email{list.length === 1 ? "" : "s"}
          {missing > 0 && `, ${missing} not in Brevo (download the CSV and import it there)`}.
        </p>
        {storeKind === "none" && (
          <p className="mt-4 rounded-xl bg-sand px-4 py-3 text-sm">
            No database connected, so sign-ups can&apos;t be saved here. Add the Upstash Redis keys to the site&apos;s environment.
          </p>
        )}
        {error && <p className="mt-4 rounded-xl bg-sand px-4 py-3 text-sm text-brand-deep">{error}</p>}

        {list.length === 0 && !error ? (
          <p className="mt-8 rounded-2xl bg-white p-8 text-center text-ink/60 shadow-sm">No subscribers yet.</p>
        ) : (
          <ul className="mt-6 divide-y divide-line rounded-2xl bg-white shadow-sm">
            {list.map((s) => (
              <li key={s.email} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div>
                  <p className="font-bold" dir="ltr">{s.email}</p>
                  <p className="text-xs text-ink/50">
                    {dateFormat.format(new Date(s.createdAt))} · {s.source}
                    {s.locale && ` · ${s.locale.toUpperCase()}`}
                    {!s.synced && " · not in Brevo"}
                  </p>
                </div>
                <RemoveSubscriber email={s.email} />
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
