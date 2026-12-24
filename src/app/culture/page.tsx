import type { Metadata } from "next";
import { CultureContent } from "@/components/culture/CultureContent";

export const metadata: Metadata = {
  title: "Culture & Heritage | Visit Werabe",
  description: "Explore Silt'e culture: festivals, food, weaving, architecture, and the living heritage of Werabe and Silte Zone.",
};

export default function CulturePage() {
  return <CultureContent />;
}
