// birr-enquiry: the enquiry form on birrcastleacademy.com. Emails the Birr Academy team through Resend.
//
// Deployed to the company-platform Supabase project (which holds the RESEND_API_KEY secret).
// Public endpoint (verify_jwt false): the form posts JSON
//   { name, email, phone, organisation, enquiry, website, elapsed }.
// Spam protection: a honeypot field ("website" must be empty), a minimum fill time, strict length
// and email checks, an origin allow-list, and a per-IP rate limit (3 per 10 minutes per isolate).
// The Resend key never reaches the browser.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const split = (v: string | undefined, d: string[]) => (v ? v.split(",").map((s) => s.trim()).filter(Boolean) : d);
const TO = split(Deno.env.get("BIRR_ENQUIRY_TO"), ["oxmantown@spiritofbirr.com", "egorringe@spiritofbirr.com"]);
// Silent copies, so the people who reply (To) are the only ones the enquirer sees.
const BCC = split(Deno.env.get("BIRR_ENQUIRY_BCC"), ["studio@williamparsons.me", "annalinparsons@gmail.com", "md@ascotcp.com"]);
// Sends from birrcastleacademy.com (verified in the spiritofbirr Resend team, owned by oxmantown@) once
// BIRR_RESEND_API_KEY is set; until then falls back to the Studio key and williamparsons.me.
const BIRR_KEY = Deno.env.get("BIRR_RESEND_API_KEY");
const FROM =
  Deno.env.get("BIRR_ENQUIRY_FROM") ??
  (BIRR_KEY ? "Birr Academy <enquiries@birrcastleacademy.com>" : "Birr Academy website <enquiries@williamparsons.me>");
const ALLOWED = [
  /^https:\/\/(www\.)?birrcastleacademy\.com$/,
  /^https:\/\/(www\.)?birracademy\.ie$/,
  /^https:\/\/[a-z0-9-]+\.replit\.app$/,
  /^https:\/\/[a-z0-9.-]+\.replit\.dev$/,
  /^http:\/\/localhost(:\d+)?$/,
];

const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const LIMIT = 3;

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const clean = (v: unknown, max: number, multiline = false) =>
  typeof v === "string"
    ? v.replace(multiline ? /[\u0000-\u0009\u000b-\u001f\u007f]/g : /[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max)
    : "";
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,24}$/i;
const PHONE = /^[+()\d\s.-]{6,32}$/;

function cors(origin: string | null) {
  const ok = origin && ALLOWED.some((r) => r.test(origin));
  return {
    "Access-Control-Allow-Origin": ok ? origin! : "https://birrcastleacademy.com",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type",
    Vary: "Origin",
  };
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  const headers = { ...cors(origin), "Content-Type": "application/json" };
  const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers });

  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (req.method !== "POST") return reply({ error: "Method not allowed" }, 405);
  if (!origin || !ALLOWED.some((r) => r.test(origin))) return reply({ error: "Not allowed from here." }, 403);

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) return reply({ error: "That's a few in a row. Please try again in ten minutes." }, 429);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return reply({ error: "We couldn't read that." }, 400);
  }

  // Honeypot or too fast: pretend it worked, send nothing.
  if (clean(body.website, 200) || Number(body.elapsed) < 2500) return reply({ ok: true });

  const name = clean(body.name, 100);
  const email = clean(body.email, 160);
  const phone = clean(body.phone, 32);
  const organisation = clean(body.organisation, 160);
  const enquiry = clean(body.enquiry, 3000, true);
  if (!name || !enquiry) return reply({ error: "Please add your name and your enquiry." }, 400);
  if (!EMAIL.test(email)) return reply({ error: "That email address doesn't look right." }, 400);
  if (phone && !PHONE.test(phone)) return reply({ error: "That phone number doesn't look right." }, 400);

  recent.push(now);
  hits.set(ip, recent);

  const key = BIRR_KEY ?? Deno.env.get("RESEND_API_KEY");
  if (!key) return reply({ error: "We couldn't send that just now. Please email oxmantown@spiritofbirr.com." }, 503);

  const row = (label: string, value: string) =>
    value
      ? `<tr><td style="padding:6px 16px 6px 0;color:#6b6457;vertical-align:top">${label}</td><td style="padding:6px 0">${value}</td></tr>`
      : "";
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#1d2b35">
<p style="font-size:18px;margin:0 0 12px"><strong>New enquiry from the Birr Academy website</strong></p>
<table style="border-collapse:collapse;font-size:15px">
${row("Name", esc(name))}
${row("Email", `<a href="mailto:${esc(email)}">${esc(email)}</a>`)}
${row("Phone", esc(phone))}
${row("Organisation", esc(organisation))}
</table>
<p style="margin:16px 0 6px;color:#6b6457">Enquiry</p>
<p style="margin:0;padding:10px 14px;border-left:3px solid #a8884f;white-space:pre-wrap">${esc(enquiry)}</p>
<p style="color:#6b6457;font-size:12px;margin-top:20px">Reply to this email to answer ${esc(name)} directly. Sent from the enquiry form on birrcastleacademy.com.</p></div>`;

  const text = [
    "New enquiry from the Birr Academy website",
    `Name: ${name}`,
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : null,
    organisation ? `Organisation: ${organisation}` : null,
    "",
    enquiry,
  ]
    .filter((l) => l !== null)
    .join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: FROM,
      to: TO,
      bcc: BCC,
      reply_to: email,
      subject: `Birr Academy enquiry: ${name}${organisation ? `, ${organisation}` : ""}`,
      html,
      text,
      tags: [{ name: "kind", value: "birr-enquiry" }],
    }),
  });
  if (!res.ok) return reply({ error: "We couldn't send that just now. Please try again in a minute." }, 502);
  return reply({ ok: true });
});
