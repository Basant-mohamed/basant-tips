import Image from "next/image";
import { redirect } from "next/navigation";
import { adminEnabled, isAdmin } from "@/lib/admin/auth";
import LoginForm from "@/components/admin/LoginForm";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-xl">
        <div className="nav-gradient -mx-8 -mt-8 mb-6 flex justify-center rounded-t-3xl py-6">
          <Image src="/brand/logo-white.png" alt="Basant's Tips" width={140} height={73} />
        </div>
        <h1 className="text-2xl font-black">Admin panel</h1>
        {adminEnabled() ? (
          <LoginForm />
        ) : (
          <p className="mt-4 rounded-xl bg-sand p-4 text-sm">
            The admin panel is off. Set <code>ADMIN_PASSWORD</code> in the site&apos;s environment variables to turn it on.
          </p>
        )}
      </div>
    </main>
  );
}
