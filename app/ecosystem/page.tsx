import { IntroductionPage, introductionMetadata } from "@sasarjan/web-core";
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/site.config";

export const metadata: Metadata = {
  ...introductionMetadata, // the root layout's template appends "| Nanha Sitara" to the title
  alternates: { canonical: "/ecosystem" },
};

export default function EcosystemPage() {
  return <IntroductionPage site={site} linkComponent={Link} />;
}
