import type { NewsPost } from "./types";

const img = (id: string, _w = 1600) => {
  if (/lake|water|dam|wetland|fish/i.test(id)) return "/images/silte-lake.svg";
  if (/waterfall/i.test(id)) return "/images/abrano-waterfall.svg";
  if (/weav|cotton|textile|garment|attire|cloth/i.test(id)) return "/images/enset-hospitality.svg";
  if (/mosque|church|city|town|urban|office|museum|architecture/i.test(id)) return "/images/worabe-skyline.svg";
  return "/images/worabe-city.svg";
};

export const newsOne: NewsPost[] = [
  {
    slug: "visit-werabe-digital-portal-launch",
    date: "2026-11-28",
    ethiopianDate: "ህዳር 19, 2019 ዓ.ም",
    category: "announcement",
    title: "Visit Werabe digital portal opens a new window on Silte Zone",
    excerpt: "The new platform brings destinations, culture, hotels, news and travel planning into one bilingual experience.",
    body: [
      "Visit Werabe is a new digital gateway to Worabe and Silte Zone, designed to help visitors discover the landscapes, heritage and hospitality of Central Ethiopia Regional State.",
      "The portal combines a destination directory, cultural stories, hotel listings, a newsroom, an events calendar and practical travel guidance. It will continue to grow with verified local content and community contributions.",
    ],
    image: "/images/worabe-city.svg",
    author: "Silte Zone Culture & Tourism Department",
    featured: true,
  },
  {
    slug: "worabe-eid-gatherings-2026",
    date: "2026-11-16",
    ethiopianDate: "ህዳር 7, 2019 ዓ.ም",
    category: "culture",
    title: "Worabe prepares for Eid al-Fitr gatherings and community hospitality",
    excerpt: "Markets, mosques and family homes across Worabe are preparing for one of the town's largest annual celebrations.",
    body: [
      "Eid al-Fitr brings families together across Worabe and the wider Silte Zone. Markets fill with food, textiles and gifts, and communal prayers draw visitors from surrounding districts.",
      "Travellers should confirm exact dates locally each year, book accommodation early, and respect prayer times and private family celebrations.",
    ],
    image: img("photo-1564769625905-50e93615e769"),
    author: "Visit Werabe Editorial",
  },
  {
    slug: "addis-worabe-road-corridor",
    date: "2026-10-30",
    ethiopianDate: "ጥቅምት 20, 2019 ዓ.ም",
    category: "infrastructure",
    title: "Improved road access strengthens Worabe's gateway role",
    excerpt: "The Addis Ababa–Butajira–Worabe corridor continues to improve access for trade, pilgrims and tourists.",
    body: [
      "Worabe sits on an important north–south corridor linking Addis Ababa with Butajira, Hossana and the wider Central Ethiopia region.",
      "Travellers should check current road conditions before departure. The journey is commonly made by private car, minibus and intercity bus.",
    ],
    image: img("photo-1500382017468-9049fed747ef"),
    author: "Visit Werabe Editorial",
  },
];

