import type { Metadata } from "next";
import { Baloo_2, Mukta } from "next/font/google";
import Link from "next/link";
import "@sasarjan/web-core/styles.css"; // before the site's own CSS, so site rules win ties
import "./globals.css";

// Both from Ek Type, with Devanagari, so Hindi pages can use the same faces later.
const display = Baloo_2({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-display", display: "swap" });
const body = Mukta({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  // The canonical host from the shared SaSarjan directory; resolves relative canonicals such as /ecosystem.
  metadataBase: new URL("https://nanhasitara.com"),
  title: { default: "Nanha Sitara: child development from pre-birth to 18", template: "%s | Nanha Sitara" },
  description:
    "A practical guide to child development for parents, village, school and city locality leaders, donors and government leaders.",
  // For links shared on WhatsApp, LinkedIn and the like. Each page adds its own title and description;
  // the picture is opengraph-image.jpg, next to this file.
  openGraph: { siteName: "Nanha Sitara", type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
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
              {/* The name turns white in dark mode, like the rest of the page. */}
              <picture>
                <source srcSet="/brand/nanha-sitara-on-dark.svg" media="(prefers-color-scheme: dark)" />
                <img src="/brand/nanha-sitara.svg" alt="Nanha Sitara" width={414} height={100} className="brand-logo" />
              </picture>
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
