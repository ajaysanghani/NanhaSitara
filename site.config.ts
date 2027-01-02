import "server-only";
import { defineSiteConfig } from "@sasarjan/web-core/config";
import { audiences } from "@/lib/audiences";
import { getInvolvedHref } from "@/lib/enquiry";
import { TRAILS_PATH } from "@/lib/naturetrails/config";
import { programmes } from "@/lib/programmes";

const programmeLinks = programmes.map((p) => ({ label: p.title, href: `/programmes/${p.slug}` }));
const natureTrails = { label: "Nature Trails", href: TRAILS_PATH };
const volunteer = { label: "Volunteer", href: getInvolvedHref({ type: "volunteer" }) };
const contact = { label: "Contact us", href: getInvolvedHref({ type: "contact" }) };

/** The programmes shown beside the footer's logo. */
const mainProgrammes = ["/programmes/mobile-mukt-childhood", "/programmes/conscious-parenting"];

/**
 * Shared SaSarjan ecosystem footer and /ecosystem page settings.
 *
 * Where to change Nanha Sitara's own footer content:
 * - links, tagline, WhatsApp invite line and launch year: here
 * - programme names: `lib/programmes.ts`; the "For" names: `lib/audiences.ts`
 * - child safety line: `components/SiteFooter.tsx`
 * The design, family logos, Bharat SaSarjan banner and WhatsApp link come from web-core.
 *
 * Server code only: `@sasarjan/web-core/config` bundles zod.
 * `cocreator` stays unset until a destination is decided, which keeps "Become a CoCreator" hidden.
 */
export const site = defineSiteConfig({
  siteId: "nanhasitara",
  footer: {
    // Beside the logo, six at most. The links below that are not shown there go under "More".
    mainLinks: [
      ...programmeLinks.filter((link) => mainProgrammes.includes(link.href)),
      natureTrails,
      volunteer,
      contact,
    ],
    siteLinks: [
      {
        heading: "Programmes",
        links: [...programmeLinks, natureTrails],
      },
      {
        heading: "For",
        links: audiences.map((a) => ({ label: a.role, href: `/for/${a.id}` })),
      },
      {
        heading: "Get involved",
        links: [
          volunteer,
          { label: "Partner with us", href: getInvolvedHref({ type: "donors" }) },
          contact,
        ],
      },
    ],
    // The site has no privacy or terms pages yet. Add them here when they exist.
    policyLinks: [],
    launchYear: 2026,
  },
  // The line under this site's logo in the footer. The other six taglines come from web-core.
  ecosystem: {
    overrides: { nanhasitara: { tagline: "child-friendly communities" } },
  },
  // This site is about children, so the footer's WhatsApp invite says who the community is for.
  labels: {
    communityText: "Parents, teachers and all adults welcome.",
  },
  introduction: {
    ctas: [
      { label: "Explore programmes", href: "/programmes", variant: "primary" },
      { label: "Get involved", href: "/get-involved", variant: "secondary" },
    ],
  },
});
