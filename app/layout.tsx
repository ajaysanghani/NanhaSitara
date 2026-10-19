import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Nanha Sitara", template: "%s · Nanha Sitara" },
  description: "A simple guide to child development, from pre-birth to 18 years.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link href="/" className="brand">
            ⭐ Nanha Sitara
          </Link>
          <nav className="site-nav" aria-label="Main">
            <Link href="/#roles">Roles</Link>
            <Link href="/#ages">Ages</Link>
          </nav>
        </header>
        <main className="container">{children}</main>
        <footer className="site-footer">
          General guidance only. Consult a doctor or paediatrician for personal concerns.
        </footer>
      </body>
    </html>
  );
}
