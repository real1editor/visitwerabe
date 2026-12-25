import type { CultureTopic, CulinaryTradition } from "./types";

const img = {
  city: "/images/worabe-city.svg",
  skyline: "/images/worabe-skyline.svg",
  lake: "/images/silte-lake.svg",
  waterfall: "/images/abrano-waterfall.svg",
  enset: "/images/enset-hospitality.svg",
};

export const cultureTopics: CultureTopic[] = [
  {
    id: "language",
    title: "Silt'e Language & Identity",
    intro: "Silt'e (ስልጥኛ) is a Semitic language spoken across the Silt'e Zone, carrying the memory, humor, and everyday rhythm of the community.",
    body: [
      "Language is the living thread of Silt'e identity. Through Silt'e, families pass down proverbs, songs, place names, and histories that connect Werabe to the wider zone and to generations before it.",
      "Werabe is a multilingual town where Silt'e, Amharic, and other Ethiopian languages meet in markets, schools, mosques, and offices. Hearing Silt'e in daily life is part of what makes a visit feel rooted and real.",
    ],
    image: img.city,
  },
  {
    id: "faith-community",
    title: "Faith, Community & Celebration",
    intro: "Faith and community life shape Werabe's calendar, hospitality, and public spaces.",
    body: [
      "Mosques, community gatherings, and religious learning are central to Werabe's social fabric. Major celebrations bring families together across the zone, filling streets and homes with generosity and shared meals.",
      "Visitors are often welcomed warmly. The best way to experience these moments is with respect: dress modestly, ask before photographing, and follow local guidance during prayer and family events.",
    ],
    image: img.skyline,
  },
  {
    id: "weaving-architecture",
    title: "Weaving, Craft & Traditional Architecture",
    intro: "Hand-woven textiles, basketry, and highland building traditions express Silt'e skill and beauty.",
    body: [
      "Silte craftsmanship is visible in colorful woven garments, embroidered borders, baskets, and household objects. These are not only decorative—they carry social meaning for weddings, festivals, and everyday dignity.",
      "Traditional highland homes and compounds respond to climate and community life, using local materials and layouts that support family, livestock, and hospitality. The Silt'e Cultural Museum in Werabe is the best place to see these traditions up close.",
    ],
    image: img.enset,
  },
  {
    id: "coffee-hospitality",
    title: "Coffee, Food & Highland Hospitality",
    intro: "In Werabe, hospitality is served slowly: through buna, enset dishes, and a shared table.",
    body: [
      "The coffee ceremony is a daily act of welcome. Guests are invited to sit, talk, and share time as coffee is roasted, ground, and brewed—an experience that turns a visit into a relationship.",
      "Silt'e highland cuisine is built around enset and local dairy, grains, and spices. Meals are often communal, and visitors who accept with respect are met with genuine warmth.",
    ],
    image: img.enset,
  },
];

