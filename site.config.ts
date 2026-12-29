import "server-only";
import { defineSiteConfig } from "@sasarjan/web-core/config";
import { audiences } from "@/lib/audiences";
import { getInvolvedHref } from "@/lib/enquiry";
import { NATURE_TRAILS_PATH } from "@/lib/naturetrails";
import { programmes } from "@/lib/programmes";

/**
 * Shared SaSarjan ecosystem footer and /ecosystem page settings.
 * Server code only: `@sasarjan/web-core/config` bundles zod.
 * `cocreator` stays unset until a destination is decided, which keeps "Become a CoCreator" hidden.
 */
export const site = defineSiteConfig({
  siteId: "nanhasitara",
  footer: {
    siteLinks: [
      {
        heading: "Programmes",
        links: [
          ...programmes.map((p) => ({ label: p.title, href: `/programmes/${p.slug}` })),
          { label: "Nature Trails", href: NATURE_TRAILS_PATH },
        ],
      },
      {
        heading: "For",
        links: audiences.map((a) => ({ label: a.role, href: `/for/${a.id}` })),
      },
      {
        heading: "Get involved",
        links: [
          { label: "Volunteer", href: getInvolvedHref({ type: "volunteer" }) },
          { label: "Partner with us", href: getInvolvedHref({ type: "donors" }) },
          { label: "Contact us", href: getInvolvedHref({ type: "contact" }) },
        ],
      },
    ],
    // The site has no privacy or terms pages yet. Add them here when they exist.
    policyLinks: [],
    launchYear: 2026,
  },
  introduction: {
    ctas: [
      { label: "Explore programmes", href: "/programmes", variant: "primary" },
      { label: "Get involved", href: "/get-involved", variant: "secondary" },
    ],
  },
});
