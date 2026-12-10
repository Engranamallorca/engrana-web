// productos/netlify/functions/track-event.mjs
// Netlify Function (Node 18+) — tracking de eventos de demos y formularios
// Variables de entorno requeridas:
//   PRODUCTOS_WEBHOOK_URL  (URL /exec del Apps Script)
//   PRODUCTOS_WEBHOOK_TOKEN (secreto compartido)
//   PRODUCTOS_REF_SALT      (sal para HMAC del ref)

import { createHmac } from 'crypto';

const ALLOWED_EVENTS = new Set(['page_view', 'cta_click', 'demo_interact', 'form_submit', 'video_play']);
const ALLOWED_PRODUCTS = new Set(['concierge', 'simulador', 'rutas']);
const ALLOWED_LANGS = new Set(['es', 'en', 'de']);
const REF_RE = /^E-[A-Z0-9]{6}$/;
const DETALLE_RE = /^[a-z0-9:_.\-]{0,64}$/;

function hashRef(salt, ref) {
  return createHmac('sha256', salt).update(ref).digest('hex').slice(0, 16);
}

function validate(payload) {
  const errors = [];
  const out = {};

  // evento
  if (!ALLOWED_EVENTS.has(payload.evento)) errors.push('evento inválido');
  else out.evento = payload.evento;

  // producto
  if (payload.producto === null || payload.producto === undefined || payload.producto === '') out.producto = null;
  else if (!ALLOWED_PRODUCTS.has(payload.producto)) { errors.push('producto inválido'); out.producto = null; }
  else out.producto = payload.producto;

  // idioma
  if (!ALLOWED_LANGS.has(payload.idioma)) { errors.push('idioma inválido'); out.idioma = null; }
  else out.idioma = payload.idioma;

  // ref
  if (payload.ref && REF_RE.test(payload.ref)) out.ref = payload.ref;
  else { out.ref = null; if (payload.ref) errors.push('ref inválido'); }

  // detalle
  if (payload.detalle && DETALLE_RE.test(payload.detalle)) out.detalle = payload.detalle;
  else out.detalle = '';

  return { ok: errors.length === 0, out, errors };
}

export default async (req, context) => {
  // Solo POST
  if (req.method !== 'POST') return new Response(null, { status: 405 });

  // Same-origin check
  const origin = req.headers.get('origin');
  const siteURL = process.env.URL || process.env.DEPLOY_PRIME_URL || 'https://productos.engrana-mallorca.com';
  if (origin && !origin.startsWith(siteURL)) return new Response(null, { status: 403 });

  // Body size limit (2 KB)
  const len = req.headers.get('content-length');
  if (len && parseInt(len, 10) > 2048) return new Response(null, { status: 400 });

  let body;
  try { body = await req.json(); } catch { return new Response(null, { status: 400 }); }

  const { ok, out, errors } = validate(body);
  if (!ok) return new Response(null, { status: 400 });

  // Hash del ref
  const refHash = out.ref ? hashRef(process.env.PRODUCTOS_REF_SALT, out.ref) : null;

  // Payload para Apps Script
  const payload = {
    token: process.env.PRODUCTOS_WEBHOOK_TOKEN,
    tipo: 'evento',
    fecha: new Date().toISOString(),
    evento: out.evento,
    producto: out.producto,
    ref_hash: refHash,
    idioma: out.idioma,
    detalle: out.detalle
  };

  // Envío fire-and-forget (3 s timeout)
  const webhook = process.env.PRODUCTOS_WEBHOOK_URL;
  if (webhook) {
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
  }

  return new Response(null, { status: 204 });
};
