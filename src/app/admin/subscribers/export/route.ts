import { isAdmin } from "@/lib/admin/auth";
import { getSubscribers } from "@/lib/admin/subscribers";

/** A quoted CSV cell. Text that a spreadsheet would run as a formula gets a leading apostrophe. */
const cell = (value: string) => `"${(/^[=+\-@\t\r]/.test(value) ? `'${value}` : value).replaceAll('"', '""')}"`;

export async function GET() {
  if (!(await isAdmin())) return new Response("Not allowed", { status: 401 });
  const rows = (await getSubscribers()).map((s) => [s.email, s.createdAt, s.source, s.locale, s.synced ? "yes" : "no"]);
  const csv = [["email", "signed_up", "source", "language", "in_brevo"], ...rows].map((r) => r.map(cell).join(",")).join("\r\n");
  return new Response(csv, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": 'attachment; filename="subscribers.csv"',
      "cache-control": "no-store",
    },
  });
}
