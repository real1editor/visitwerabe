import { destinationsOne } from "./destinations-1";
import { destinationsTwo } from "./destinations-2";
import { destinationsThree } from "./destinations-3";
import { destinationsFour } from "./destinations-4";
import type { Destination, DestinationCategory } from "./types";

export const destinations: Destination[] = [
  ...destinationsOne,
  ...destinationsTwo,
  ...destinationsThree,
  ...destinationsFour,
];

export const getDestination = (slug: string) =>
  destinations.find((item) => item.slug === slug);

export const destinationFilters: { id: "all" | DestinationCategory; label: string }[] = [
  { id: "all", label: "All places" },
  { id: "urban", label: "Urban & Heritage" },
  { id: "heritage", label: "Heritage" },
  { id: "highlands", label: "Highlands & Nature" },
  { id: "wetlands", label: "Lakes & Wetlands" },
];
