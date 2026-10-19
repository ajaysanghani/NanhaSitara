import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import { audiences } from "@/lib/audiences";
import { getInvolvedHref } from "@/lib/enquiry";
import { programmes } from "@/lib/programmes";
import "./globals.css";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Nanha Sitara · Child development from pre-birth to 18", template: "%s · Nanha Sitara" },
  description:
    "A practical guide to child development for parents, village, school and city locality leaders, donors and government leaders.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <header className="site-header">
          <div className="header-inner">
            <Link href="/" className="brand">
              <svg viewBox="-12 -12 24 24" className="brand-mark" aria-hidden="true">
                <path d="M0,-12 C1.6,-2.6 2.6,-1.6 12,0 C2.6,1.6 1.6,2.6 0,12 C-1.6,2.6 -2.6,1.6 -12,0 C-2.6,-1.6 -1.6,-2.6 0,-12Z" />
              </svg>
              Nanha Sitara
            </Link>
            <nav className="site-nav" aria-label="Main">
              <Link href="/programmes">Programmes</Link>
              <Link href="/#roles" className="nav-secondary">
                Roles
              </Link>
              <Link href="/#ages" className="nav-secondary">
                Ages
              </Link>
              <Link href="/get-involved" className="nav-cta">
                Get involved
              </Link>
            </nav>
          </div>
        </header>
        <main id="main" className="container">
          {children}
        </main>
        <footer className="site-footer">
          <div className="footer-inner">
            <div>
              <p className="footer-brand">Nanha Sitara</p>
              <p className="footer-text">
                A shared guide for every adult who shapes a childhood, from before birth to 18.
              </p>
            </div>
            <nav aria-label="Programmes">
              <p className="footer-heading">Programmes</p>
              <ul>
                {programmes.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/programmes/${p.slug}`}>{p.title}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Roles">
              <p className="footer-heading">For</p>
              <ul>
                {audiences.map((a) => (
                  <li key={a.id}>
                    <Link href={`/for/${a.id}`}>{a.role}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Get involved">
              <p className="footer-heading">Get involved</p>
              <ul>
                <li>
                  <Link href={getInvolvedHref({ type: "volunteer" })}>Volunteer</Link>
                </li>
                <li>
                  <Link href={getInvolvedHref({ type: "donors" })}>Partner with us</Link>
                </li>
                <li>
                  <Link href={getInvolvedHref({ type: "contact" })}>Contact us</Link>
                </li>
              </ul>
            </nav>
          </div>
          <p className="footer-note">
            General guidance only. Consult a doctor or paediatrician for personal concerns. If a
            child is in danger, call 1098 or 112.
          </p>
        </footer>
      </body>
    </html>
  );
}
