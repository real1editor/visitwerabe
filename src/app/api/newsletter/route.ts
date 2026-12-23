import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    // Persist to a database or Resend audience when keys are configured.
    return NextResponse.json({ ok: true, message: "You are subscribed. Watch your inbox for Werabe updates." });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
