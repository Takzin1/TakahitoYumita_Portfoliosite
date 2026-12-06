// Pass-through root layout. Each route renders its own <html> document:
// - src/app/page.tsx (static root redirect) renders a minimal document, and
// - src/app/[locale]/layout.tsx renders the full localized document.
// This keeps multiple root documents working with `output: "export"`.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
