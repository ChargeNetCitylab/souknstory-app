import { createClient } from "@supabase/supabase-js";
import { DISHES } from "../../(food)/dishes";

const DISH_IDS = new Set(DISHES.map((d) => d.id));

// Founding Flyer / Souk Passport waitlist sign-ups.
// Needs the founding_flyers table (supabase/founding_flyers.sql) and these env vars on Vercel:
//   NEXT_PUBLIC_SUPABASE_URL, and SUPABASE_SERVICE_ROLE_KEY (preferred) or NEXT_PUBLIC_SUPABASE_ANON_KEY.
const FOUNDING_CLOSES = new Date("2027-02-15T00:00:00-05:00").getTime();

export async function POST(request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    return Response.json({ error: "Sign-ups are not connected yet." }, { status: 503 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Bad request." }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field. Pretend success, store nothing.
  if (body.website) return Response.json({ ok: true });

  const firstName = String(body.firstName || "").trim().slice(0, 60);
  const digits = String(body.phone || "").replace(/\D/g, "");
  const phone = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
  const email = String(body.email || "").trim().slice(0, 200);
  const zip = String(body.zip || "").replace(/\D/g, "").slice(0, 5);
  const craveDishes = Array.isArray(body.craveDishes)
    ? [...new Set(body.craveDishes.map(String))].filter((id) => DISH_IDS.has(id)).slice(0, 3)
    : [];
  const craveOther = String(body.craveOther || "").trim().slice(0, 200);

  if (!firstName) return Response.json({ error: "Add your first name." }, { status: 400 });
  if (phone.length !== 10) return Response.json({ error: "Add a 10-digit US mobile number." }, { status: 400 });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "That email doesn’t look right." }, { status: 400 });
  }

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await supabase.from("founding_flyers").insert({
    first_name: firstName,
    phone,
    email: email || null,
    zip: zip.length === 5 ? zip : null,
    crave_dishes: craveDishes,
    crave_other: craveOther || null,
    sms_consent: Boolean(body.smsConsent),
    is_founding: Date.now() < FOUNDING_CLOSES,
    source: "coming-soon",
  });

  if (error) {
    if (error.code === "23505") return Response.json({ ok: true, already: true });
    console.error("founding_flyers insert failed", error.message);
    return Response.json({ error: "We couldn’t save that. Please try again." }, { status: 500 });
  }
  return Response.json({ ok: true });
}
