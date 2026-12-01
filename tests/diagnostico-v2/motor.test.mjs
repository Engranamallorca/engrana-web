import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compute, normalize, maturity, integrations, levelOf, summaryText, DEFAULTS } from '../../web/assets/js/diag-engine.mjs';

const base = {
  sector: 'distribucion', size: '6-15', office: 3, requests: 60, channels: ['email', 'whatsapp', 'phone'],
  quotesMethod: 'manual', quotes: 20, followup: 'memory', excelHours: 6, crm: 'none',
  adminTasks: ['invoices', 'reports'], tools: ['gmail', 'whatsapp', 'excel'],
};

test('fórmula de solicitudes es transparente y reproducible', () => {
  const r = compute(base);
  const req = r.areas.find((a) => a.id === 'requests');
  // 60 solicitudes × (6 + 1×2 min) / 60 = 8 h/semana hoy
  assert.equal(req.now, 8);
  assert.equal(req.low, Math.round(8 * 0.35 * 10) / 10);
  assert.equal(req.high, Math.round(8 * 0.6 * 10) / 10);
});

test('los rangos siempre son bajo ≤ alto y no negativos', () => {
  const r = compute(base);
  for (const a of r.areas) {
    assert.ok(a.low >= 0 && a.low <= a.high, a.id);
  }
  assert.ok(r.week.low <= r.week.high);
  assert.ok(r.year.low <= r.year.high);
  assert.ok(r.cost.low <= r.cost.high);
});

test('el total anual usa las semanas indicadas', () => {
  const r = compute(base, { weeks: 40 });
  assert.equal(r.assumptions.weeks, 40);
  assert.equal(r.year.high, Math.round(r.week.high * 40));
});

test('editar supuestos cambia el resultado', () => {
  const a = compute(base);
  const b = compute(base, { minPerRequest: 12 });
  assert.ok(b.week.high > a.week.high);
  const c = compute(base, { hourlyCost: 0 });
  assert.equal(c.cost.high, 0);
});

test('tope de prudencia: nunca más del 35 % de las horas de oficina', () => {
  const r = compute({ ...base, office: 1, requests: 2000, quotes: 1000, excelHours: 200, adminTasks: ['a', 'b', 'c', 'd', 'e', 'f'] });
  assert.equal(r.capped, true);
  assert.ok(r.week.high <= 1 * 40 * DEFAULTS.maxShareOfOffice + 0.5);
});

test('empresa sin volumen da cero y no inventa ahorro', () => {
  const r = compute({ office: 2, requests: 0, quotes: 0, excelHours: 0, adminTasks: [], channels: [], tools: [] });
  assert.equal(r.week.high, 0);
  assert.equal(r.year.high, 0);
  assert.deepEqual(r.opportunities, []);
});

test('entradas inválidas se normalizan sin romper', () => {
  const n = normalize({ office: -5, requests: 'abc', quotesMethod: 'x', channels: 'email', tools: [1, 'gmail', 'gmail'] });
  assert.equal(n.office, 1);
  assert.equal(n.requests, 0);
  assert.equal(n.quotesMethod, 'manual');
  assert.deepEqual(n.channels, []);
  assert.deepEqual(n.tools, ['gmail']);
  const r = compute({ weeks: 'NaN' }, { weeks: 'zz', hourlyCost: -3 });
  assert.equal(r.assumptions.weeks, DEFAULTS.weeks);
  assert.equal(r.assumptions.hourlyCost, 0);
});

test('un CRM completo reduce el margen en información y seguimiento', () => {
  const sinCrm = compute(base);
  const conCrm = compute({ ...base, crm: 'full', followup: 'crm' });
  const f = (r, id) => r.areas.find((a) => a.id === id).high;
  assert.ok(f(conCrm, 'information') < f(sinCrm, 'information'));
  assert.ok(f(conCrm, 'followup') < f(sinCrm, 'followup'));
});

test('madurez entre 0 y 100 y nivel coherente', () => {
  const m = maturity(normalize(base));
  for (const v of Object.values(m)) assert.ok(v >= 0 && v <= 100);
  assert.equal(levelOf(10), 'manual');
  assert.equal(levelOf(50), 'partial');
  assert.equal(levelOf(70), 'connected');
  assert.equal(levelOf(90), 'advanced');
});

test('integraciones se basan en las herramientas declaradas', () => {
  const i = integrations(normalize(base));
  assert.ok(i.includes('whatsapp-register'));
  assert.ok(i.includes('email-register'));
  assert.ok(i.length <= 5);
  assert.deepEqual(integrations(normalize({ quotes: 0, followup: 'crm', quotesMethod: 'software' })), ['single-register']);
});

test('prioridades = las tres áreas con más margen, en orden', () => {
  const r = compute(base);
  const sorted = [...r.areas].sort((a, b) => b.high - a.high).filter((a) => a.high > 0.05).map((a) => a.id);
  assert.deepEqual(r.priorities, sorted.slice(0, 3));
});

test('el resumen de texto incluye respuestas y supuestos', () => {
  const t = summaryText(compute(base));
  assert.match(t, /Horas\/semana/);
  assert.match(t, /Supuestos/);
  assert.match(t, /"requests":60/);
});
