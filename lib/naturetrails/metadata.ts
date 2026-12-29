import type { Metadata } from "next";

export function trailsMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const image = { url: "/images/nature-trails/share.jpg", width: 1200, height: 630, alt: "Sunlight falling through trees in Sanjay Gandhi National Park" };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "Nanha Sitara", type: "website", locale: "en_IN", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
