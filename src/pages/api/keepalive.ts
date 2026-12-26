import type { APIRoute } from 'astro';

// Called by the `supabase-keepalive` schedule in vercel.json. Supabase pauses free
// projects after about a week of low activity, which would break the contact form.
export const prerender = false;

const SUPABASE_URL = import.meta.env.SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.SUPABASE_PUBLISHABLE_KEY;

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

export const GET: APIRoute = async ({ request }) => {
  // Read at runtime so the secret is never inlined into the build output.
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) return json(401, { ok: false });

  if (!SUPABASE_URL || !SUPABASE_KEY) {
    console.error('keepalive: SUPABASE_URL or SUPABASE_PUBLISHABLE_KEY is not set');
    return json(503, { ok: false, error: 'not_configured' });
  }

  try {
    // public.keepalive() only runs `select 1`; it reads no lead data.
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/keepalive`, {
      method: 'POST',
      headers: { apikey: SUPABASE_KEY, authorization: `Bearer ${SUPABASE_KEY}`, 'content-type': 'application/json' },
      body: '{}',
      signal: AbortSignal.timeout(20_000),
    });
    if (!res.ok) {
      console.error('keepalive: supabase call failed', res.status, await res.text());
      return json(502, { ok: false, error: 'database_unreachable' });
    }
  } catch (e) {
    console.error('keepalive: supabase call error', e);
    return json(502, { ok: false, error: 'database_unreachable' });
  }

  console.log('keepalive: ok');
  return json(200, { ok: true });
};
