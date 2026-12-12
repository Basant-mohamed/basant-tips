// The real <html> lives in app/[locale]/layout.tsx so lang and dir follow the language.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
