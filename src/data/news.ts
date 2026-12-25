import type { NewsPost } from "./types";

const img = {
  city: "/images/worabe-city.svg",
  skyline: "/images/worabe-skyline.svg",
  lake: "/images/silte-lake.svg",
  waterfall: "/images/abrano-waterfall.svg",
  enset: "/images/enset-hospitality.svg",
};

const baseNews: NewsPost[] = [
  {
    slug: "visit-werabe-digital-portal-launch",
    date: "2026-11-28",
    ethiopianDate: "Hidar 19, 2019 E.C.",
    category: "announcement",
    title: "Visit Werabe digital portal opens a new window on Silt'e Zone",
    excerpt: "The official Visit Werabe platform brings destinations, culture, hotels, news, and travel planning into one welcoming experience.",
    body: [
      "Visit Werabe is the official digital gateway to Werabe and the Silt'e Zone, created to help visitors discover the landscapes, heritage, and hospitality of Central Ethiopia Regional State.",
      "The portal brings together a destination directory, cultural stories, hotel listings, a newsroom, an events calendar, and practical travel guidance. It is designed to serve tourists, investors, the diaspora, and local communities with clear and trusted information.",
      "The platform will continue to grow with verified local content, community contributions, and official announcements from the Silt'e Zone Culture and Tourism Department.",
    ],
    image: img.city,
    images: [img.city, img.skyline, img.enset],
    author: "Silt'e Zone Culture & Tourism Department",
    featured: true,
  },
  {
    slug: "worabe-eid-gatherings-2026",
    date: "2026-11-16",
    ethiopianDate: "Hidar 7, 2019 E.C.",
    category: "culture",
    title: "Werabe prepares for Eid al-Fitr gatherings and community hospitality",
    excerpt: "Markets, mosques, and family homes across Werabe prepare for one of the city's most meaningful annual celebrations.",
    body: [
      "Eid al-Fitr brings families together across Werabe and the wider Silt'e Zone. Markets fill with food, textiles, and gifts, while communal prayers draw worshippers and visitors from surrounding woredas and towns.",
      "The celebration reflects Werabe's character: warm hospitality, shared meals, and strong community ties. Visitors are welcomed to experience the atmosphere respectfully, especially around the central mosques and market areas.",
      "Travelers should confirm exact dates locally each year, book accommodation early, dress modestly, and respect prayer times and private family gatherings.",
    ],
    image: img.skyline,
    images: [img.skyline, img.enset, img.city],
    author: "Visit Werabe Editorial",
    featured: true,
  },
  {
    slug: "addis-worabe-road-corridor",
    date: "2026-10-30",
    ethiopianDate: "Tikimt 20, 2019 E.C.",
    category: "infrastructure",
    title: "Improved road access strengthens Werabe's gateway role",
    excerpt: "The Addis Ababa–Butajira–Werabe corridor continues to improve access for trade, visitors, and regional services.",
    body: [
      "Werabe sits on an important north–south corridor linking Addis Ababa with Butajira, Hossana, and the wider Central Ethiopia region. Ongoing road improvements are making the journey smoother for traders, families, and tourists.",
      "Better connectivity supports the local economy and makes Silte Zone destinations easier to reach—from Werabe's cultural landmarks to lakes, waterfalls, and highland viewpoints.",
      "Travellers should still check current road conditions before departure. The journey is commonly made by private car, minibus, and intercity bus.",
    ],
    image: img.city,
    images: [img.city, img.lake],
    author: "Visit Werabe Editorial",
  },
  {
    slug: "silte-museum-textile-collection",
    date: "2026-10-12",
    ethiopianDate: "Tikimt 2, 2019 E.C.",
    category: "culture",
    title: "Silt'e Cultural Museum expands its textile and craft collection",
    excerpt: "New acquisitions highlight weaving, pottery, and basketry traditions that carry Silt'e identity across generations.",
    body: [
      "The Silt'e Cultural Museum is expanding its collection of woven cotton, pottery, and basketry from across the zone. The new pieces showcase the skill of local artisans and the cultural meaning behind everyday and ceremonial objects.",
      "The museum invites local artisans and families to share stories and objects that can help future generations understand Silt'e material culture. Visitors can expect a richer, more personal experience of the zone's heritage.",
      "The update strengthens Werabe's position as the cultural heart of the Silt'e Zone and a starting point for heritage tourism.",
    ],
    image: img.enset,
    images: [img.enset, img.skyline],
    author: "Silt'e Zone Culture & Tourism Department",
  },
  {
    slug: "highland-eco-tourism-investment",
    date: "2026-09-25",
    ethiopianDate: "Meskerem 15, 2019 E.C.",
    category: "tourism",
    title: "Highland eco-tourism opens new opportunities around Werabe",
    excerpt: "Guided walks, birding, and community stays are being developed across the Silt'e highlands and lakes.",
    body: [
      "Communities around Hulbareg, Dalocha, and Alicho Wuriro are exploring guided walking routes, birding experiences, and small-scale guesthouses. These initiatives aim to welcome visitors while protecting local landscapes and traditions.",
      "Responsible tourism can create local income while protecting farmland, wetlands, and cultural sites. Visitors are encouraged to travel with local guides, respect community norms, and support local businesses.",
      "The Silt'e Zone invites partners to invest in eco-lodges, hospitality training, and visitor services that match the area's natural and cultural strengths.",
    ],
    image: img.waterfall,
    images: [img.waterfall, img.lake, img.city],
    author: "Visit Werabe Editorial",
  },
  {
    slug: "werabe-saturday-market-showcase",
    date: "2026-09-10",
    ethiopianDate: "Pagume 5, 2018 E.C.",
    category: "culture",
    title: "Werabe Saturday Market showcases the flavors and crafts of Silt'e",
    excerpt: "The weekly market brings together farmers, artisans, and traders in a vibrant display of local life and hospitality.",
    body: [
      "Every Saturday, Werabe's market becomes a living showcase of the Silt'e Zone. Stalls offer fresh produce, spices, coffee, woven textiles, and handmade goods from surrounding woredas.",
      "The market is more than trade—it is a social space where news is shared, friendships are maintained, and visitors can experience the everyday rhythm of the city. It is one of the best entry points for understanding Werabe's culture.",
      "Visitors are encouraged to arrive early, bring small cash, and ask before taking photos. Local guides can help connect market visits with nearby heritage sites.",
    ],
    image: img.enset,
    images: [img.enset, img.city],
    author: "Visit Werabe Editorial",
  },
  {
    slug: "silte-zone-investment-forum",
    date: "2026-08-20",
    ethiopianDate: "Nehase 14, 2018 E.C.",
    category: "announcement",
    title: "Silt'e Zone highlights investment opportunities in tourism and agro-processing",
    excerpt: "Local leaders invite partners to support sustainable growth in hospitality, agriculture, and light manufacturing.",
    body: [
      "The Silt'e Zone administration and investment stakeholders outlined priority opportunities for responsible investors, including agro-processing, eco-lodges, construction materials, and trade services.",
      "Werabe's strategic location, growing population, and improving infrastructure make it a practical base for serving Central Ethiopia. Tourism investment is a key focus, with natural and cultural assets ready for thoughtful development.",
      "Interested investors are encouraged to contact the Silt'e Zone investment desk for guidance, site visits, and local partnership opportunities.",
    ],
    image: img.skyline,
    images: [img.skyline, img.city],
    author: "Silt'e Zone Administration",
  },
];

export const news: NewsPost[] = [...baseNews].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
);

export const getNews = (slug: string) => news.find((item) => item.slug === slug);

export const newsCategories = [
  { id: "all", label: "All updates" },
  { id: "culture", label: "Culture & Events" },
  { id: "tourism", label: "Tourism" },
  { id: "infrastructure", label: "Infrastructure" },
  { id: "announcement", label: "Announcements" },
] as const;

export const categoryLabel = (id: NewsPost["category"]) =>
  newsCategories.find((item) => item.id === id)?.label ?? "Updates";
