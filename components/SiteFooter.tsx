import { SharedFooter } from "@sasarjan/web-core";
import Link from "next/link";
import { site } from "@/site.config";

/**
 * The shared SaSarjan footer with Nanha Sitara's logo, links and safety notice.
 * `condensed` is for /ecosystem: it leaves out the link to that same page.
 */
export function SiteFooter({ condensed = false }: { condensed?: boolean }) {
  return (
    <SharedFooter
      site={site}
      variant="lean"
      linkComponent={Link}
      condensed={condensed}
      notice={
        <>
          General guidance only. Consult a doctor or paediatrician for personal concerns. If a child
          is in danger, call <a href="tel:1098">1098</a> or <a href="tel:112">112</a>.
        </>
      }
    />
  );
}
