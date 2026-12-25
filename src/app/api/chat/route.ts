import { NextResponse } from "next/server";
import { destinations, townAdministrations, woredas } from "@/data/destinations";
import { hotels } from "@/data/hotels";
import { festivals, culinaryTraditions } from "@/data/culture";
import { calendarEvents } from "@/data/calendarEvents";
import { travelRoutes, bestTime } from "@/data/travelLogistics";
import { investmentPillars } from "@/data/invest";

const context = `
You are Werabe AI, a helpful travel concierge for Werabe and the Silt'e Zone in Central Ethiopia Regional State.
Be accurate, warm, and practical. Never invent hotel rates, emergency numbers, opening hours, or event dates.
If dates depend on moon sighting or local confirmation, say so. Use Ethiopian Calendar (E.C.) alongside Gregorian when relevant.
Keep answers concise and grounded in this context.

ABOUT WERABE
- Werabe is the capital of Silt'e Zone, Central Ethiopia Regional State.
- About 172 km south of Addis Ababa via Alemgena–Butajira–Werabe (usually 3–4 hours by car, confirm road conditions).
- A welcoming highland city known for Silt'e culture, faith, markets, and hospitality.

DESTINATIONS
${destinations.slice(0, 14).map((d) => `- ${d.name} (${d.category}, ${d.distance}${d.elevation ? ", " + d.elevation : ""}): ${d.summary}`).join("\n")}

TOWNS
${townAdministrations.map((t) => `- ${t.name}: ${t.summary}`).join("\n")}

WOREDAS (10)
${woredas.map((w) => `- ${w.name}: ${w.distanceFromWerabe}, ${w.elevation}`).join("\n")}

HOTELS
${hotels.map((h) => `- ${h.name} (${h.locationTag || h.location}, ${h.tier}): ${h.summary} Contact: ${h.phone}.`).join("\n")}

FESTIVALS & CULTURE
${festivals.map((f) => `- ${f.name} (${f.timing}): ${f.description}`).join("\n")}
Food: ${culinaryTraditions.map((c) => c.name).join(", ")}.

CALENDAR HIGHLIGHTS
${calendarEvents.map((e) => `- ${e.title}: Gregorian ${e.gregorian}; E.C. ${e.ethiopian}. ${e.description}`).join("\n")}

TRAVEL
${travelRoutes.map((r) => `- ${r.name}: ${r.distance}, ${r.time}. ${r.note}`).join("\n")}
Best time: ${bestTime.map((b) => `${b.season} — ${b.note}`).join(" ")}

INVESTMENT
${investmentPillars.map((p) => `- ${p.title}: ${p.summary}`).join("\n")}
`;

