import { requireAdmin } from "@/lib/admin/auth";
import { getMessages, TOPIC_LABELS } from "@/lib/admin/messages";
import { storeKind } from "@/lib/content/store";
import AdminHeader from "@/components/admin/AdminHeader";
import MessageActions from "@/components/admin/MessageActions";

export const dynamic = "force-dynamic";

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Cairo" });

export default async function MessagesPage() {
  await requireAdmin();
  let messages: Awaited<ReturnType<typeof getMessages>> = [];
  let error = "";
  try {
    messages = await getMessages();
  } catch (e) {
    error = e instanceof Error ? e.message : "Could not load the messages.";
  }
  const unread = messages.filter((m) => !m.read).length;

  return (
    <div className="min-h-screen">
      <AdminHeader active="messages" />
      <main className="mx-auto max-w-4xl px-4 py-8">
        <h1 className="text-2xl font-black">Contact messages</h1>
        <p className="mt-1 text-sm text-ink/60">
          {messages.length} message{messages.length === 1 ? "" : "s"}
          {unread > 0 && `, ${unread} unread`}. Newest first.
        </p>
        {storeKind === "none" && (
          <p className="mt-4 rounded-xl bg-sand px-4 py-3 text-sm">
            No database connected, so messages can&apos;t be saved yet. Add the Upstash Redis keys to the site&apos;s environment.
          </p>
        )}
        {error && <p className="mt-4 rounded-xl bg-sand px-4 py-3 text-sm text-brand-deep">{error}</p>}

        {messages.length === 0 && !error ? (
          <p className="mt-8 rounded-2xl bg-white p-8 text-center text-ink/60 shadow-sm">No messages yet.</p>
        ) : (
          <ul className="mt-6 space-y-4">
            {messages.map((m) => (
              <li
                key={m.id}
                className={`rounded-2xl bg-white p-6 shadow-sm ${m.read ? "" : "border-s-4 border-brand"}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-bold">
                      {m.name}
                      {!m.read && <span className="ms-2 rounded-full bg-brand px-2 py-0.5 text-xs text-white">New</span>}
                      {m.topic && <span className="ms-2 rounded-full bg-sand px-2 py-0.5 text-xs">{TOPIC_LABELS[m.topic]}</span>}
                    </p>
                    <a href={`mailto:${m.email}`} className="text-sm text-brand-deep hover:underline" dir="ltr">
                      {m.email}
                    </a>
                  </div>
                  <p className="text-xs text-ink/50">
                    {dateFormat.format(new Date(m.createdAt))}
                    {m.locale && ` · ${m.locale.toUpperCase()}`}
                    {!m.emailed && " · not emailed"}
                  </p>
                </div>
                <p className="mt-4 whitespace-pre-wrap text-ink/85" dir="auto">
                  {m.message}
                </p>
                <MessageActions id={m.id} email={m.email} name={m.name} read={m.read} />
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