export const festivals = [
  {
    id: "eid-al-fitr",
    name: "Eid al-Fitr",
    localName: "ዒድ አል ፈጥር",
    timing: "End of Ramadan (Islamic calendar)",
    description:
      "A joyous celebration marking the end of Ramadan. In Werabe, families gather for communal prayer, festive meals, new clothes, and visits that strengthen community bonds.",
    image: img.skyline,
  },
  {
    id: "eid-al-adha-arefa",
    name: "Eid al-Adha (Arefa)",
    localName: "ዒድ አል አድሐ / አረፋ",
    timing: "Dhul Hijjah (Islamic calendar)",
    description:
      "A major festival of faith and generosity observed across the Silt'e Zone. The day is marked by prayer, sharing food, and supporting those in need, with Werabe's mosques and neighborhoods full of life.",
    image: img.city,
  },
  {
    id: "malkoza",
    name: "Malkoza Festival",
    localName: "ማልኮዛ",
    timing: "Annual (local cultural calendar)",
    description:
      "A vibrant Silt'e cultural celebration featuring traditional music, dance, dress, and community pride. Malkoza brings together people from across the zone to honor heritage and shared identity.",
    image: img.enset,
  },
  {
    id: "mewlid",
    name: "Mawlid (Mewlid)",
    localName: "መውሊድ",
    timing: "Rabi' al-Awwal (Islamic calendar)",
    description:
      "A commemoration of the Prophet's birth observed with gatherings, recitation, and communal meals. In Werabe, Mawlid brings neighborhoods together in reflection and celebration.",
    image: img.skyline,
  },
  {
    id: "ashura",
    name: "Ashura",
    localName: "አሹራ",
    timing: "Muharram (Islamic calendar)",
    description:
      "A significant religious day observed by Muslim communities in the Silt'e Zone with prayer and communal remembrance.",
    image: img.city,
  },
  {
    id: "meskel",
    name: "Meskel",
    localName: "መስቀል",
    timing: "Meskerem 17 (Ethiopian calendar)",
    description:
      "The Ethiopian finding-of-the-true-cross celebration, observed by Christian communities with gatherings and the Demera bonfire tradition.",
    image: img.enset,
  },
  {
    id: "silte-cultural-day",
    name: "Silt'e Cultural Day",
    localName: "የስልጤ ባህል ቀን",
    timing: "Annual (local calendar)",
    description:
      "A celebration of Silt'e heritage featuring traditional dress, music, crafts, language, and food. It is a proud showcase of identity and a welcoming moment for visitors.",
    image: img.enset,
  },
  {
    id: "werabe-market-day",
    name: "Werabe Saturday Market Day",
    localName: "የወራቤ ቅዳሜ ገበያ",
    timing: "Every Saturday",
    description:
      "The weekly market is a cultural event in its own right—where trade, food, textiles, and social life come together in the heart of Werabe.",
    image: img.city,
  },
];

export const culinaryTraditions: CulinaryTradition[] = [
  {
    id: "wesero-kocho",
    name: "Wesero / Kocho",
    localName: "ወሰሮ / ቆጮ",
    description: "A staple food made from enset (false banana), carefully processed and fermented. Kocho is a centerpiece of Silt'e highland cuisine, often served with spiced butter, meat, or dairy.",
    image: img.enset,
  },
  {
    id: "bulla",
    name: "Bulla",
    localName: "ቡላ",
    description: "A fine enset product used to make a soft porridge or drink, valued for its nourishing quality and often prepared for guests and special occasions.",
    image: img.enset,
  },
  {
    id: "ayib",
    name: "Ayib (Fresh Cheese)",
    localName: "አይብ",
    description: "Mild fresh cheese commonly served alongside kocho and spicy dishes, balancing flavors and reflecting the area's dairy traditions.",
    image: img.enset,
  },
  {
    id: "kitfo",
    name: "Kitfo",
    localName: "ክትፎ",
    description: "Minced beef seasoned with spiced butter and mitmita, served in variations from raw to lightly cooked. A celebratory dish offered to honored guests.",
    image: img.city,
  },
  {
    id: "buna",
    name: "Buna (Coffee Ceremony)",
    localName: "ቡና",
    description: "The Ethiopian coffee ceremony is a symbol of welcome in Werabe. Beans are roasted, ground, and brewed in a jebena, served in rounds that invite conversation and connection.",
    image: img.enset,
  },
];

export const heritageTimeline = [
  { era: "Early Roots", text: "Silte communities settled the fertile highlands, developing farming, trade, and strong social ties." },
  { era: "Trade & Faith", text: "The area grew through regional trade routes and Islamic scholarship that shaped learning and community life." },
  { era: "Silte Zone Formation", text: "The Silt'e Zone was established, affirming the people's administrative and cultural identity." },
  { era: "Werabe as Capital", text: "Werabe emerged as the zone's administrative, commercial, and service center in Central Ethiopia." },
  { era: "A Growing Gateway", text: "Today Werabe is expanding in education, health, hospitality, and tourism as a welcoming gateway to the Silt'e Zone." },
];

export const historicalLeaders = [
  { name: "Haji Aliye", text: "A revered religious and community figure in Werabe's memory, associated with faith, guidance, and local heritage." },
  { name: "Silt'e Community Elders", text: "Elders and lineage leaders who preserve customary knowledge, mediate community matters, and pass on tradition." },
  { name: "Local Scholars & Teachers", text: "Religious and modern educators who have shaped Werabe's reputation as a center of learning." },
  { name: "Artisans & Weavers", text: "Craft families who keep Silt'e textile, basketry, and building traditions alive across generations." },
];