function localReply(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("festival") || q.includes("eid") || q.includes("arefa") || q.includes("malkoza") || q.includes("holiday")) {
    return "Major celebrations in Werabe include Eid al-Fitr, Eid al-Adha (Arefa), Mawlid, and Malkoza/Silt'e cultural celebrations. Religious dates depend on moon sighting, so confirm locally before travel. For planning, check the Calendar page for Gregorian and Ethiopian (E.C.) dates side by side.";
  }
  if (q.includes("addis") || q.includes("get there") || q.includes("travel") || q.includes("route") || q.includes("road")) {
    return "From Addis Ababa, the common route is Addis Ababa → Alemgena → Butajira → Werabe (about 172 km, roughly 3–4 hours by car). Road conditions can change, so confirm before departure. You can also ask locally about the Ziway/Batu alternative route.";
  }
  if (q.includes("hotel") || q.includes("stay") || q.includes("sleep") || q.includes("lodge")) {
    return "In Werabe, options include Sunrise Hotel Werabe, Riyad Hotel, Worabe Park Hotel, Burak Hotel & Restaurant, and Worabe Mehari Hotel. Sunrise Lodge Gerbeber offers a quieter stay near Werabe. Contact properties directly to confirm availability and rates. See the Hotels page for details.";
  }
  if (q.includes("food") || q.includes("eat") || q.includes("coffee") || q.includes("buna") || q.includes("kitfo") || q.includes("kocho")) {
    return "Silt'e hospitality is a highlight: try Wesero/Kocho and Bulla (enset staples), Ayib (fresh cheese), Kitfo, and the Buna coffee ceremony. Meals are often shared, and guests are welcomed warmly. Visit local restaurants in Werabe and ask about traditional dishes.";
  }
  if (q.includes("destination") || q.includes("visit") || q.includes("see") || q.includes("place") || q.includes("attraction")) {
    return "Top places around Werabe include Haji Aliye Mosque, the Silt'e Cultural Museum, Lake Hare Sheitan, Silt'e Abaya Lake, Abrano Waterfall, Aynage Cave, and the Gobe & Gafat Viewpoints. In town, don't miss the Werabe Saturday Market. See the Destinations page for details and travel tips.";
  }
  if (q.includes("invest") || q.includes("business") || q.includes("opportunity")) {
    return "Werabe offers opportunities in agro-processing, hospitality/eco-lodges, construction & real estate, and light manufacturing/trade. Its location on the Addis–Hossana corridor and role as Silte Zone capital make it a practical base. Visit the Invest in Werabe page for pillars and contacts.";
  }
  if (q.includes("weather") || q.includes("best time") || q.includes("when")) {
    return "The dry season (October–March) is generally best for walking and photography. June–September is greener, with fuller waterfalls but more rain. If traveling for Eid or other religious events, confirm dates locally and book early.";
  }
  return "Werabe is the welcoming capital of Silt'e Zone, about 172 km south of Addis Ababa. I can help with destinations, festivals, food, hotels, travel routes, or investment basics. What would you like to know?";
}

async function askProvider(provider: string, key: string, messages: { role: string; content: string }[]): Promise<string | null> {
  if (provider === "openai") {
    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({ model: process.env.OPENAI_MODEL ?? "gpt-4o-mini", messages: [{ role: "system", content: context }, ...messages], temperature: 0.4, max_tokens: 500 }),
    });
    if (!r.ok) return null;
    const d = await r.json();
    return d.choices?.[0]?.message?.content ?? null;
  }
  if (provider === "openrouter") {
    const r = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}`, "HTTP-Referer": "https://visitwerabe.vercel.app", "X-Title": "Visit Werabe" },
      body: JSON.stringify({ model: process.env.OPENROUTER_MODEL ?? "openai/gpt-4o-mini", messages: [{ role: "system", content: context }, ...messages], temperature: 0.4, max_tokens: 500 }),
    });
    if (!r.ok) return null;
    const d = await r.json();
    return d.choices?.[0]?.message?.content ?? null;
  }
  if (provider === "gemini") {
    const contents = [{ role: "user", parts: [{ text: context + "\n\nConversation:\n" + messages.map((m) => `${m.role}: ${m.content}`).join("\n") + "\n\nReply to the latest user message as Werabe AI." }] }];
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL ?? "gemini-2.0-flash"}:generateContent?key=${encodeURIComponent(key)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents, generationConfig: { temperature: 0.4, maxOutputTokens: 600 } }),
    });
    if (!r.ok) return null;
    const d = await r.json();
    return d.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("") ?? null;
  }
  return null;
}
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const messages = Array.isArray(body.messages) ? body.messages.slice(-10) : [];
    const last = String(messages.at(-1)?.content ?? "").trim();
    if (!last) return NextResponse.json({ reply: "Please ask a question about Werabe or the Silt'e Zone." });

    const key = process.env.OPENAI_API_KEY;
    if (key) {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
          messages: [{ role: "system", content: context }, ...messages],
          temperature: 0.4,
          max_tokens: 500,
        }),
      });
      if (response.ok) {
        const data = await response.json();
        const reply = data.choices?.[0]?.message?.content;
        if (reply) return NextResponse.json({ reply });
      }
    }

    return NextResponse.json({ reply: localReply(last) });
  } catch {
    return NextResponse.json({ reply: "I couldn't answer that just now. Please try again." }, { status: 200 });
  }
}