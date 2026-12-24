export type DestinationCategory = "urban" | "highlands" | "wetlands" | "heritage" | "nature" | "infrastructure" | "market";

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
  /** Werabe | Tora | Kibet | Alem Gebeya | Dalocha | Silte Zone */
  locality?: string;
  /** town | woreda | landmark */
  kind?: "town" | "woreda" | "landmark";
}

export interface TownAdmin {
  slug: string;
  name: string;
  nameAm: string;
  role: "Town Administration" | "Woreda";
  summary: string;
  distanceFromWerabe: string;
  elevation: string;
  highlights: string[];
  image: string;
}

export interface Hotel {
  slug: string;
  name: string;
  tier: "Premium" | "Comfort" | "Guesthouse" | "Resort (Planned)";
  location: string;
  summary: string;
  amenities: string[];
  priceRange: string;
  phone: string;
  email?: string;
  image: string;
  /** e.g. "Werabe", "Gerbeber" */
  locationTag?: string;
  status?: "open" | "planned";
}

export type NewsCategory = "culture" | "tourism" | "infrastructure" | "announcement";

export interface NewsPost {
  slug: string;
  date: string;
  ethiopianDate: string;
  category: NewsCategory;
  title: string;
  excerpt: string;
  body: string[];
  image: string;
  /** multiple images for galleries/cards */
  images?: string[];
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
  category: "culture" | "landscape" | "city" | "people" | "food";
  image: string;
  caption: string;
  location?: string;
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

export interface InvestmentPillar {
  id: string;
  title: string;
  summary: string;
  opportunities: string[];
  icon: "agro" | "hospitality" | "construction" | "manufacturing";
}

export interface LeadershipQuote {
  name: string;
  role: string;
  quote: string;
  image?: string;
}

export interface CulinaryTradition {
  id: string;
  name: string;
  localName?: string;
  description: string;
  image: string;
}
