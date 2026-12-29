import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StickyBook } from "@/components/naturetrails/Actions";
import { Analytics } from "@/components/naturetrails/Analytics";
import { JsonLd } from "@/components/naturetrails/JsonLd";
import { Book, Closing, Faqs, Hero, Locations, TripDetails, Walk } from "@/components/naturetrails/Sections";
import s from "@/components/naturetrails/naturetrails.module.css";
import { activePickups, getPickup, pickupPath } from "@/lib/naturetrails/config";
import { pickupCopy } from "@/lib/naturetrails/content";
import { trailsMetadata } from "@/lib/naturetrails/metadata";

type Props = { params: Promise<{ pickup: string }> };

export const dynamicParams = false;
export const revalidate = 86400;
export const generateStaticParams = () => activePickups.map((p) => ({ pickup: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pickup = getPickup((await params).pickup);
  if (!pickup) return {};
  const { title, description } = pickupCopy[pickup.id];
  return trailsMetadata({ title, description, path: pickupPath(pickup.slug) });
}

export default async function PickupPage({ params }: Props) {
  const pickup = getPickup((await params).pickup);
  if (!pickup) notFound();
  const copy = pickupCopy[pickup.id];
  const path = pickupPath(pickup.slug);
  return (
    <div className={s.page}>
      <Analytics location={pickup.id} />
      <JsonLd path={path} name={`NanhaSitara Nature Trail from ${pickup.name}`} description={copy.description} areas={[pickup.name]} />
      <Hero
        photo={copy.photo}
        title={copy.headline}
        lead={copy.lead}
        tags={[`${pickup.name} pickup`, "Guided walks", "Groups and individuals"]}
      />
      <TripDetails pickup={pickup} />
      <Walk pickup={pickup} />
      <Book pickup={pickup} path={path} />
      <Faqs only={["practical"]} />
      <Locations except={pickup.id} />
      <Closing path={path} title={`NanhaSitara Nature Trail from ${pickup.name}`} />
      <StickyBook />
    </div>
  );
}
