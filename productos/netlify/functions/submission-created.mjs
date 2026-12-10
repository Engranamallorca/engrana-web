// productos/netlify/functions/submission-created.mjs
// Netlify Function (Node 18+) — reenvío de formularios a Apps Script
// Env vars: PRODUCTOS_WEBHOOK_URL, PRODUCTOS_WEBHOOK_TOKEN, PRODUCTOS_REF_SALT

import { createHmac } from 'crypto';

const ALLOWED_FORMS = new Set(['alta', 'llamada', 'waitlist']);
const FIELDS_BY_FORM = {
  alta: ['producto', 'nombre', 'email', 'web', 'notas', 'ref'],
  llamada: ['producto', 'nombre', 'email', 'telefono', 'horario', 'ref'],
  waitlist: ['producto_interes', 'nombre', 'email', 'negocio', 'ref', 'consentimiento']
};
const REF_RE = /^E-[A-Z0-9]{6}$/;

function hashRef(salt, ref) {
  return createHmac('sha256', salt).update(ref).digest('hex').slice(0, 16);
}

function sanitize(str, max) {
  if (!str) return '';
  const s = String(str).trim();
  return s.length > max ? s.slice(0, max) : s;
}

function validateRef(ref) {
  return (ref && REF_RE.test(ref)) ? ref : null;
}

function seguro(v) {
  return (typeof v === 'string' && /^[=+\-@]/.test(v)) ? "'" + v : v;
}

export default async (req, context) => {
  if (req.method !== 'POST') return new Response(null, { status: 405 });

  const webhook = process.env.PRODUCTOS_WEBHOOK_URL;
  const token = process.env.PRODUCTOS_WEBHOOK_TOKEN;
  const salt = process.env.PRODUCTOS_REF_SALT;
  if (!webhook || !token || !salt) return new Response(null, { status: 204 });

  let event;
  try { event = await req.json(); } catch { return new Response(null, { status: 400 }); }

  const { payload } = event;
  if (!payload || !payload.form_name) return new Response(null, { status: 204 });

  const formName = payload.form_name;
  if (!ALLOWED_FORMS.has(formName)) return new Response(null, { status: 204 });

  // Bot check
  if (payload.data?.['bot-field']) return new Response(null, { status: 204 });

  const allowed = FIELDS_BY_FORM[formName];
  const out = { formulario: formName, fecha: new Date().toISOString() };

  for (const key of allowed) {
    const val = payload.data?.[key];
    if (val !== undefined && val !== null && val !== '') {
      if (key === 'ref') {
        const vRef = validateRef(val);
        if (vRef) out.ref_hash = hashRef(salt, vRef);
      } else if (key === 'notas') {
        out[key] = seguro(sanitize(val, 2000));
      } else {
        out[key] = seguro(sanitize(val, 500));
      }
    }
  }

  const envio = { token, tipo: 'formulario', ...out };

  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 3000);
    await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(envio),
      signal: ctrl.signal
    });
    clearTimeout(t);
  } catch { /* ignore */ }

  console.log('form ok', formName);
  return new Response(null, { status: 204 });
};
