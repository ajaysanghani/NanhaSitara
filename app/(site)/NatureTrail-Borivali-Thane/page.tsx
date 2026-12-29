import { StickyBook } from "@/components/naturetrails/Actions";
import { Analytics } from "@/components/naturetrails/Analytics";
import { JsonLd } from "@/components/naturetrails/JsonLd";
import { Audiences, Benefits, Book, Closing, Faqs, Gallery, Hero, Learning, Locations, Walk, WhyNature } from "@/components/naturetrails/Sections";
import s from "@/components/naturetrails/naturetrails.module.css";
import { activePickups, trail, TRAILS_PATH } from "@/lib/naturetrails/config";
import { trailsMetadata } from "@/lib/naturetrails/metadata";

const title = "Nature Trails at Sanjay Gandhi National Park, Mumbai";
export const metadata = trailsMetadata({ title, description: trail.description, path: TRAILS_PATH });

// Rebuilt daily so that open walks drop off the page once their date has passed.
export const revalidate = 86400;

export default function NatureTrailsPage() {
  return (
    <div className={s.page}>
      <Analytics />
      <JsonLd path={TRAILS_PATH} name="NanhaSitara Nature Trails" description={trail.description} areas={activePickups.map((p) => p.name)} withFaqs />
      <Hero
        photo="canopy-road"
        title="Step into nature. Discover a world beyond screens."
        lead="Guided nature trails at Sanjay Gandhi National Park, for children, students, families and friends."
        tags={[`Pickup from ${activePickups.map((p) => p.name).join(" or ")}`, "Guided walks", "Schools, colleges, families, communities"]}
      />
      <WhyNature />
      <Walk />
      <Audiences />
      <Benefits />
      <Learning />
      <Gallery />
      <Locations />
      <Book path={TRAILS_PATH} />
      <Faqs />
      <Closing path={TRAILS_PATH} title="NanhaSitara Nature Trails: step into nature" />
      <StickyBook />
    </div>
  );
}
