import type { CultureTopic } from "./types";

const img = (id: string, _w = 1600) => {
  if (/lake|water|dam|wetland|fish/i.test(id)) return "/images/silte-lake.svg";
  if (/waterfall/i.test(id)) return "/images/abrano-waterfall.svg";
  if (/weav|cotton|textile|garment|attire|cloth/i.test(id)) return "/images/enset-hospitality.svg";
  if (/mosque|church|city|town|urban|office|museum|architecture/i.test(id)) return "/images/worabe-skyline.svg";
  return "/images/worabe-city.svg";
};

export const cultureTopics: CultureTopic[] = [
  {
    id: "language",
    title: "Silte language & identity",
    intro: "Silt'e (ስልጥኛ) is a Semitic language spoken across Silte Zone.",
    body: [
      "Language carries proverbs, songs, family histories and the everyday rhythm of Silte life.",
      "Worabe is a multilingual town where Silt'e, Amharic, Oromo and Arabic are all heard in markets and mosques.",
    ],
    image: img("photo-1456513080510-7bf3a84b82f8"),
  },
  {
    id: "lineages",
    title: "Silt'e lineages & communities",
    intro: "Azernet, Berbere, Alichcho, Wuriro, Melga/Ulbareg and Silt'i/Summusilt'i shape the social fabric.",
    body: [
      "Lineage names are living maps of family, settlement and shared memory across the Silte highlands.",
      "Local histories differ by community; visitors SHOULD ask elders and cultural centres for the accounts appropriate to the place they are visiting.",
    ],
    image: "/images/worabe-skyline.svg",
  },
  {
    id: "architecture",
    title: "Traditional architecture",
    intro: "Highland homes, stone walls and communal spaces shape the Silte landscape.",
    body: [
      "Traditional houses use local stone, timber and thatch, adapted to cool highland weather.",
      "Village layouts often centre on shared courtyards, livestock enclosures and spaces for coffee and conversation.",
    ],
    image: img("photo-1511818966892-d7d671e672a2"),
  },
  {
    id: "textiles",
    title: "Weaving & attire",
    intro: "Hand-woven cotton, embroidered shawls and ceremonial dress are living Silte craft.",
    body: [
      "Hand-woven cotton, embroidered borders, Kuta shawls and carefully finished seams carry family and community patterns into everyday and ceremonial dress.",
      "Weavers produce cloth for everyday wear, weddings, religious festivals and market trade; the Silte Style AI studio offers a playful, demo-only preview using a visitor's photo.",
    ],
    image: img("photo-1528459801416-a9e53bbf4e17"),
  },
  {
    id: "music",
    title: "Music, dance & celebration",
    intro: "Weddings, Eid gatherings and harvest celebrations bring music into public life.",
    body: [
      "Call-and-response singing, drums and communal dance mark major family and religious occasions.",
      "Visitors are often welcomed into celebrations; always ask before filming or photographing.",
    ],
    image: img("photo-1523580494863-6f3031224c94"),
  },
  {
    id: "food",
    title: "Highland cuisine",
    intro: "Enset, honey, coffee and shared platters define the Silte table.",
    body: [
      "Enset is a highland staple: fermented qocho and bulla are prepared with care and served with honey, dairy and roasted coffee.",
      "Meals are often shared from a common platter, and guests are served first; visitors SHOULD accept with both hands and thank their hosts warmly.",
    ],
    image: img("photo-1447933601403-0c6688de566e"),
  },
];

export const heritageTimeline = [
  { era: "Early trade routes", text: "Silte highlands sat along routes linking the central plateau with southern markets." },
  { era: "Islamic scholarship", text: "Mosques and learning centres shaped Worabe's religious and civic life." },
  { era: "Silte Zone", text: "Silte became a distinct zone within Ethiopia's federal structure." },
  { era: "Central Ethiopia", text: "Silte Zone is now part of Central Ethiopia Regional State." },
];

export const historicalLeaders = [
  { name: "Silte community elders", text: "Customary leaders and elders continue to guide land, family and conflict matters." },
  { name: "Religious scholars", text: "Mosque and church leaders have long shaped education, charity and community cohesion." },
  { name: "Artisans & weavers", text: "Craft families pass weaving, pottery and building knowledge from generation to generation." },
  { name: "Community memory keepers", text: "Elders, families and local cultural centres preserve lineage histories and milestone stories; confirm details locally before publication." },
];

