// productos/netlify/functions/submission-created.mjs
// Netlify Function (classic handler) — reenvío a Apps Script + borrado en Netlify
// Env vars obligatorias: PRODUCTOS_WEBHOOK_URL, PRODUCTOS_WEBHOOK_TOKEN, PRODUCTOS_REF_SALT
// Env var opcional: PRODUCTOS_NETLIFY_TOKEN (si existe, borra el envío tras confirmar en Apps Script)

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
  const netlifyToken = process.env.PRODUCTOS_NETLIFY_TOKEN; // opcional

  // Si faltan las obligatorias, no procesamos (pero no fallamos)
  if (!webhook || !token || !salt) return { statusCode: 204 };

  let payload;
  try { payload = JSON.parse(event.body || '{}'); } catch { return { statusCode: 400 }; }

  const { payload: formPayload } = payload;
  if (!formPayload || !formPayload.form_name) return { statusCode: 204 };

  const formName = formPayload.form_name;
  const submissionId = formPayload.id; // ID del envío en Netlify

  // Bot check: borrar en Netlify si hay token y NO reenviar
  if (formPayload.data?.['bot-field']) {
    if (netlifyToken && submissionId) {
      await deleteNetlifySubmission(submissionId, netlifyToken);
    }
    return { statusCode: 204 };
  }

  if (!ALLOWED_FORMS.has(formName)) return { statusCode: 204 };

  const allowed = FIELDS_BY_FORM[formName];
  const out = { formulario: formName, fecha: new Date().toISOString() };

  for (const key of FIELDS_BY_FORM[formName]) {
    const val = formPayload.data?.[key];
    if (val !== undefined && val !== null && val !== '') {
      if (key === 'ref') {
        const vRef = validateRef(val);
        if (vRef) out.ref_hash = hashRef(process.env.PRODUCTOS_REF_SALT, vRef);
      } else if (key === 'notas') {
        out[key] = seguro(sanitize(val, 2000));
      } else {
        out[key] = seguro(sanitize(val, 500));
      }
    }
  }

  const envio = { token: process.env.PRODUCTOS_WEBHOOK_TOKEN, tipo: 'formulario', ...out };

  // 1. Reenviar a Apps Script
  let appsScriptOk = false;
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 3000);
    const res = await fetch(process.env.PRODUCTOS_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: process.env.PRODUCTOS_WEBHOOK_TOKEN, tipo: 'formulario', ...out }),
      signal: ctrl.signal
    });
    clearTimeout(t);
    const data = await res.json();
    appsScriptOk = data?.ok === true;
  } catch { appsScriptOk = false; }

  // 2. Borrar en Netlify SOLO si Apps Script confirmó y tenemos token
  let borrado = false;
  if (appsScriptOk && netlifyToken && submissionId) {
    borrado = await deleteNetlifySubmission(submissionId, netlifyToken);
  }

  console.log('form ok', formName, borrado ? 'borrado' : 'no borrado');
  return { statusCode: 204 };
};

// --- Helpers ---

async function deleteNetlifySubmission(id, token) {
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 3000);
    const res = await fetch(`https://api.netlify.com/api/v1/submissions/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` },
      signal: ctrl.signal
    });
    clearTimeout(t);
    return res.ok;
  } catch { return false; }
}
