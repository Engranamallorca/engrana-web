import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { validarContacto, handler } = createRequire(import.meta.url)('../../netlify/functions/submission-created.js');

const ok = { tipo: 'contacto', idioma: 'es', nombre: 'Ana', correo: 'ana@empresa.com', mensaje: 'Queremos ordenar los pedidos de WhatsApp.', privacidad: 'acepta' };

test('contacto válido', () => assert.equal(validarContacto(ok).ok, true));
test('rechaza honeypot, correo y falta de aceptación', () => {
  assert.deepEqual(validarContacto({ ...ok, 'empresa-web': 'spam' }).errores, ['honeypot']);
  assert.ok(validarContacto({ ...ok, correo: 'x@' }).errores.includes('correo'));
  assert.ok(validarContacto({ ...ok, privacidad: '' }).errores.includes('privacidad'));
});
test('solicitud de informe exige el resumen y no el mensaje', () => {
  const inf = { ...ok, tipo: 'informe-diagnostico', mensaje: '', informe: 'Horas/semana liberables (estimación): 2–4' };
  assert.equal(validarContacto(inf).ok, true);
  assert.ok(validarContacto({ ...inf, informe: '' }).errores.includes('informe'));
});
test('el manejador acepta el formulario nuevo sin webhook', async () => {
  delete process.env.CONTACTO_WEBHOOK_URL;
  const r = await handler({ body: JSON.stringify({ payload: { form_name: 'diagnostico', data: ok } }) });
  assert.equal(r.body, 'OK');
});
