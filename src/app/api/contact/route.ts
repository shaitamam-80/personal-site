import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/schemas/contact";
import { isContactDeliveryConfigured } from "@/lib/contactDelivery";

/**
 * Contact form delivery.
 *
 * Messages are sent by email through Resend's HTTP API. Required env vars:
 *   RESEND_API_KEY     – Resend API key
 *   CONTACT_TO_EMAIL   – inbox that receives the messages
 * Optional:
 *   CONTACT_FROM_EMAIL – verified sender (defaults to Resend's test sender,
 *                        which can only deliver to the Resend account owner)
 *
 * If delivery is not configured the endpoint returns 503, so the form never
 * shows "sent" for a message that went nowhere. The page also hides the form
 * in that case (see src/app/page.tsx).
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 422 }
    );
  }

  const data = parsed.data;

  if (data.website) {
    // Honeypot triggered — silently succeed for bots.
    return NextResponse.json({ success: true });
  }

  if (!isContactDeliveryConfigured()) {
    return NextResponse.json(
      { success: false, error: "delivery_not_configured" },
      { status: 503 }
    );
  }

  const subjectLine = `[shaitamam.com] ${data.subject || "פנייה חדשה מהאתר"}`.slice(0, 200);
  const text = [
    `שם: ${data.name}`,
    `אימייל: ${data.email}`,
    `נושא: ${data.subject || "(ללא נושא)"}`,
    "",
    data.message,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "shaitamam.com <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL],
        reply_to: data.email,
        subject: subjectLine,
        text,
      }),
    });

    if (!res.ok) {
      console.error("Contact delivery failed", res.status);
      return NextResponse.json({ success: false, error: "delivery_failed" }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch {
    console.error("Contact delivery error");
    return NextResponse.json({ success: false, error: "delivery_failed" }, { status: 502 });
  }
}
