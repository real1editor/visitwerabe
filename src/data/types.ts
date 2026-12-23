export type DestinationCategory = "urban" | "highlands" | "wetlands" | "heritage";

export interface Destination {
  slug: string;
  name: string;
  nameAm: string;
  category: DestinationCategory;
  tagline: string;
  summary: string;
  description: string[];
  highlights: string[];
  bestTime: string;
  distance: string;
  elevation?: string;
  image: string;
  gallery: string[];
  mapQuery: string;
  featured?: boolean;
}

export interface Hotel {
  slug: string;
  name: string;
  tier: "Premium" | "Comfort" | "Guesthouse";
  location: string;
  summary: string;
  amenities: string[];
  priceRange: string;
  phone: string;
  email?: string;
  image: string;
}

export interface NewsPost {
  slug: string;
  date: string;
  ethiopianDate: string;
  category: "culture" | "tourism" | "infrastructure" | "announcement";
  title: string;
  excerpt: string;
  body: string[];
  image: string;
  author: string;
  featured?: boolean;
  video?: boolean;
}

export interface CultureTopic {
  id: string;
  title: string;
  intro: string;
  body: string[];
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "culture" | "landscape" | "city" | "people";
  image: string;
  caption: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  type: "religious" | "cultural" | "municipal";
  month: number;
  gregorian: string;
  ethiopian: string;
  description: string;
}

export interface AttirePreset {
  id: string;
  name: string;
  gender: "women" | "men";
  description: string;
  image: string;
}
