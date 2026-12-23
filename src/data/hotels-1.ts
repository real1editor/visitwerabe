import type { Hotel } from "./types";

const img = (id: string, _w = 1600) => {
  if (/lake|water|dam|wetland|fish/i.test(id)) return "/images/silte-lake.svg";
  if (/waterfall/i.test(id)) return "/images/abrano-waterfall.svg";
  if (/weav|cotton|textile|garment|attire|cloth/i.test(id)) return "/images/enset-hospitality.svg";
  if (/mosque|church|city|town|urban|office|museum|architecture/i.test(id)) return "/images/worabe-skyline.svg";
  return "/images/worabe-city.svg";
};

export const hotelsOne: Hotel[] = [
  {
    slug: "worabe-grand-hotel",
    name: "Worabe Grand Hotel",
    tier: "Premium",
    location: "Worabe town center",
    summary: "A central base for business travellers and visitors exploring Silte Zone.",
    amenities: ["Wi-Fi", "Traditional restaurant", "Conference hall", "Parking", "Hot water"],
    priceRange: "ETB 2,500 – 4,500",
    phone: "Confirm with hotel reception",
    image: img("photo-1566073771259-6a8506099945"),
  },
  {
    slug: "silte-heritage-lodge",
    name: "Silte Heritage Lodge",
    tier: "Comfort",
    location: "Worabe outskirts",
    summary: "Quiet lodge-style stay with local design touches and garden seating.",
    amenities: ["Wi-Fi", "Garden", "Breakfast", "Bus transfer", "Family rooms"],
    priceRange: "ETB 1,800 – 3,200",
    phone: "Confirm with lodge reception",
    image: img("photo-1582719508461-905c673771fd"),
  },
  {
    slug: "wabe-hotel",
    name: "Wabe Hotel",
    tier: "Comfort",
    location: "Worabe",
    summary: "Practical town hotel close to markets, cafés and transport links.",
    amenities: ["Wi-Fi", "Restaurant", "Parking", "24-hour reception"],
    priceRange: "ETB 1,200 – 2,200",
    phone: "Confirm with hotel reception",
    image: img("photo-1551882547-ff40c63fe5fa"),
  },
  {
    slug: "haji-allye-hotel",
    name: "Haji Allye Hotel",
    tier: "Comfort",
    location: "Old town, Worabe",
    summary: "A convenient stay near the historic mosque and central Worabe.",
    amenities: ["Wi-Fi", "Traditional restaurant", "Laundry", "Parking"],
    priceRange: "ETB 1,000 – 2,000",
    phone: "Confirm with hotel reception",
    image: img("photo-1564501049412-61c2a3083791"),
  },
];
