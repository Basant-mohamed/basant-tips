"use client";

import { useActionState } from "react";
import { login, type LoginState } from "@/app/admin/actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  return (
    <form action={action} className="mt-6 space-y-4">
      <label className="block">
        <span className="text-sm font-bold">Password</span>
        <input
          type="password"
          name="password"
          required
          autoFocus
          autoComplete="current-password"
          className="mt-1 w-full rounded-xl bg-cream px-4 py-3 outline-none ring-brand/40 focus:ring-2"
        />
      </label>
      {state.error && (
        <p role="alert" className="text-sm font-semibold text-brand-deep">
          {state.error}
        </p>
      )}
      <button disabled={pending} className="btn-gradient w-full disabled:opacity-60">
        {pending ? "…" : "Log in"}
      </button>
    </form>
  );
}
