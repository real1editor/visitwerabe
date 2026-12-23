import { NextResponse } from "next/server";

const knowledge = `You are Werabe AI, a careful travel concierge for Worabe and Silte Zone, Central Ethiopia.
Facts: Worabe is the capital of Silte Zone, about 172 km south of Addis Ababa via Butajira.
Key places: Worabe City Center, Silte Cultural Museum, Hare Sheitan Lake, Silte Abaya Lake, Abrano Waterfall,
Kalid Dijo Dam, Haji Allye Mosque, Werabe St. Rufael Church, Hulbareg Highlands, Dalocha & Sankura Plains, Alicho Wuriro Ridges.
Culture: Silte language; lineages Azernet, Berbere, Alichcho, Wuriro, Melga/Ulbareg and Silt'i/Summusilt'i; woven cotton, embroidered Kuta shawls, enset qocho and bulla hospitality; Eid al-Fitr, Eid al-Adha, Mawlid and Silte Culture Week.
Landmarks also include Asano Stele, Abrano/Zefo Waterfall and Silte Abaya/Tufa Lake.
Dates: show Ethiopian Calendar (E.C.) alongside Gregorian dates; religious dates depend on moon sighting.
Advice: confirm religious dates and road conditions locally; travel with licensed guides; respect farms and places of worship.
Never invent hotel rates or emergency numbers.`;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const messages = Array.isArray(body.messages) ? body.messages.slice(-10) : [];
    const last = String(messages.at(-1)?.content ?? "").toLowerCase();

    const key = process.env.OPENAI_API_KEY;
    if (key) {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
          messages: [{ role: "system", content: knowledge }, ...messages],
          temperature: 0.4,
        }),
      });
      if (response.ok) {
        const data = await response.json();
        return NextResponse.json({ reply: data.choices?.[0]?.message?.content ?? "" });
      }
    }

    let reply = "Worabe is the capital of Silte Zone, about 172 km south of Addis Ababa via Butajira. Ask me about destinations, culture, festivals, hotels or a sample itinerary.";
    if (last.includes("festival") || last.includes("eid") || last.includes("mawlid")) reply = "Plan around Eid al-Fitr, Eid al-Adha, Mawlid and Silte Culture Week. Religious dates depend on moon sighting, so confirm locally and book early.";
    else if (last.includes("hotel") || last.includes("stay")) reply = "Worabe has town hotels, lodges and guesthouses. Start with our Hotels page, then confirm rates and availability directly with each property.";
    else if (last.includes("addis") || last.includes("route") || last.includes("get")) reply = "The main route is Addis Ababa → Alemgena → Butajira → Worabe, about 172 km and 3–4 hours by car. Check road conditions before departure.";
    else if (last.includes("itinerary") || last.includes("day")) reply = "Try: Day 1 — Worabe city center, Silte Cultural Museum and Haji Allye Mosque. Day 2 — Hulbareg highlands or Hare Sheitan Lake with a local guide. Add a festival day if your dates align.";
    else if (last.includes("culture") || last.includes("attire")) reply = "Silte culture includes the Silte language, woven cotton and embroidered Kuta shawls, communal coffee, Eid gatherings and highland hospitality with enset qocho and bulla. Try the Silte Style AI preview on this site.";
    else if (last.includes("calendar") || last.includes("date") || last.includes("e.c.")) reply = "Our calendar shows Ethiopian Calendar (E.C.) and Gregorian dates together. Religious dates such as Eid and Mawlid depend on moon sighting, so confirm locally before travelling.";
    else if (last.includes("lineage") || last.includes("asano") || last.includes("tufa") || last.includes("zefo")) reply = "Ask locally about Silt'e lineages such as Azernet, Berbere, Alichcho, Wuriro, Melga/Ulbareg and Silt'i/Summusilt'i. Asano Stele, Silte Abaya/Tufa Lake and Abrano/Zefo Waterfall are best visited with a local guide who can share accurate community histories.";
    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({ reply: "I could not answer that just now. Please try again." }, { status: 200 });
  }
}
