import { SharedFooter } from "@sasarjan/web-core";
import Link from "next/link";
import { site } from "@/site.config";

/**
 * The safety notice, then the shared SaSarjan footer with Nanha Sitara's own link groups.
 * `condensed` is for /ecosystem, which already shows the tagline and introduction.
 */
export function SiteFooter({ condensed = false }: { condensed?: boolean }) {
  return (
    <>
      <aside className="safety-note" aria-label="Health and safety">
        <p>
          General guidance only. Consult a doctor or paediatrician for personal concerns. If a child
          is in danger, call 1098 or 112.
        </p>
      </aside>
      <SharedFooter site={site} linkComponent={Link} condensed={condensed} />
    </>
  );
}
