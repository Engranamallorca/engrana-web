// =====================================================================
// ENGRANA · Motor del diagnóstico «¿Cuánto tiempo puede estar perdiendo tu empresa?»
// Módulo puro (sin DOM): mismas funciones en el navegador y en las pruebas de Node.
//
// Todo es una ESTIMACIÓN ORIENTATIVA. Cada cifra sale de una fórmula visible
// y de supuestos que la persona puede editar en el informe. No hay IA ni
// llamadas a servidores: el cálculo ocurre en el navegador.
// =====================================================================

export const DEFAULTS = Object.freeze({
  weeks: 46,                 // semanas laborables al año
  hourlyCost: 22,            // € por hora de trabajo administrativo (coste empresa aproximado)
  minPerRequest: 6,          // minutos para registrar, reenviar y confirmar cada solicitud o pedido
  minPerExtraChannel: 1,     // minutos extra por cada canal adicional (buscar, unificar)
  minPerQuote: { manual: 30, spreadsheet: 15, software: 6, none: 20 },
  minPerFollowup: 5,         // minutos por seguimiento de cada presupuesto
  followupShare: { none: 0.2, memory: 0.6, spreadsheet: 0.9, crm: 1 }, // fracción de presupuestos que hoy se siguen
  adminTaskHours: 1.5,       // horas semanales por cada tarea administrativa repetitiva marcada
  // Fracción del tiempo actual que podría liberarse (rango bajo–alto) por área
  reduction: {
    requests: [0.35, 0.6],
    quotes: { manual: [0.4, 0.65], spreadsheet: [0.3, 0.5], software: [0.1, 0.25], none: [0.3, 0.5] },
    followup: [0.4, 0.7],
    information: [0.25, 0.5],
    admin: [0.3, 0.6],
  },
  maxShareOfOffice: 0.35,    // tope de prudencia: nunca más del 35 % de las horas de oficina
  officeHoursWeek: 40,
});

export const AREAS = ['requests', 'quotes', 'followup', 'information', 'admin'];

const clampNum = (v, min, max, def = 0) => {
  const n = Number(v);
  if (!Number.isFinite(n)) return def;
  return Math.min(max, Math.max(min, n));
};
const round1 = (n) => Math.round(n * 10) / 10;

/** Normaliza respuestas (valores fuera de rango o desconocidos no rompen el cálculo). */
export function normalize(a = {}) {
  const arr = (v) => (Array.isArray(v) ? [...new Set(v.filter((x) => typeof x === 'string'))] : []);
  const pick = (v, ok, def) => (ok.includes(v) ? v : def);
  return {
    sector: typeof a.sector === 'string' ? a.sector : '',
    size: pick(a.size, ['1-5', '6-15', '16-50', '51-200', '200+'], '6-15'),
    office: Math.round(clampNum(a.office, 1, 200, 2)),
    requests: Math.round(clampNum(a.requests, 0, 2000, 0)),
    channels: arr(a.channels),
    quotesMethod: pick(a.quotesMethod, ['manual', 'spreadsheet', 'software', 'none'], 'manual'),
    quotes: Math.round(clampNum(a.quotes, 0, 1000, 0)),
    followup: pick(a.followup, ['none', 'memory', 'spreadsheet', 'crm'], 'memory'),
    excelHours: clampNum(a.excelHours, 0, 200, 0),
    crm: pick(a.crm, ['none', 'basic', 'partial', 'full'], 'none'),
    adminTasks: arr(a.adminTasks),
    tools: arr(a.tools),
  };
}

