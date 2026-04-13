import { NextRequest, NextResponse } from 'next/server';

const ALLOWED_ORIGIN = 'https://www.praxisnovaai.com';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_FIELD_LENGTH = 200;

// Simple in-memory rate limiter (per IP, 5 requests per minute)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60_000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count++;
  return entry.count > RATE_LIMIT;
}

function corsHeaders(origin?: string | null) {
  const headers: Record<string, string> = {
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
  if (origin === ALLOWED_ORIGIN || process.env.NODE_ENV === 'development') {
    headers['Access-Control-Allow-Origin'] = origin || '*';
  }
  return headers;
}

async function sendBrevoEmail(to: string, subject: string, htmlContent: string) {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) return;

  await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'api-key': apiKey,
    },
    body: JSON.stringify({
      sender: { name: 'PraxisNova AI', email: 'info@praxisnovaai.com' },
      to: [{ email: to }],
      subject,
      htmlContent,
    }),
  });
}

export async function OPTIONS(req: NextRequest) {
  return new NextResponse(null, { status: 204, headers: corsHeaders(req.headers.get('origin')) });
}

export async function POST(req: NextRequest) {
  const origin = req.headers.get('origin');
  const headers = corsHeaders(origin);
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';

  if (isRateLimited(ip)) {
    return NextResponse.json({ error: 'Zu viele Anfragen. Bitte versuche es später erneut.' }, { status: 429, headers });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Ungültiger Request-Body.' }, { status: 400, headers });
  }

  const email = typeof body.email === 'string' ? body.email.trim().substring(0, MAX_FIELD_LENGTH) : '';
  const name = typeof body.name === 'string' ? body.name.trim().substring(0, MAX_FIELD_LENGTH) : '';
  const visitorId = typeof body.visitorId === 'string' ? body.visitorId.substring(0, 100) : '';
  const source = typeof body.source === 'string' ? body.source.substring(0, 50) : 'website_popup';

  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'Bitte gib eine gültige E-Mail-Adresse ein.' }, { status: 400, headers });
  }

  await Promise.allSettled([
    // 1. HubSpot CRM
    fetch('https://api.hubspot.com/crm/v3/objects/contacts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.HUBSPOT_ACCESS_TOKEN}`,
      },
      body: JSON.stringify({
        properties: { email, firstname: name, lead_source: 'Website Popup' },
      }),
    }),

    // 2. Sales Control Inbound Webhook
    fetch('https://praxisnova-sales-control.vercel.app/api/webhooks/inbound', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        email,
        visitorId,
        source,
        secret: process.env.INBOUND_WEBHOOK_SECRET,
      }),
    }),

    // 3. Benachrichtigung an Angie
    sendBrevoEmail(
      'hertle.anjuli@praxisnovaai.com',
      `Neuer Website-Interessent: ${name || 'Unbekannt'}`,
      `<h2>Neuer Inbound-Lead vom Website-Popup</h2>
       <p><strong>Name:</strong> ${name || 'Nicht angegeben'}</p>
       <p><strong>E-Mail:</strong> ${email}</p>
       <p><strong>Quelle:</strong> Website Popup</p>
       <p><strong>Zeitpunkt:</strong> ${new Date().toLocaleString('de-DE', { timeZone: 'Europe/Berlin' })}</p>
       <hr/>
       <p style="color:#888;font-size:12px;">Automatische Benachrichtigung von praxisnovaai.com</p>`
    ),

    // 4. Bestätigung an den Interessenten
    sendBrevoEmail(
      email,
      'Danke für Ihr Interesse an PraxisNova AI',
      `<h2>Hallo ${name || ''},</h2>
       <p>vielen Dank für Ihr Interesse an PraxisNova AI.</p>
       <p>Wir haben Ihre Anfrage erhalten und melden uns innerhalb von 24 Stunden bei Ihnen.</p>
       <p>In der Zwischenzeit können Sie gerne direkt einen kostenlosen Termin buchen:</p>
       <p><a href="https://calendar.app.google/B6L2rJDf2hjRjMpZ8" style="background:#E8472A;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:700;display:inline-block;">Kostenlosen Audit buchen</a></p>
       <br/>
       <p>Mit freundlichen Grüßen,<br/>Anjuli Hertle & Samantha Meyer<br/>PraxisNova AI</p>
       <hr/>
       <p style="color:#888;font-size:12px;">PraxisNova AI | info@praxisnovaai.com | <a href="https://www.praxisnovaai.com">www.praxisnovaai.com</a></p>`
    ),
  ]);

  return NextResponse.json({ ok: true }, { headers });
}
