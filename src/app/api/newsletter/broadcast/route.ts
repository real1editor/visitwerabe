import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const subject = String(body.subject ?? "").trim();
    const message = String(body.message ?? "").trim();
    if (!subject || !message) {
      return NextResponse.json({ error: "A subject and message are required." }, { status: 400 });
    }
    return NextResponse.json({
      ok: true,
      delivery: "preview-only",
      recipients: 0,
      message: "No email provider configured",
    });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
