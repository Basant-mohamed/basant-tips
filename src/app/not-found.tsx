// Requests outside /ar and /en that reach the app (rare, the proxy redirects most).
export default function RootNotFound() {
  return (
    <html lang="en">
      <body style={{ fontFamily: "sans-serif", textAlign: "center", padding: "4rem" }}>
        <h1>404</h1>
        <a href="/">Basant&apos;s Tips</a>
      </body>
    </html>
  );
}
