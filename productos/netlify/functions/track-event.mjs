// productos/netlify/functions/track-event.mjs
// Netlify Function (Node 18+) — tracking de eventos
// Env vars: PRODUCTOS_WEBHOOK_URL, PRODUCTOS_WEBHOOK_TOKEN, PRODUCTOS_REF_SALT

import { createHmac } from 'crypto';

const ALLOWED_EVENTS = new Set(['page_view', 'cta_click', 'demo_interact', 'form_submit', 'video_play']);
const ALLOWED_PRODUCTS = new Set(['concierge', 'simulador', 'rutas']);
const ALLOWED_LANGS = new Set(['es', 'en', 'de']);
const REF_RE = /^E-[A-Z0-9]{6}$/;
const DETALLE_RE = /^[a-z0-9:_.\-]{0,64}$/;

function hashRef(salt, ref) {
  return createHmac('sha256', salt).update(ref).digest('hex').slice(0, 16);
}

function sanitizeDetalle(d) {
  if (!d) return '';
  return DETALLE_RE.test(d) ? d : '';
}

function normalizeOrigin(origin) {
  try { return new URL(origin).origin; } catch { return null; }
}

export default async (req, context) => {
  // 1. Método
  if (req.method !== 'POST') return new Response(null, { status: 405 });

  // 2. Variables de entorno
  const webhook = process.env.PRODUCTOS_WEBHOOK_URL;
  const token = process.env.PRODUCTOS_WEBHOOK_TOKEN;
  const salt = process.env.PRODUCTOS_REF_SALT;
  if (!webhook || !token || !salt) return new Response(null, { status: 204 });

  // 3. Same-origin estricto
  const origin = req.headers.get('origin');
  const allowedOrigins = new Set([
    'https://productos.engrana-mallorca.com',
    process.env.URL,
    process.env.DEPLOY_PRIME_URL
  ].filter(Boolean));
  if (!origin || !allowedOrigins.has(normalizeOrigin(origin))) {
    return new Response(null, { status: 403 });
  }

  // 4. Body size limit (2 KB) — leer texto primero
  const text = await req.text();
  if (text.length > 2048) return new Response(null, { status: 400 });

  let body;
  try { body = JSON.parse(text); } catch { return new Response(null, { status: 400 }); }
  if (typeof body !== 'object' || body === null || Array.isArray(body)) return new Response(null, { status: 400 });

  // 5. Validación lista blanca (nunca 400 por campos opcionales)
  const evento = ALLOWED_EVENTS.has(body.evento) ? body.evento : null;
  if (!evento) return new Response(null, { status: 400 }); // solo evento inválido = 400

  const producto = ALLOWED_PRODUCTS.has(body.producto) ? body.producto : null;
  const idioma = ALLOWED_LANGS.has(body.idioma) ? body.idioma : null;
  const ref = (body.ref && REF_RE.test(body.ref)) ? body.ref : null;
  const detalle = sanitizeDetalle(body.detalle);

  // 6. Hash del ref
  const refHash = ref ? hashRef(salt, ref) : null;

  // 7. Envío al Apps Script (fire-and-forget, 3s)
  const payload = {
    token,
    tipo: 'evento',
    fecha: new Date().toISOString(),
    evento,
    producto,
    ref_hash: refHash,
    idioma,
    detalle
  };

  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 3000);
    await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: ctrl.signal
    });
    clearTimeout(t);
  } catch { /* ignore */ }

  return new Response(null, { status: 204 });
};
