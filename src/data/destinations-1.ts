import type { Destination } from "./types";

const img = (id: string, _w = 1600) => {
  if (/lake|water|dam|wetland|fish/i.test(id)) return "/images/silte-lake.svg";
  if (/waterfall/i.test(id)) return "/images/abrano-waterfall.svg";
  if (/weav|cotton|textile|garment|attire|cloth/i.test(id)) return "/images/enset-hospitality.svg";
  if (/mosque|church|city|town|urban|office|museum|architecture/i.test(id)) return "/images/worabe-skyline.svg";
  return "/images/worabe-city.svg";
};

export const destinationsOne: Destination[] = [
  {
    slug: "worabe-city-center",
    name: "Worabe City Center",
    nameAm: "ወራቤ ከተማ ማዕከል",
    category: "urban",
    tagline: "The highland capital of Silte Zone",
    summary: "A lively administrative and trading town where Silte hospitality meets modern civic life.",
    description: [
      "Worabe is the administrative capital of Silte Zone in Central Ethiopia Regional State.",
      "Its streets bring together government offices, cafés, markets and religious landmarks, and it is a practical base for exploring the surrounding highlands and lakes.",
    ],
    highlights: ["Central market", "Civic heart and cafés", "Gateway to the highlands"],
    bestTime: "October to March",
    distance: "~172 km south of Addis Ababa",
    elevation: "~2,100 m",
    image: "/images/worabe-city.svg",
    gallery: [img("photo-1489493585363-d69421e0edd3", 900), img("photo-1447933601403-0c6688de566e", 900)],
    mapQuery: "Worabe, Silte Zone, Ethiopia",
    featured: true,
  },
  {
    slug: "silte-cultural-museum",
    name: "Silte Cultural Museum",
    nameAm: "የሲልቴ ባህል ሙዚየም",
    category: "heritage",
    tagline: "Memory, craft and identity under one roof",
    summary: "A community collection of textiles, pottery, manuscripts and everyday objects telling the Silte story.",
    description: [
      "The museum preserves the material culture of the Silte people: woven cotton, pottery, basketry, household tools and religious manuscripts.",
      "It is the natural starting point for understanding the heritage sites and living traditions across the zone.",
    ],
    highlights: ["Woven textiles", "Pottery and basketry", "Religious manuscripts"],
    bestTime: "Year-round",
    distance: "In Worabe town",
    image: img("photo-1518998053901-5348d3961a04"),
    gallery: [img("photo-1528459801416-a9e53bbf4e17", 900)],
    mapQuery: "Worabe, Ethiopia",
    featured: true,
  },
];
