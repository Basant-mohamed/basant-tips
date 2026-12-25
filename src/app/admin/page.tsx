import { promises as fs } from "node:fs";
import path from "node:path";
import { requireAdmin } from "@/lib/admin/auth";
import { getLandingFresh } from "@/lib/content/landing";
import { storeKind } from "@/lib/content/store";
import { courses } from "@/content/courses";
import AdminEditor from "@/components/admin/AdminEditor";
import AdminHeader from "@/components/admin/AdminHeader";

export const dynamic = "force-dynamic";

/** Pictures already in the site's public folder, offered as choices for the image fields. */
async function siteImages(): Promise<string[]> {
  const root = path.join(process.cwd(), "public");
  const out: string[] = [];
  async function walk(dir: string) {
    for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) await walk(full);
      else if (/\.(jpe?g|png|webp|avif)$/i.test(entry.name)) out.push("/" + path.relative(root, full).split(path.sep).join("/"));
    }
  }
  try {
    await walk(root);
  } catch {
    // Not available on this server; the fields still accept a typed path.
  }
  return out.sort();
}

export default async function AdminPage() {
  await requireAdmin();
  const [content, images] = await Promise.all([getLandingFresh(), siteImages()]);

  return (
    <div className="min-h-screen">
      <AdminHeader active="landing" />

      {storeKind !== "redis" && (
        <p className="mx-auto mt-6 max-w-6xl rounded-xl bg-sand px-4 py-3 text-sm">
          {storeKind === "local"
            ? "No database connected: changes are saved in a local file (.data/landing.json) on this computer only."
            : "No database connected: saving is off. Add the Upstash Redis keys (KV_REST_API_URL, KV_REST_API_TOKEN) to the site's environment."}
        </p>
      )}

      <AdminEditor initial={content} images={images} courses={courses.map((c) => ({ slug: c.slug, title: c.title.en, image: c.image }))} />
    </div>
  );
}
