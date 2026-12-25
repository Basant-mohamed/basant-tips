"use client";

import { useTransition } from "react";
import { deleteSubscriber } from "@/app/admin/actions";

export default function RemoveSubscriber({ email }: { email: string }) {
  const [pending, start] = useTransition();
  return (
    <button
      disabled={pending}
      onClick={() => {
        if (confirm(`Remove ${email} from this list? Remove it in Brevo too if it is there.`)) start(() => deleteSubscriber(email));
      }}
      className="rounded-full px-3 py-1.5 text-sm font-semibold text-brand-deep transition hover:bg-sand disabled:opacity-50"
    >
      Remove
    </button>
  );
}
