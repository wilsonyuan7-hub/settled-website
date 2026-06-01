import type { APIRoute } from "astro";
import { createClient } from "@supabase/supabase-js";

export const prerender = false;

const SUPABASE_URL = import.meta.env.PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: false },
});

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const MAX_BODY = 4 * 1024;

function bad(error: string, status = 400) {
  return new Response(JSON.stringify({ error }), {
    status,
    headers: { "content-type": "application/json" },
  });
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    return bad("Server is not configured.", 500);
  }

  const ct = request.headers.get("content-type") || "";
  if (!ct.includes("application/json")) {
    return bad("Expected application/json.", 415);
  }

  const text = await request.text();
  if (text.length > MAX_BODY) return bad("Payload too large.", 413);

  let body: any;
  try {
    body = JSON.parse(text);
  } catch {
    return bad("Invalid JSON.", 400);
  }

  const email = String(body?.email ?? "").trim().toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 320) {
    return bad("Please enter a valid email.");
  }

  const source = String(body?.source ?? "unknown").slice(0, 64);
  const utm_source = body?.utm_source ? String(body.utm_source).slice(0, 64) : null;
  const utm_medium = body?.utm_medium ? String(body.utm_medium).slice(0, 64) : null;
  const utm_campaign = body?.utm_campaign ? String(body.utm_campaign).slice(0, 64) : null;
  const referrer = body?.referrer ? String(body.referrer).slice(0, 512) : null;

  const userAgent = request.headers.get("user-agent")?.slice(0, 256) ?? null;
  const country =
    request.headers.get("x-vercel-ip-country") ??
    request.headers.get("cf-ipcountry") ??
    null;

  const { error } = await supabase.from("waitlist").insert({
    email,
    source,
    utm_source,
    utm_medium,
    utm_campaign,
    referrer,
    user_agent: userAgent,
    ip_country: country,
  });

  if (error) {
    // 23505 = unique_violation (already on the list)
    if (error.code === "23505") {
      return new Response(
        JSON.stringify({ ok: true, already: true }),
        { status: 200, headers: { "content-type": "application/json" } },
      );
    }
    console.error("[waitlist] insert error", error);
    return bad("Couldn't save your email. Try again in a moment.", 500);
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
};

export const GET: APIRoute = () =>
  new Response("Method Not Allowed", { status: 405 });
