"use client";

/** Last resort, when the site's own layout fails. It has no styles or translations to rely on. */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "sans-serif", textAlign: "center", padding: "4rem 1rem" }}>
        <title>Basant&apos;s Tips</title>
        <h1>Something went wrong</h1>
        <p dir="rtl" lang="ar">حصلت مشكلة. جرب تاني بعد شوية.</p>
        <button type="button" onClick={() => retry()} style={{ padding: "0.6rem 1.4rem", cursor: "pointer" }}>
          Try again · جرب تاني
        </button>
      </body>
    </html>
  );
}
