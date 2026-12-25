import Image from "next/image";
import Link from "next/link";
import { logout } from "@/app/admin/actions";
import { unreadCount } from "@/lib/admin/messages";

export default async function AdminHeader({ active }: { active: "landing" | "tips" | "messages" | "subscribers" }) {
  const unread = await unreadCount();
  const tab = (on: boolean) => `rounded-full px-3 py-1.5 ${on ? "bg-white/20" : "hover:bg-white/15"}`;
  return (
    <header className="nav-gradient sticky top-0 z-20 text-white shadow-lg">
      <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 whitespace-nowrap">
        <div className="flex flex-wrap items-center gap-1 text-sm font-semibold sm:gap-2">
          <Image src="/brand/logo-white.png" alt="Basant's Tips" width={90} height={47} className="me-3" />
          <Link href="/admin" className={tab(active === "landing")}>
            Landing page
          </Link>
          <Link href="/admin/tips" className={tab(active === "tips")}>
            Tips
          </Link>
          <Link href="/admin/subscribers" className={tab(active === "subscribers")}>
            Subscribers
          </Link>
          <Link href="/admin/messages" className={`${tab(active === "messages")} flex items-center gap-2`}>
            Messages
            {unread > 0 && (
              <span className="rounded-full bg-white px-2 py-0.5 text-xs font-bold text-brand-deep" aria-label={`${unread} unread`}>
                {unread}
              </span>
            )}
          </Link>
        </div>
        <div className="ms-auto flex items-center gap-2 text-sm font-semibold">
          <a href="/admin/backup" download className="rounded-full px-3 py-1.5 hover:bg-white/15">
            Backup
          </a>
          <a href="/en" target="_blank" className="rounded-full px-3 py-1.5 hover:bg-white/15">
            View site
          </a>
          <form action={logout}>
            <button className="rounded-full bg-white px-4 py-1.5 font-bold text-brand-deep">Log out</button>
          </form>
        </div>
      </div>
    </header>
  );
}
