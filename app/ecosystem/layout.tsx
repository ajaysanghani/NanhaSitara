import { SiteFooter } from "@/components/SiteFooter";

/** /ecosystem already shows the tagline and introduction, so its footer is condensed. */
export default function EcosystemLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main id="main">{children}</main>
      <SiteFooter condensed />
    </>
  );
}
