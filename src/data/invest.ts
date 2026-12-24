import type { InvestmentPillar, LeadershipQuote } from "./types";

export const investmentPillars: InvestmentPillar[] = [
  {
    id: "agro-processing",
    title: "Agro-Processing & Cash Crops",
    summary: "Turn Silte Zone's rich agricultural output into higher-value products for local and regional markets.",
    opportunities: [
      "Enset-based food processing (kocho, bulla) and packaging",
      "Grain milling, oil seeds, and spice processing",
      "Dairy collection, processing, and cold-chain distribution",
      "Coffee washing, roasting, and export-ready packaging",
      "Fruit/vegetable drying and small-scale canning",
    ],
    icon: "agro",
  },
  {
    id: "hospitality-eco-lodges",
    title: "Hospitality & Eco-Lodges",
    summary: "Meet growing visitor demand with quality stays that celebrate Silte landscapes and culture.",
    opportunities: [
      "Mid-range and boutique hotels in Werabe",
      "Eco-lodges near lakes, waterfalls, and highland viewpoints",
      "Restaurants showcasing Silt'e cuisine and coffee culture",
      "Tour operations, guides, and transport services",
      "Conference and event venues for regional gatherings",
    ],
    icon: "hospitality",
  },
  {
    id: "construction-real-estate",
    title: "Construction & Urban Real Estate",
    summary: "Support Werabe's fast urban growth with modern building materials, housing, and commercial spaces.",
    opportunities: [
      "Brick, block, and finishing-material production",
      "Residential housing and mixed-use developments",
      "Commercial buildings and serviced office space",
      "Urban infrastructure and local road-side services",
      "Affordable lodging and student housing",
    ],
    icon: "construction",
  },
  {
    id: "light-manufacturing-trade",
    title: "Light Manufacturing & Trade",
    summary: "Build on Werabe's strategic location to serve Central Ethiopia with goods, services, and logistics.",
    opportunities: [
      "Small-scale manufacturing and assembly",
      "Wholesale/retail trade and distribution hubs",
      "Packaging, printing, and business services",
      "Furniture, metalwork, and household goods",
      "ICT-enabled services and local entrepreneurship",
    ],
    icon: "manufacturing",
  },
];

export const leadershipQuotes: LeadershipQuote[] = [
  {
    name: "Silt'e Zone Administration",
    role: "Office of the Chief Administrator",
    quote:
      "Werabe and the Silt'e Zone are open for partnership. We welcome investors who share our vision for sustainable growth, local jobs, and a proud future rooted in our culture and land.",
  },
  {
    name: "Werabe City Administration",
    role: "City Administration",
    quote:
      "Werabe is growing as a regional center for services, education, and commerce. We are committed to making the city welcoming, well-served, and ready for investors and visitors alike.",
  },
];

export const investmentStats = [
  { label: "Strategic location", value: "172 km from Addis Ababa" },
  { label: "Regional role", value: "Capital of Silt'e Zone" },
  { label: "Growing sectors", value: "Agro, hospitality, construction, trade" },
  { label: "Workforce", value: "Young, growing, and entrepreneurial" },
];

export const investContact = {
  office: "Silt'e Zone Investment & Industry Office",
  city: "Werabe, Silt'e Zone, Central Ethiopia Regional State",
  phone: "Contact local administration for current numbers",
  email: "investment@siltezone.gov.et (confirm locally)",
};