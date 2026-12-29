import { trail } from "@/lib/naturetrails/config";
import { faqs } from "@/lib/naturetrails/content";
import { SITE } from "./Sections";

/** Structured data for search engines. States only what the page states. */
export function JsonLd({ path, name, description, areas, withFaqs }: { path: string; name: string; description: string; areas: string[]; withFaqs?: boolean }) {
  const url = `${SITE}${path}`;
  const graph: object[] = [
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name,
      description,
      url,
      serviceType: "Guided nature walk",
      provider: { "@type": "Organization", name: "Nanha Sitara", url: SITE },
      areaServed: areas.map((a) => ({ "@type": "Place", name: a })),
      image: `${SITE}/images/nature-trails/share.jpg`,
    },
    {
      "@type": "Park",
      name: trail.destination,
      address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressRegion: "Maharashtra", addressCountry: "IN" },
    },
  ];
  if (withFaqs) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
