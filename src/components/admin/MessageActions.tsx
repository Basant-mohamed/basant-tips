"use client";

import { useTransition } from "react";
import { deleteMessage, setMessageRead } from "@/app/admin/actions";

export default function MessageActions({ id, email, name, read }: { id: string; email: string; name: string; read: boolean }) {
  const [pending, start] = useTransition();
  const btn = "rounded-full px-3 py-1.5 text-sm font-semibold transition disabled:opacity-50";
  return (
    <div className="mt-5 flex flex-wrap gap-2 border-t border-sand pt-4">
      <a href={`mailto:${email}?subject=${encodeURIComponent("Re: your message to Basant's Tips")}`} className={`${btn} bg-brand text-white`}>
        Reply by email
      </a>
      <button disabled={pending} onClick={() => start(() => setMessageRead(id, !read))} className={`${btn} hover:bg-cream`}>
        {read ? "Mark as unread" : "Mark as read"}
      </button>
      <button
        disabled={pending}
        onClick={() => {
          if (confirm(`Delete the message from ${name}? This can't be undone.`)) start(() => deleteMessage(id));
        }}
        className={`${btn} text-brand-deep hover:bg-sand`}
      >
        Delete
      </button>
    </div>
  );
}