/** Mezcla supuestos editados con los valores por defecto, validando rangos. */
export function assumptions(over = {}) {
  const d = DEFAULTS;
  return {
    weeks: clampNum(over.weeks, 1, 52, d.weeks),
    hourlyCost: clampNum(over.hourlyCost, 0, 500, d.hourlyCost),
    minPerRequest: clampNum(over.minPerRequest, 0, 120, d.minPerRequest),
    minPerExtraChannel: d.minPerExtraChannel,
    minPerQuote: { ...d.minPerQuote, ...(over.minPerQuote != null ? { [over.quotesMethod || 'manual']: clampNum(over.minPerQuote, 0, 600, d.minPerQuote.manual) } : {}) },
    minPerFollowup: clampNum(over.minPerFollowup, 0, 120, d.minPerFollowup),
    followupShare: d.followupShare,
    adminTaskHours: clampNum(over.adminTaskHours, 0, 40, d.adminTaskHours),
    reduction: d.reduction,
    maxShareOfOffice: d.maxShareOfOffice,
    officeHoursWeek: d.officeHoursWeek,
  };
}

/**
 * Calcula el informe.
 * @param {object} answers respuestas del cuestionario
 * @param {object} over supuestos editados (opcional): weeks, hourlyCost, minPerRequest, minPerQuote, minPerFollowup, adminTaskHours
 */
export function compute(answers, over = {}) {
  const a = normalize(answers);
  const s = assumptions({ ...over, quotesMethod: a.quotesMethod });
  const nCh = Math.max(1, a.channels.length);

  // Horas semanales que hoy dedica la empresa a cada área (estimación)
  const now = {
    requests: (a.requests * (s.minPerRequest + s.minPerExtraChannel * (nCh - 1))) / 60,
    quotes: (a.quotes * s.minPerQuote[a.quotesMethod]) / 60,
    // Seguimiento: el tiempo que exige seguir TODOS los presupuestos; la parte no seguida es oportunidad perdida
    followup: (a.quotes * s.minPerFollowup) / 60,
    information: a.excelHours,
    admin: a.adminTasks.length * s.adminTaskHours,
  };

  // Ajustes por madurez: lo que ya está bien resuelto libera menos
  const crmFactor = { none: 1, basic: 0.85, partial: 0.6, full: 0.35 }[a.crm];
  const red = {
    requests: s.reduction.requests,
    quotes: s.reduction.quotes[a.quotesMethod],
    followup: a.followup === 'crm' ? [0.15, 0.3] : s.reduction.followup,
    information: s.reduction.information.map((r) => r * crmFactor),
    admin: s.reduction.admin,
  };

  let areas = AREAS.map((id) => ({
    id,
    now: round1(now[id]),
    low: now[id] * red[id][0],
    high: now[id] * red[id][1],
  }));

  // Tope de prudencia: nunca prometer más que una fracción razonable de las horas de oficina
  const cap = a.office * s.officeHoursWeek * s.maxShareOfOffice;
  const rawHigh = areas.reduce((t, x) => t + x.high, 0);
  const capped = rawHigh > cap && rawHigh > 0;
  if (capped) {
    const k = cap / rawHigh;
    areas = areas.map((x) => ({ ...x, low: x.low * k, high: x.high * k }));
  }
  areas = areas.map((x) => ({ ...x, low: round1(x.low), high: round1(x.high) }));

  const weekLow = round1(areas.reduce((t, x) => t + x.low, 0));
  const weekHigh = round1(areas.reduce((t, x) => t + x.high, 0));
  const yearLow = Math.round(weekLow * s.weeks);
  const yearHigh = Math.round(weekHigh * s.weeks);

  const scores = maturity(a);
  const opportunities = areas.filter((x) => x.high > 0.05).sort((x, y) => y.high - x.high).map((x) => x.id);
  const unfollowed = Math.round(a.quotes * (1 - s.followupShare[a.followup]));

  return {
    answers: a,
    assumptions: s,
    areas,
    week: { low: weekLow, high: weekHigh },
    year: { low: yearLow, high: yearHigh },
    cost: { low: Math.round(yearLow * s.hourlyCost), high: Math.round(yearHigh * s.hourlyCost) },
    fte: { low: round1(yearLow / (s.officeHoursWeek * s.weeks)), high: round1(yearHigh / (s.officeHoursWeek * s.weeks)) },
    capped,
    unfollowedQuotesWeek: unfollowed,
    scores,
    level: levelOf(scores.overall),
    opportunities,
    integrations: integrations(a),
    priorities: opportunities.slice(0, 3),
  };
}

