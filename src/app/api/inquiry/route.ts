import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const message = String(body.message ?? "").trim();
    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please provide your name, a valid email and a message." }, { status: 400 });
    }
    // Forward to email/CRM when a provider key is configured.
    return NextResponse.json({ ok: true, message: "Thank you. Your inquiry has been received." });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
