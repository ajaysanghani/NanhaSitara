import type { Metadata } from "next";
import { Baloo_2, Mukta } from "next/font/google";
import Link from "next/link";
import "@sasarjan/web-core/styles.css"; // before the site's own CSS, so site rules win ties
import "./globals.css";

// Both from Ek Type, with Devanagari, so Hindi pages can use the same faces later.
const display = Baloo_2({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-display", display: "swap" });
const body = Mukta({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body", display: "swap" });

const star =
  "M0,-12 C1.6,-2.6 2.6,-1.6 12,0 C2.6,1.6 1.6,2.6 0,12 C-1.6,2.6 -2.6,1.6 -12,0 C-2.6,-1.6 -1.6,-2.6 0,-12Z";

export const metadata: Metadata = {
  // The canonical host from the shared SaSarjan directory; resolves relative canonicals such as /ecosystem.
  metadataBase: new URL("https://nanhasitara.com"),
  title: { default: "Nanha Sitara: child development from pre-birth to 18", template: "%s | Nanha Sitara" },
  description:
    "A practical guide to child development for parents, village, school and city locality leaders, donors and government leaders.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <header className="site-header">
          <div className="header-inner">
            <Link href="/" className="brand">
              <svg viewBox="-12 -12 24 24" className="brand-mark" aria-hidden="true">
                <path d={star} />
              </svg>
              Nanha Sitara
            </Link>
            <nav className="site-nav" aria-label="Main">
              <Link href="/#roles" className="nav-secondary">
                Roles
              </Link>
              <Link href="/programmes">Programmes</Link>
              <Link href="/#ages" className="nav-secondary">
                Ages
              </Link>
              <Link href="/get-involved" className="nav-cta">
                Get involved
              </Link>
            </nav>
          </div>
        </header>
        {/* Each route group renders its own <main> and footer, so /ecosystem can condense the footer. */}
        {children}
      </body>
    </html>
  );
}
