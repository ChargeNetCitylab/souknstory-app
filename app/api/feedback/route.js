import { createClient } from "@supabase/supabase-js";

// Site feedback. Needs the site_feedback table (supabase/site_feedback.sql) and the same
// Supabase env vars as /api/founding-flyers.
export async function POST(request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return Response.json({ error: "Feedback is not connected yet." }, { status: 503 });

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Bad request." }, { status: 400 });
  }
  if (body.website) return Response.json({ ok: true }); // honeypot

  const message = String(body.message || "").trim().slice(0, 2000);
  const email = String(body.email || "").trim().slice(0, 200);
  if (message.length < 3) return Response.json({ error: "Write a few words first." }, { status: 400 });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "That email doesn’t look right." }, { status: 400 });
  }

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await supabase.from("site_feedback").insert({ message, email: email || null, page: "coming-soon" });
  if (error) {
    console.error("site_feedback insert failed", error.message);
    return Response.json({ error: "We couldn’t save that. Please try again." }, { status: 500 });
  }
  return Response.json({ ok: true });
}
