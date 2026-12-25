"use client";

/** Most often the database can't be reached; nothing is saved until this page works again. */
export default function AdminError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-2xl font-black">Something went wrong</h1>
      <p className="mt-3 text-ink/70">The page could not be loaded. Check the database connection and try again.</p>
      <button type="button" onClick={() => retry()} className="btn-gradient mt-8">
        Try again
      </button>
    </div>
  );
}
