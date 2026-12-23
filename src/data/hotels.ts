import { hotelsOne } from "./hotels-1";
import { hotelsTwo } from "./hotels-2";
import { hotelsThree } from "./hotels-3";
import type { Hotel } from "./types";

export const hotels: Hotel[] = [...hotelsOne, ...hotelsTwo, ...hotelsThree];
export const getHotel = (slug: string) => hotels.find((item) => item.slug === slug);
export const hotelTiers = ["Premium", "Comfort", "Guesthouse"] as const;
