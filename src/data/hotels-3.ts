import type { Hotel } from "./types";

const img = (id: string, _w = 1600) => {
  if (/lake|water|dam|wetland|fish/i.test(id)) return "/images/silte-lake.svg";
  if (/waterfall/i.test(id)) return "/images/abrano-waterfall.svg";
  if (/weav|cotton|textile|garment|attire|cloth/i.test(id)) return "/images/enset-hospitality.svg";
  if (/mosque|church|city|town|urban|office|museum|architecture/i.test(id)) return "/images/worabe-skyline.svg";
  return "/images/worabe-city.svg";
};

export const hotelsThree: Hotel[] = [
  {
    slug: "sankura-eco-camp",
    name: "Sankura Eco Camp",
    tier: "Guesthouse",
    location: "Sankura plains",
    summary: "Low-impact camp-style accommodation for nature-focused stays.",
    amenities: ["Guided walks", "Local meals", "Campfire", "Birding"],
    priceRange: "ETB 900 – 1,800",
    phone: "Confirm with camp management",
    image: img("photo-1504280390367-361c6d9f38f4"),
  },
  {
    slug: "kalid-dijo-guest-house",
    name: "Kalid Dijo Guest House",
    tier: "Guesthouse",
    location: "Kalid Dijo area",
    summary: "A simple rural guesthouse near the dam and farmland.",
    amenities: ["Local meals", "Parking", "Guide service"],
    priceRange: "ETB 600 – 1,200",
    phone: "Confirm with guest house",
    image: img("photo-1542314831-068cd1dbfeeb"),
  },
];
