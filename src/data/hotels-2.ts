import type { Hotel } from "./types";

const img = (id: string, _w = 1600) => {
  if (/lake|water|dam|wetland|fish/i.test(id)) return "/images/silte-lake.svg";
  if (/waterfall/i.test(id)) return "/images/abrano-waterfall.svg";
  if (/weav|cotton|textile|garment|attire|cloth/i.test(id)) return "/images/enset-hospitality.svg";
  if (/mosque|church|city|town|urban|office|museum|architecture/i.test(id)) return "/images/worabe-skyline.svg";
  return "/images/worabe-city.svg";
};

export const hotelsTwo: Hotel[] = [
  {
    slug: "rufael-guest-house",
    name: "Rufael Guest House",
    tier: "Guesthouse",
    location: "Worabe",
    summary: "Simple, friendly guesthouse for budget-conscious travellers.",
    amenities: ["Wi-Fi", "Breakfast", "Shared lounge", "Parking"],
    priceRange: "ETB 700 – 1,400",
    phone: "Confirm with guest house",
    image: img("photo-1590490360182-c33d57733427"),
  },
  {
    slug: "alicho-highland-lodge",
    name: "Alicho Highland Lodge",
    tier: "Comfort",
    location: "Alicho Wuriro area",
    summary: "A cool highland base for walkers and photographers.",
    amenities: ["Restaurant", "Guide service", "Fireplace", "Parking"],
    priceRange: "ETB 1,500 – 2,800",
    phone: "Confirm with lodge reception",
    image: img("photo-1470770841072-f978cf4d019e"),
  },
  {
    slug: "dalocha-plains-lodge",
    name: "Dalocha Plains Lodge",
    tier: "Comfort",
    location: "Dalocha",
    summary: "A rural stop for birders and travellers exploring the eastern plains.",
    amenities: ["Breakfast", "Guide service", "Parking", "Garden"],
    priceRange: "ETB 1,300 – 2,400",
    phone: "Confirm with lodge reception",
    image: img("photo-1520250497591-112f2f40a3f4"),
  },
  {
    slug: "worabe-central-hotel",
    name: "Worabe Central Hotel",
    tier: "Comfort",
    location: "Worabe center",
    summary: "A straightforward central hotel within walking distance of services.",
    amenities: ["Wi-Fi", "Restaurant", "Laundry", "24-hour reception"],
    priceRange: "ETB 1,100 – 2,100",
    phone: "Confirm with hotel reception",
    image: img("photo-1571896349842-33c89424de2d"),
  },
];
