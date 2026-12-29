import type { StaticImageData } from "next/image";
import canopyRoad from "@/public/images/nature-trails/canopy-road.jpg";
import denseForest from "@/public/images/nature-trails/dense-forest.jpg";
import dwarfKingfisher from "@/public/images/nature-trails/dwarf-kingfisher.jpg";
import forestAndCity from "@/public/images/nature-trails/forest-and-city.jpg";
import hillsAndLake from "@/public/images/nature-trails/hills-and-lake.jpg";
import naglaBlock from "@/public/images/nature-trails/nagla-block.jpg";
import shadedTrail from "@/public/images/nature-trails/shaded-trail.jpg";
import spotSwordtail from "@/public/images/nature-trails/spot-swordtail.jpg";
import walkersYeoor from "@/public/images/nature-trails/walkers-yeoor.jpg";
import windingPath from "@/public/images/nature-trails/winding-path.jpg";
import yeoorPath from "@/public/images/nature-trails/yeoor-path.jpg";

/** Real photographs taken in the park, from Wikimedia Commons. The licences require the credits shown on the page. */
export type Photo = {
  id: string;
  src: StaticImageData;
  alt: string;
  caption: string;
  author: string;
  licence: "CC BY-SA 4.0" | "CC BY-SA 2.0";
  source: string;
};

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const licenceUrl: Record<Photo["licence"], string> = {
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
};

const list: Photo[] = [
  {
    id: "canopy-road",
    src: canopyRoad,
    alt: "Sunlight falling through trees that arch over a forest road",
    caption: "A road under the canopy",
    author: "Pratham.bhoot",
    licence: "CC BY-SA 4.0",
    source: commons("The_Jungle_Tunnel.jpg"),
  },
  {
    id: "dense-forest",
    src: denseForest,
    alt: "Dense green forest with sunlight streaking through the trees",
    caption: "Sunlight in dense forest",
    author: "Pratham.bhoot",
    licence: "CC BY-SA 4.0",
    source: commons("The_dense_Borivali_National_Park_Jungle_View_1.jpg"),
  },
  {
    id: "dwarf-kingfisher",
    src: dwarfKingfisher,
    alt: "A small kingfisher with an orange bill and violet and yellow feathers on a mossy branch",
    caption: "Oriental dwarf kingfisher, a monsoon visitor",
    author: "Prateik Kulkarni",
    licence: "CC BY-SA 4.0",
    source: commons("Oriental_Dwarf_Kingfisher1.jpg"),
  },
  {
    id: "spot-swordtail",
    src: spotSwordtail,
    alt: "Two striped butterflies with long tails on a flowering stem",
    caption: "Spot swordtail butterflies",
    author: "Ninad Bhosale",
    licence: "CC BY-SA 2.0",
    source: commons("Indian_Spot_Swordtail_(Graphium_nomius)_mating_pair.jpg"),
  },
  {
    id: "walkers-yeoor",
    src: walkersYeoor,
    alt: "Three walkers with backpacks looking at a thick looping vine in the forest",
    caption: "Walkers beside a giant vine, Yeoor Hills",
    author: "Dinesh Valke",
    licence: "CC BY-SA 2.0",
    source: commons("Walkers_in_Yeoor_Hills,_Maharashtra,_India.jpg"),
  },
  {
    id: "hills-and-lake",
    src: hillsAndLake,
    alt: "A lake between forested hills under monsoon clouds",
    caption: "Lake and hills in the monsoon",
    author: "Aalokmjoshi",
    licence: "CC BY-SA 4.0",
    source: commons("Panorama_SGNP.jpg"),
  },
  {
    id: "shaded-trail",
    src: shadedTrail,
    alt: "An earthen trail under leaning trees, with roots along its edge",
    caption: "A shaded trail",
    author: "Aalokmjoshi",
    licence: "CC BY-SA 4.0",
    source: commons("Trail_national_park.jpg"),
  },
  {
    id: "forest-and-city",
    src: forestAndCity,
    alt: "Forest stretching to the horizon, with city towers behind it",
    caption: "Forest in front, city behind, from Kanheri Caves",
    author: "Arijit Patra",
    licence: "CC BY-SA 4.0",
    source: commons("Sanjay_Gandhi_National_Park_as_viewed_from_Kanheri_Caves.jpg"),
  },
  {
    id: "yeoor-path",
    src: yeoorPath,
    alt: "A narrow leaf-covered footpath through green undergrowth",
    caption: "A footpath in the Yeoor Hills",
    author: "Dinesh Valke",
    licence: "CC BY-SA 2.0",
    source: commons("At_Yeoor_Hills_(51642658495).jpg"),
  },
  {
    id: "winding-path",
    src: windingPath,
    alt: "A road curving through bright green trees",
    caption: "Green after the rain",
    author: "Aalokmjoshi",
    licence: "CC BY-SA 4.0",
    source: commons("Green_pathway.jpg"),
  },
  {
    id: "nagla-block",
    src: naglaBlock,
    alt: "A stony, leaf-strewn path curving past bamboo",
    caption: "A stony path in the Nagla block",
    author: "Dinesh Valke",
    licence: "CC BY-SA 2.0",
    source: commons("Nagla_block_of_SGNP_(49263676736).jpg"),
  },
];

export const photos = Object.fromEntries(list.map((p) => [p.id, p])) as Record<string, Photo>;
export const allPhotos = list;
