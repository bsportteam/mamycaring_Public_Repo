import type { APIRoute } from 'astro';

// Runs on demand as a Vercel Function; every other page stays static.
export const prerender = false;

const SUPABASE_URL = import.meta.env.SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.SUPABASE_PUBLISHABLE_KEY;
const RESEND_API_KEY = import.meta.env.RESEND_API_KEY; // optional: email notification
const NOTIFY_EMAIL = import.meta.env.NOTIFY_EMAIL; // private inbox: keep it out of this public repo
const NOTIFY_FROM = import.meta.env.NOTIFY_FROM || 'Bsportteam website <onboarding@resend.dev>';

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export const POST: APIRoute = async ({ request }) => {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json(400, { ok: false, error: 'bad_request' });
  }

  // Honeypot: real visitors never see or fill this field.
  if (clean(data.website, 200)) return json(200, { ok: true });

  const lead = {
    name: clean(data.name, 120),
    email: clean(data.email, 200),
    phone: clean(data.phone, 40) || null,
    company: clean(data.company, 160) || null,
    message: clean(data.message, 4000),
    lang: data.lang === 'vi' ? 'vi' : 'en',
    source: clean(request.headers.get('referer'), 200) || null,
  };

  const errors: string[] = [];
  if (!lead.name) errors.push('name');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) errors.push('email');
  if (!lead.message) errors.push('message');
  if (errors.length) return json(422, { ok: false, error: 'invalid', fields: errors });

  if (!SUPABASE_URL || !SUPABASE_KEY) {
    console.error('contact: SUPABASE_URL or SUPABASE_PUBLISHABLE_KEY is not set');
    return json(503, { ok: false, error: 'not_configured' });
  }

  const res = await fetch(`${SUPABASE_URL}/rest/v1/leads`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_KEY,
      authorization: `Bearer ${SUPABASE_KEY}`,
      'content-type': 'application/json',
      prefer: 'return=minimal',
    },
    body: JSON.stringify(lead),
  });
  if (!res.ok) {
    console.error('contact: supabase insert failed', res.status, await res.text());
    return json(502, { ok: false, error: 'store_failed' });
  }

  if (RESEND_API_KEY && !NOTIFY_EMAIL) console.error('contact: NOTIFY_EMAIL is not set, notification skipped');
  if (RESEND_API_KEY && NOTIFY_EMAIL) {
    const rows = [
      ['Name', lead.name], ['Email', lead.email], ['Phone', lead.phone ?? ''], ['Company', lead.company ?? ''], ['Language', lead.lang],
    ].map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${k}</td><td>${escapeHtml(v)}</td></tr>`).join('');
    try {
      const mail = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { authorization: `Bearer ${RESEND_API_KEY}`, 'content-type': 'application/json' },
        body: JSON.stringify({
          from: NOTIFY_FROM,
          to: [NOTIFY_EMAIL],
          reply_to: lead.email,
          subject: `New enquiry: ${lead.name}${lead.company ? ` (${lead.company})` : ''}`,
          html: `<table>${rows}</table><p style="white-space:pre-wrap">${escapeHtml(lead.message)}</p>`,
        }),
      });
      if (!mail.ok) console.error('contact: notification email failed', mail.status, await mail.text());
    } catch (e) {
      console.error('contact: notification email error', e);
    }
  }

  return json(200, { ok: true });
};