/** Puntuación de madurez por dimensión, de 0 (todo manual) a 100 (bien conectado). */
export function maturity(a) {
  const nCh = a.channels.length;
  const requests = clamp100(100 - Math.max(0, nCh - 1) * 15 - (a.requests > 50 ? 20 : a.requests > 15 ? 10 : 0) - (a.channels.includes('whatsapp') ? 10 : 0));
  const quotes = { software: 85, spreadsheet: 55, manual: 25, none: 40 }[a.quotesMethod];
  const followup = { crm: 85, spreadsheet: 55, memory: 25, none: 10 }[a.followup];
  const information = clamp100({ full: 85, partial: 65, basic: 45, none: 30 }[a.crm] - Math.min(30, a.excelHours * 2));
  const admin = clamp100(90 - a.adminTasks.length * 12);
  const overall = Math.round((requests + quotes + followup + information + admin) / 5);
  return { requests, quotes, followup, information, admin, overall };
}
const clamp100 = (n) => Math.max(0, Math.min(100, Math.round(n)));

export function levelOf(score) {
  if (score < 35) return 'manual';
  if (score < 55) return 'partial';
  if (score < 75) return 'connected';
  return 'advanced';
}

/**
 * Integraciones sugeridas a partir de las herramientas que la empresa ya usa.
 * Devuelve identificadores; los textos están en el contenido de cada idioma.
 */
export function integrations(a) {
  const t = new Set(a.tools);
  const ch = new Set(a.channels);
  const mail = t.has('gmail') || t.has('outlook') || ch.has('email');
  const sheet = t.has('excel') || t.has('sheets');
  const out = [];
  if ((t.has('whatsapp') || ch.has('whatsapp')) && (sheet || t.has('erp') || t.has('crm'))) out.push('whatsapp-register');
  if (mail && (sheet || t.has('crm'))) out.push('email-register');
  if (sheet && a.quotesMethod !== 'software') out.push('quotes-from-sheet');
  if (a.followup !== 'crm' && a.quotes > 0) out.push('followup-reminders');
  if (t.has('erp') && (sheet || t.has('crm'))) out.push('erp-sync');
  if (t.has('invoicing') && sheet) out.push('invoicing-sync');
  if (t.has('calendar') && (t.has('crm') || sheet)) out.push('calendar-tasks');
  if (t.has('drive') && mail) out.push('documents-classify');
  if (ch.has('web')) out.push('webform-intake');
  if (!out.length) out.push('single-register');
  return out.slice(0, 5);
}

/** Resumen en texto plano para adjuntar a la solicitud de informe (lo lee una persona). */
export function summaryText(r, labels = {}) {
  const L = (k) => labels[k] || k;
  const lines = [
    `Horas/semana liberables (estimación): ${r.week.low}–${r.week.high}`,
    `Horas/año: ${r.year.low}–${r.year.high} (${r.assumptions.weeks} semanas)`,
    `Coste/año a ${r.assumptions.hourlyCost} €/h: ${r.cost.low}–${r.cost.high} €`,
    `Madurez global: ${r.scores.overall}/100 (${r.level})`,
    'Por área: ' + r.areas.map((x) => `${L(x.id)} ${x.low}–${x.high} h/sem (hoy ${x.now})`).join(' · '),
    'Prioridades: ' + r.priorities.map(L).join(', '),
    'Integraciones: ' + r.integrations.join(', '),
    'Respuestas: ' + JSON.stringify(r.answers),
    'Supuestos: ' + JSON.stringify({ weeks: r.assumptions.weeks, hourlyCost: r.assumptions.hourlyCost, minPerRequest: r.assumptions.minPerRequest, minPerQuote: r.assumptions.minPerQuote[r.answers.quotesMethod], minPerFollowup: r.assumptions.minPerFollowup, adminTaskHours: r.assumptions.adminTaskHours }),
  ];
  if (r.capped) lines.push('Aplicado tope de prudencia sobre horas de oficina.');
  return lines.join('\n');
}
