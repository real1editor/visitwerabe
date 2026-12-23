import type { AttirePreset } from "./types";

const img = (id: string, _w = 1600) => {
  if (/lake|water|dam|wetland|fish/i.test(id)) return "/images/silte-lake.svg";
  if (/waterfall/i.test(id)) return "/images/abrano-waterfall.svg";
  if (/weav|cotton|textile|garment|attire|cloth/i.test(id)) return "/images/enset-hospitality.svg";
  if (/mosque|church|city|town|urban|office|museum|architecture/i.test(id)) return "/images/worabe-skyline.svg";
  return "/images/worabe-city.svg";
};

export const attirePresets: AttirePreset[] = [
  {
    id: "women-ceremonial",
    name: "Women's ceremonial dress",
    gender: "women",
    description: "White hand-woven Silt'e cotton with carefully embroidered borders for ceremonial occasions.",
    image: img("photo-1528459801416-a9e53bbf4e17"),
  },
  {
    id: "women-kuta",
    name: "Embroidered Kuta shawl",
    gender: "women",
    description: "A wrapped, embroidered Kuta shawl worn for festivals, weddings and family gatherings.",
    image: img("photo-1600185365483-26d7a4cc7519"),
  },
  {
    id: "women-festival",
    name: "Festival colour",
    gender: "women",
    description: "Bright hand-woven layers and finishing details for Eid, Mawlid and Silte Culture Week.",
    image: img("photo-1590736969955-71cc94901144"),
  },
  {
    id: "men-shirt",
    name: "Men's woven shirt",
    gender: "men",
    description: "Everyday hand-woven cotton with a clean collar.",
    image: img("photo-1620799140408-edc6dcb6d633"),
  },
  {
    id: "men-suit",
    name: "Men's ceremonial suit",
    gender: "men",
    description: "A tailored set for weddings and official occasions.",
    image: img("photo-1594938298603-c8148c4dae35"),
  },
  {
    id: "men-shawl",
    name: "Men's shoulder shawl",
    gender: "men",
    description: "A light shawl worn over traditional dress.",
    image: img("photo-1617137968427-85924c800a22"),
  },
];

