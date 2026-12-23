import type { GalleryItem } from "./types";

const img = (id: string, _w = 1600) => {
  if (/lake|water|dam|wetland|fish/i.test(id)) return "/images/silte-lake.svg";
  if (/waterfall/i.test(id)) return "/images/abrano-waterfall.svg";
  if (/weav|cotton|textile|garment|attire|cloth/i.test(id)) return "/images/enset-hospitality.svg";
  if (/mosque|church|city|town|urban|office|museum|architecture/i.test(id)) return "/images/worabe-skyline.svg";
  return "/images/worabe-city.svg";
};
const local = (name: string) => `/images/${name}`;

export const galleryItems: GalleryItem[] = [
  { id: "g1", title: "Worabe morning", category: "city", image: local("worabe-city.svg"), caption: "Early light over Worabe town and the Silte highlands." },
  { id: "g2", title: "Highland ridge", category: "landscape", image: img("photo-1464822759023-fed622ff2c3b"), caption: "Cool ridges above the Silte highlands." },
  { id: "g3", title: "Market colour", category: "people", image: img("photo-1489493585363-d69421e0edd3"), caption: "Produce and textiles at a local market." },
  { id: "g4", title: "Woven cotton", category: "culture", image: img("photo-1528459801416-a9e53bbf4e17"), caption: "Hand-woven Silte textiles and embroidery." },
  { id: "g5", title: "Lake stillness", category: "landscape", image: local("silte-lake.svg"), caption: "A quiet lake on the Silte wetland edge." },
  { id: "g6", title: "Coffee ceremony", category: "culture", image: img("photo-1447933601403-0c6688de566e"), caption: "Roasted coffee and conversation." },
  { id: "g7", title: "Town lanes", category: "city", image: local("worabe-skyline.svg"), caption: "A civic lane in central Worabe." },
  { id: "g8", title: "Community gathering", category: "culture", image: img("photo-1523580494863-6f3031224c94"), caption: "Community celebration and gathering." },
  { id: "g9", title: "Highland farm", category: "landscape", image: img("photo-1500382017468-9049fed747ef"), caption: "Cultivated slopes and open sky." },
  { id: "g10", title: "Silte portrait", category: "people", image: img("photo-1531123897727-8f129e1688ce"), caption: "A Silte community portrait." },
  { id: "g11", title: "Mosque light", category: "culture", image: local("worabe-skyline.svg"), caption: "A landmark of faith in Worabe." },
  { id: "g12", title: "Waterfall", category: "landscape", image: local("abrano-waterfall.svg"), caption: "Seasonal water in the Silte highlands." },
  { id: "g13", title: "Enset hospitality", category: "culture", image: local("enset-hospitality.svg"), caption: "Enset, qocho and bulla at the Silte table." },
  { id: "g14", title: "Bridge and road", category: "city", image: img("photo-1473448912268-2022ce9509d8"), caption: "Roads and bridges connecting Silte communities." },
];

export const galleryFilters = [
  { id: "all", label: "All scenes" },
  { id: "culture", label: "Culture & Festivals" },
  { id: "landscape", label: "Landscapes" },
  { id: "city", label: "Worabe City" },
  { id: "people", label: "People & Craft" },
] as const;
