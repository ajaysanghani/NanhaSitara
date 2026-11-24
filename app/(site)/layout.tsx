import { SiteFooter } from "@/components/SiteFooter";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main id="main" className="container">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
