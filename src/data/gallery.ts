import type { GalleryItem } from "./types";

const local = (name: string) => `/images/${name}`;

export const galleryItems: GalleryItem[] = [
  { id: "g1", title: "Haji Aliye Mosque", category: "landscape", image: local("worabe-skyline.svg"), caption: "A landmark of faith in the heart of Werabe.", location: "Werabe" },
  { id: "g2", title: "Werabe Saturday Market", category: "culture", image: local("worabe-city.svg"), caption: "Spices, textiles, and the rhythm of weekly trade.", location: "Werabe" },
  { id: "g3", title: "Silt'e Buna Ceremony", category: "food", image: local("enset-hospitality.svg"), caption: "Coffee roasted and served with warmth and patience.", location: "Werabe" },
  { id: "g4", title: "Lake Hare Sheitan", category: "landscape", image: local("silte-lake.svg"), caption: "Still water and open sky in Silte Zone.", location: "Silte Zone" },
  { id: "g5", title: "Abrano Waterfall", category: "landscape", image: local("abrano-waterfall.svg"), caption: "A seasonal cascade in the green highlands.", location: "Silte Zone" },
  { id: "g6", title: "Traditional Weaving", category: "culture", image: local("enset-hospitality.svg"), caption: "Handloom threads carrying Silt'e identity.", location: "Werabe" },
  { id: "g7", title: "Enset & Highland Food", category: "food", image: local("enset-hospitality.svg"), caption: "Kocho, bulla, and the flavors of the highlands.", location: "Silte Zone" },
  { id: "g8", title: "Werabe City Streets", category: "city", image: local("worabe-city.svg"), caption: "Everyday life in the Silte Zone capital.", location: "Werabe" },
  { id: "g9", title: "Eid Gathering", category: "culture", image: local("worabe-skyline.svg"), caption: "Community, prayer, and celebration in Werabe.", location: "Werabe" },
  { id: "g10", title: "Highland Viewpoints", category: "landscape", image: local("silte-lake.svg"), caption: "Rolling ridges and wide horizons above the zone.", location: "Silte Zone" },
  { id: "g11", title: "Traditional Architecture", category: "city", image: local("worabe-skyline.svg"), caption: "Built forms shaped by climate and community.", location: "Silte Zone" },
  { id: "g12", title: "Kitfo & Shared Plate", category: "food", image: local("worabe-city.svg"), caption: "A celebratory dish served with respect.", location: "Werabe" },
  { id: "g13", title: "Malkoza Celebration", category: "culture", image: local("enset-hospitality.svg"), caption: "Music, color, and Silt'e cultural pride.", location: "Silte Zone" },
  { id: "g14", title: "Werabe Skyline", category: "city", image: local("worabe-skyline.svg"), caption: "The growing heart of Central Ethiopia.", location: "Werabe" },
  { id: "g15", title: "Silte Farmland", category: "landscape", image: local("worabe-city.svg"), caption: "Fertile highland fields around Werabe.", location: "Silte Zone" },
  { id: "g16", title: "Spices & Market Colors", category: "food", image: local("enset-hospitality.svg"), caption: "Aroma and color from the Werabe market.", location: "Werabe" },
  { id: "g17", title: "Community Craft", category: "culture", image: local("worabe-city.svg"), caption: "Handmade goods and living tradition.", location: "Silte Zone" },
  { id: "g18", title: "Road to Werabe", category: "city", image: local("silte-lake.svg"), caption: "The gateway corridor into Silt'e Zone.", location: "Werabe" },
];

export const galleryFilters = [
  { id: "all", label: "All photos" },
  { id: "landscape", label: "Destinations" },
  { id: "culture", label: "Culture & Festivals" },
  { id: "food", label: "Food" },
  { id: "city", label: "Architecture & Towns" },
] as const;
