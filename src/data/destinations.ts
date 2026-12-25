import { destinations as newDestinations } from "./destinations-data";
import { destinationsOne } from "./destinations-1";
import { destinationsTwo } from "./destinations-2";
import { destinationsThree } from "./destinations-3";
import { destinationsFour } from "./destinations-4";
import type { Destination, DestinationCategory } from "./types";

const merged = [...newDestinations, ...destinationsOne, ...destinationsTwo, ...destinationsThree, ...destinationsFour];
const seen = new Set<string>();
export const destinations: Destination[] = merged.filter((d) => {
  if (seen.has(d.slug)) return false;
  seen.add(d.slug);
  return true;
});

export const getDestination = (slug: string) => destinations.find((item) => item.slug === slug);

export const destinationFilters: { id: "all" | DestinationCategory; label: string }[] = [
  { id: "all", label: "All places" },
  { id: "heritage", label: "Heritage" },
  { id: "nature", label: "Nature & Waterfalls" },
  { id: "wetlands", label: "Lakes & Wetlands" },
  { id: "highlands", label: "Viewpoints & Highlands" },
  { id: "urban", label: "Urban & Civic" },
  { id: "market", label: "Markets" },
];

export { townAdministrations, woredas } from "./destinations-data";
