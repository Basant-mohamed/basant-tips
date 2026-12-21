import { promises as fs } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { requireAdmin } from "@/lib/admin/auth";
import { getLandingFresh } from "@/lib/content/landing";
import { storeKind } from "@/lib/content/store";
import { courses } from "@/content/courses";
import AdminEditor from "@/components/admin/AdminEditor";
import { logout } from "./actions";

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
      <header className="nav-gradient sticky top-0 z-20 text-white shadow-lg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
          <div className="flex items-center gap-3">
            <Image src="/brand/logo-white.png" alt="Basant's Tips" width={90} height={47} />
            <span className="font-bold">Admin</span>
          </div>
          <div className="flex items-center gap-2 text-sm font-semibold">
            <a href="/en" target="_blank" className="rounded-full px-3 py-1.5 hover:bg-white/15">
              View site (EN)
            </a>
            <a href="/ar" target="_blank" className="rounded-full px-3 py-1.5 hover:bg-white/15">
              View site (AR)
            </a>
            <form action={logout}>
              <button className="rounded-full bg-white px-4 py-1.5 font-bold text-brand-deep">Log out</button>
            </form>
          </div>
        </div>
      </header>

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
