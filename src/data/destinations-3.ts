import type { Destination } from "./types";

const img = (id: string, _w = 1600) => {
  if (/lake|water|dam|wetland|fish/i.test(id)) return "/images/silte-lake.svg";
  if (/waterfall/i.test(id)) return "/images/abrano-waterfall.svg";
  if (/weav|cotton|textile|garment|attire|cloth/i.test(id)) return "/images/enset-hospitality.svg";
  if (/mosque|church|city|town|urban|office|museum|architecture/i.test(id)) return "/images/worabe-skyline.svg";
  return "/images/worabe-city.svg";
};

export const destinationsThree: Destination[] = [
  {
    slug: "kalid-dijo-dam",
    name: "Kalid Dijo Dam",
    nameAm: "ካሊድ ዲጆ ግድብ",
    category: "wetlands",
    tagline: "Water, agriculture and community life",
    summary: "A working dam landscape supporting irrigation and local livelihoods.",
    description: [
      "Kalid Dijo Dam is part of the zone's agricultural and water infrastructure.",
      "Visit responsibly: it is a working landscape, not a resort, and access should be arranged locally.",
    ],
    highlights: ["Dam viewpoint", "Irrigated farmland", "Community landscapes"],
    bestTime: "October to April",
    distance: "Rural Silte Zone",
    image: img("photo-1500530855697-b586d89ba3ee"),
    gallery: ["/images/silte-lake.svg"],
    mapQuery: "Kalid Dijo Dam, Silte, Ethiopia",
  },
  {
    slug: "haji-allye-mosque",
    name: "Haji Allye Mosque",
    nameAm: "ሀጂ አሊ መስጊድ",
    category: "heritage",
    tagline: "A landmark of Silte faith and community",
    summary: "A historic mosque at the heart of Worabe's Muslim religious life.",
    description: [
      "Haji Allye Mosque is one of the religious landmarks that shape Worabe's identity and community heritage.",
      "Visitors SHOULD dress modestly, remove shoes where requested, avoid prayer times unless invited, and ask permission before photographing people or worship spaces.",
    ],
    highlights: ["Historic mosque", "Community gatherings", "Worabe old town"],
    bestTime: "Year-round",
    distance: "Worabe town",
    image: "/images/worabe-skyline.svg",
    gallery: ["/images/worabe-city.svg"],
    mapQuery: "Haji Allye Mosque, Worabe, Ethiopia",
  },
  {
    slug: "werabe-st-rufael-church",
    name: "Werabe St. Rufael Church",
    nameAm: "ወራቤ ቅዱስ ሩፋኤል ቤተ ክርስቲያን",
    category: "heritage",
    tagline: "A quiet place of worship and gathering",
    summary: "An Orthodox church serving Worabe's Christian community.",
    description: [
      "St. Rufael Church is a place of worship and an important part of the town's multi-faith fabric.",
      "Visit quietly, respect services, and ask permission before entering or photographing.",
    ],
    highlights: ["Church architecture", "Faith and community", "Quiet reflection"],
    bestTime: "Year-round",
    distance: "Worabe town",
    image: img("photo-1548625149-fc4a29cf7092"),
    gallery: [img("photo-1507692049790-de58290a4334", 900)],
    mapQuery: "Worabe, Ethiopia church",
  },
  {
    slug: "osman-ibn-affan-masjid",
    name: "Osman Ibn Affan Masjid",
    nameAm: "የኡስማን ኢብን አፍፋን መስጊድ",
    category: "heritage",
    tagline: "A place of worship in Worabe",
    summary: "A local mosque landmark in Worabe; visit respectfully and confirm access locally.",
    description: ["This mosque is part of Worabe's living faith landscape.", "Visitors SHOULD dress modestly, avoid prayer times unless invited, and ask before photographing."],
    highlights: ["Faith landmark", "Community life", "Respectful visit"],
    bestTime: "Year-round",
    distance: "Worabe town",
    image: "/images/worabe-skyline.svg",
    gallery: ["/images/worabe-city.svg"],
    mapQuery: "Osman Ibn Affan Masjid, Worabe, Ethiopia",
  },
  {
    slug: "omer-ibn-ketab-masjid",
    name: "Omer Ibn Ketab Masjid",
    nameAm: "የኡመር ኢብን ከታብ መስጊድ",
    category: "heritage",
    tagline: "A landmark of faith and community",
    summary: "A local mosque landmark reflecting Worabe's religious and civic life.",
    description: ["This mosque is part of the town's community and spiritual heritage.", "Ask locally about visiting hours and photography etiquette."],
    highlights: ["Faith landmark", "Community heritage", "Local guidance"],
    bestTime: "Year-round",
    distance: "Worabe town",
    image: "/images/worabe-skyline.svg",
    gallery: ["/images/worabe-city.svg"],
    mapQuery: "Omer Ibn Ketab Masjid, Worabe, Ethiopia",
  },
];
