import type { NewsPost } from "./types";

const img = (id: string, _w = 1600) => {
  if (/lake|water|dam|wetland|fish/i.test(id)) return "/images/silte-lake.svg";
  if (/waterfall/i.test(id)) return "/images/abrano-waterfall.svg";
  if (/weav|cotton|textile|garment|attire|cloth/i.test(id)) return "/images/enset-hospitality.svg";
  if (/mosque|church|city|town|urban|office|museum|architecture/i.test(id)) return "/images/worabe-skyline.svg";
  return "/images/worabe-city.svg";
};

export const newsTwo: NewsPost[] = [
  {
    slug: "silte-museum-textile-collection",
    date: "2026-10-12",
    ethiopianDate: "ጥቅምት 2, 2019 ዓ.ም",
    category: "culture",
    title: "Silte Cultural Museum expands its textile and craft collection",
    excerpt: "New acquisitions highlight the weaving, pottery and basketry traditions of Silte communities.",
    body: [
      "The Silte Cultural Museum is expanding its collection of woven cotton, pottery and basketry from across the zone.",
      "The museum invites local artisans and families to share stories and objects that can help future generations understand Silte material culture.",
    ],
    image: img("photo-1528459801416-a9e53bbf4e17"),
    author: "Silte Zone Culture & Tourism Department",
  },
  {
    slug: "highland-eco-tourism-investment",
    date: "2026-09-25",
    ethiopianDate: "መስከረም 15, 2019 ዓ.ም",
    category: "tourism",
    title: "Highland eco-tourism opens new opportunities around Worabe",
    excerpt: "Guided walks, birding and community stays are being developed across the Silte highlands.",
    body: [
      "Communities around Hulbareg, Dalocha and Alicho Wuriro are exploring guided walking routes, birding experiences and small-scale guesthouses.",
      "Responsible tourism can create local income while protecting farmland, wetlands and cultural sites. Visitors are encouraged to travel with licensed local guides.",
    ],
    image: img("photo-1464822759023-fed622ff2c3b"),
    author: "Visit Werabe Editorial",
  },
];
