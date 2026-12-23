import type { Destination } from "./types";

const img = (id: string, _w = 1600) => {
  if (/lake|water|dam|wetland|fish/i.test(id)) return "/images/silte-lake.svg";
  if (/waterfall/i.test(id)) return "/images/abrano-waterfall.svg";
  if (/weav|cotton|textile|garment|attire|cloth/i.test(id)) return "/images/enset-hospitality.svg";
  if (/mosque|church|city|town|urban|office|museum|architecture/i.test(id)) return "/images/worabe-skyline.svg";
  return "/images/worabe-city.svg";
};

export const destinationsTwo: Destination[] = [
  {
    slug: "hare-sheitan-lake",
    name: "Hare Sheitan Lake",
    nameAm: "ሐረ ሸይጣን ሐይቅ",
    category: "wetlands",
    tagline: "Still water, birdlife and highland sky",
    summary: "A quiet lake and wetland landscape used by local herders, farmers and birdlife.",
    description: [
      "Hare Sheitan is one of the wetland landscapes that give Silte Zone its quiet, open character.",
      "The shoreline is best visited with a local guide, respecting grazing land and village paths.",
    ],
    highlights: ["Birdwatching", "Lakeside walks", "Photography at golden hour"],
    bestTime: "October to April",
    distance: "Short drive from Worabe",
    image: img("photo-1439066615861-d1af74d74000"),
    gallery: [img("photo-1500530855697-b586d89ba3ee", 900)],
    mapQuery: "Hare Sheitan Lake, Silte, Ethiopia",
  },
  {
    slug: "silte-abaya-lake",
    name: "Silte Abaya (Tufa) Lake",
    nameAm: "የሲልቴ አባያ (ቱፋ) ሐይቅ",
    category: "wetlands",
    tagline: "A Rift-edge landscape of water and sky",
    summary: "A broad lake landscape on the zone's lowland edge, shaped by seasonal water and farming.",
    description: [
      "Silte Abaya belongs to the chain of Rift Valley waters that frame southern and central Ethiopia.",
      "The surrounding plains are a place of seasonal grazing, fishing and open views.",
    ],
    highlights: ["Lake views", "Seasonal wetlands", "Sunrise photography"],
    bestTime: "November to March",
    distance: "Lowland edge of Silte Zone",
    image: "/images/silte-lake.svg",
    gallery: [img("photo-1439066615861-d1af74d74000", 900)],
    mapQuery: "Silte Abaya Tufa Lake, Ethiopia",
  },
  {
    slug: "abrano-waterfall",
    name: "Abrano (Zefo) Waterfall",
    nameAm: "አብራኖ (ዜፎ) ፏፏቴ",
    category: "highlands",
    tagline: "A highland cascade in green country",
    summary: "A seasonal highland waterfall surrounded by farmland, paths and cool air.",
    description: [
      "Abrano Waterfall is a local nature stop in the green highlands around Worabe.",
      "Water flow changes with the season, so ask locally before travelling and take a guide for the final paths.",
    ],
    highlights: ["Waterfall viewpoint", "Highland walks", "Local farm scenery"],
    bestTime: "June to October",
    distance: "Rural Silte Zone",
    image: img("photo-1432405972618-c60b0225b8f9"),
    gallery: [img("photo-1464822759023-fed622ff2c3b", 900)],
    mapQuery: "Abrano Zefo Waterfall, Silte, Ethiopia",
  },
];
