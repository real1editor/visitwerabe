import type { Destination } from "./types";

const img = (id: string, _w = 1600) => {
  if (/lake|water|dam|wetland|fish/i.test(id)) return "/images/silte-lake.svg";
  if (/waterfall/i.test(id)) return "/images/abrano-waterfall.svg";
  if (/weav|cotton|textile|garment|attire|cloth/i.test(id)) return "/images/enset-hospitality.svg";
  if (/mosque|church|city|town|urban|office|museum|architecture/i.test(id)) return "/images/worabe-skyline.svg";
  return "/images/worabe-city.svg";
};

export const destinationsFour: Destination[] = [
  {
    slug: "hulbareg-highlands",
    name: "Hulbareg (Ulbareg/Melga) Highlands",
    nameAm: "የሁልባሬግ ደጋማ አካባቢ",
    category: "highlands",
    tagline: "Ridges, crater landscapes and open sky",
    summary: "Cool highland country with long views, farmland and walking routes.",
    description: [
      "Hulbareg, also known locally through Ulbareg and Melga names, is highland Silte: ridges, cultivated slopes and wide horizons.",
      "Local guides can arrange walks that respect farmland and village life; lineage and place names SHOULD be confirmed with residents.",
    ],
    highlights: ["Panoramic ridges", "Highland walks", "Farm landscapes"],
    bestTime: "October to March",
    distance: "North of Worabe",
    elevation: "2,300-2,800 m",
    image: img("photo-1464822759023-fed622ff2c3b"),
    gallery: [img("photo-1500530855697-b586d89ba3ee", 900)],
    mapQuery: "Hulbareg, Silte, Ethiopia",
    featured: true,
  },
  {
    slug: "dalocha-sankura-plains",
    name: "Dalocha & Sankura Plains",
    nameAm: "የዳሎቻና ሳንኩራ ሜዳዎች",
    category: "wetlands",
    tagline: "Open plains, seasonal water and birdlife",
    summary: "Rift-adjacent plains and wetlands shaped by seasonal water and farming.",
    description: [
      "Dalocha and Sankura open into broad plains and seasonal wetlands.",
      "The area is best explored slowly, with attention to birds, grazing routes and farming calendars.",
    ],
    highlights: ["Seasonal wetlands", "Birding", "Rural markets"],
    bestTime: "November to April",
    distance: "Eastern Silte Zone",
    image: img("photo-1500382017468-9049fed747ef"),
    gallery: ["/images/silte-lake.svg"],
    mapQuery: "Dalocha, Silte, Ethiopia",
  },
  {
    slug: "alicho-wuriro-ridges",
    name: "Alicho Wuriro Ridges",
    nameAm: "የአሊቾ ውሪሮ ተራሮች",
    category: "highlands",
    tagline: "Afro-alpine air and long-distance views",
    summary: "Cool ridges for trekking, photography and quiet highland scenery.",
    description: [
      "Alicho Wuriro is among the highland areas that give Silte its cool, green character.",
      "Plan walks with a local guide and carry water, sun protection and rain layers.",
    ],
    highlights: ["Trekking", "Panoramic viewpoints", "Afro-alpine scenery"],
    bestTime: "October to March",
    distance: "Highland Silte Zone",
    elevation: "Up to ~3,000 m",
    image: img("photo-1500382017468-9049fed747ef"),
    gallery: [img("photo-1464822759023-fed622ff2c3b", 900)],
    mapQuery: "Alicho Wuriro, Ethiopia",
  },
  {
    slug: "asano-stele",
    name: "Asano Stele",
    nameAm: "የአሳኖ ሐውልት",
    category: "heritage",
    tagline: "A standing stone in community memory",
    summary: "A highland heritage landmark associated with local Silte memory and settlement history.",
    description: [
      "Asano Stele is part of the heritage landscape that communities in the Silte highlands associate with older settlement and memory.",
      "Details vary between local accounts; visitors SHOULD ask residents or the Silte Cultural Museum for the history shared at the site, and ask before photographing.",
    ],
    highlights: ["Heritage landmark", "Community memory", "Guided local visit"],
    bestTime: "October to March",
    distance: "Rural Silte Zone",
    image: img("photo-1511818966892-d7d671e672a2"),
    gallery: [img("photo-1500382017468-9049fed747ef", 900)],
    mapQuery: "Asano Stele, Silte, Ethiopia",
  },
  {
    slug: "guracho-suspension-bridge",
    name: "Guracho Suspension Bridge",
    nameAm: "የጉራቾ እገዳ ድልድይ",
    category: "highlands",
    tagline: "A bridge across the highland landscape",
    summary: "A local crossing and viewpoint in the Silte highlands; confirm access with residents.",
    description: ["Guracho Suspension Bridge is part of the local transport landscape connecting highland communities.", "Visit with local guidance and avoid risky approach paths."],
    highlights: ["Bridge viewpoint", "Highland scenery", "Local guidance"],
    bestTime: "October to March",
    distance: "Rural Silte Zone",
    image: img("photo-1473448912268-2022ce9509d8"),
    gallery: [img("photo-1464822759023-fed622ff2c3b", 900)],
    mapQuery: "Guracho Suspension Bridge, Silte, Ethiopia",
  },
  {
    slug: "werabe-comprehensive-specialized-hospital",
    name: "Werabe Comprehensive Specialized Hospital",
    nameAm: "የወራቤ አጠቃላይ ልዩ ሆስፒታል",
    category: "urban",
    tagline: "Essential civic infrastructure",
    summary: "A key health facility serving Worabe and surrounding communities.",
    description: ["This hospital is essential civic infrastructure for Worabe and Silte Zone.", "Listed for orientation only; emergency numbers should always be confirmed locally."],
    highlights: ["Healthcare", "Civic landmark", "Local verification"],
    bestTime: "Year-round",
    distance: "Worabe town",
    image: "/images/worabe-city.svg",
    gallery: ["/images/worabe-skyline.svg"],
    mapQuery: "Werabe Comprehensive Specialized Hospital, Ethiopia",
  },
];

