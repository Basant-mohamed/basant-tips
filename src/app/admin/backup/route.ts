import { isAdmin } from "@/lib/admin/auth";
import { listAll, readDoc } from "@/lib/content/store";

/** Everything the site keeps in its database, as one JSON file. A failed read fails the whole download. */
export async function GET() {
  if (!(await isAdmin())) return new Response("Not allowed", { status: 401 });
  const [landing, tips, messages, subscribers] = await Promise.all([
    readDoc("landing"),
    readDoc("tips"),
    listAll("contact-messages"),
    listAll("subscribers"),
  ]);
  const date = new Date().toISOString().slice(0, 10);
  return new Response(JSON.stringify({ date, landing, tips, messages, subscribers }, null, 2), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "content-disposition": `attachment; filename="basant-tips-backup-${date}.json"`,
      "cache-control": "no-store",
    },
  });
}
