// productos/netlify/functions/submission-created.mjs
// Netlify Function (classic handler) — reenvío de formularios a Apps Script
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

export const handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405 };

  const webhook = process.env.PRODUCTOS_WEBHOOK_URL;
  const token = process.env.PRODUCTOS_WEBHOOK_TOKEN;
  const salt = process.env.PRODUCTOS_REF_SALT;
  if (!webhook || !token || !salt) return { statusCode: 204 };

  let payload;
  try { payload = JSON.parse(event.body || '{}'); } catch { return { statusCode: 400 }; }

  const { payload: formPayload } = payload;
  if (!formPayload || !formPayload.form_name) return { statusCode: 204 };

  const formName = formPayload.form_name;
  if (!ALLOWED_FORMS.has(formName)) return { statusCode: 204 };

  // Bot check
  if (formPayload.data?.['bot-field']) return { statusCode: 204 };

  const allowed = FIELDS_BY_FORM[formName];
  const out = { formulario: formName, fecha: new Date().toISOString() };

  for (const key of allowed) {
    const val = formPayload.data?.[key];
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
  return { statusCode: 204 };
};
