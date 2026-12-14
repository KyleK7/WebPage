/**
 * Receives the pre-approval questionnaire.
 *
 * Set LEAD_WEBHOOK_URL to the address that should receive each request as
 * JSON (a CRM, Zapier/Make hook, or your own endpoint). Without it, requests
 * are only printed to the server log in development and are refused in
 * production, so a live visitor is never told "sent" when nothing was.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const text = (key: string) =>
    typeof body[key] === "string" ? (body[key] as string).trim().slice(0, 200) : "";

  const lead = {
    goal: text("goal"),
    propertyType: text("propertyType"),
    city: text("city"),
    price: typeof body.price === "number" ? body.price : null,
    downPayment: text("downPayment"),
    timeline: text("timeline"),
    scenario: text("scenario"),
    name: text("name"),
    phone: text("phone"),
    email: text("email"),
    receivedAt: new Date().toISOString(),
  };

  if (
    lead.name.length < 2 ||
    lead.phone.replace(/\D/g, "").length < 10 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)
  ) {
    return Response.json({ error: "Missing contact details." }, { status: 422 });
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) {
    if (process.env.NODE_ENV === "production") {
      console.error("LEAD_WEBHOOK_URL is not set; pre-approval request refused.");
      return Response.json({ error: "Not configured." }, { status: 503 });
    }
    console.info("Pre-approval request (dev only, not delivered):", lead);
    return Response.json({ ok: true });
  }

  const delivered = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
  }).catch(() => null);

  if (!delivered?.ok) {
    return Response.json({ error: "Delivery failed." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
