/* =====================================================================
   ENGRANA · interfaz del diagnóstico. El cálculo vive en diag-engine.mjs.
   Las respuestas se quedan en el navegador (sessionStorage) salvo que la
   persona pida el informe completo con el formulario.
   ===================================================================== */
import { compute, summaryText, DEFAULTS } from './diag-engine.mjs';

const box = document.querySelector('[data-diag]');
const dataEl = document.getElementById('diag-data');
if (box && dataEl) init(JSON.parse(dataEl.textContent));

function init(T) {
  const Q = T.questions;
  const R = T.report;
  const locale = { es: 'es-ES', en: 'en-GB', de: 'de-DE' }[T.lang] || 'es-ES';
  const nf = (n, max = 0) => new Intl.NumberFormat(locale, { maximumFractionDigits: max }).format(n);
  const eur = (n) => new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const KEY = 'engrana-diag-v1';
  const requestBox = document.querySelector('[data-diag-request]');
  const requestForm = requestBox && requestBox.querySelector('form');

  let state = { step: -1, answers: {}, over: {} };
  for (const q of Q) state.answers[q.id] = q.type === 'multi' ? [] : q.type === 'range' ? q.def : '';
  try { const saved = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (saved && saved.answers) state = { ...state, ...saved, answers: { ...state.answers, ...saved.answers } }; } catch (e) {}
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };

  const el = (tag, attrs = {}, html = '') => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v); if (html) n.innerHTML = html; return n; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const focusTop = () => { const f = box.querySelector('[data-focus]'); if (f) f.focus({ preventScroll: true }); const top = box.getBoundingClientRect().top + window.scrollY - 100; if (window.scrollY > top) window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' }); };

  function render() {
    box.innerHTML = '';
    if (requestBox) requestBox.hidden = state.step < Q.length;
    if (state.step < 0) return renderIntro();
    if (state.step >= Q.length) return renderReport();
    renderQuestion(Q[state.step]);
  }

  function renderIntro() {
    const wrap = el('div', { class: 'diag-intro', tabindex: '-1', 'data-focus': '' });
    wrap.innerHTML = `<p class="diag-step-label">${esc(T.step.replace('{n}', 1).replace('{t}', Q.length))}</p><p class="lead">${esc(T.privacyNote)}</p>`;
    const go = el('button', { type: 'button', class: 'btn btn-gold btn-lg' }, `<span>${esc(T.start)}</span><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
    go.addEventListener('click', () => { state.step = 0; save(); render(); focusTop(); });
    wrap.appendChild(go);
    box.appendChild(wrap);
  }

  function renderQuestion(q) {
    const i = state.step;
    const prog = el('div', { class: 'diag-progress', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(Q.length), 'aria-valuenow': String(i + 1), 'aria-label': T.step.replace('{n}', i + 1).replace('{t}', Q.length) });
    prog.innerHTML = '<span></span>';
    box.appendChild(prog);
    requestAnimationFrame(() => { prog.firstChild.style.width = ((i + 1) / Q.length) * 100 + '%'; });
    box.appendChild(el('p', { class: 'diag-step-label' }, esc(T.step.replace('{n}', i + 1).replace('{t}', Q.length))));

    const form = el('form', { class: 'diag-form', novalidate: '' });
    const fs = el('fieldset', { class: 'diag-q', tabindex: '-1', 'data-focus': '' });
    fs.appendChild(el('legend', {}, esc(q.title)));
    if (q.help || q.type === 'multi') fs.appendChild(el('p', { class: 'diag-help' }, esc(q.help || T.multi)));
    const val = state.answers[q.id];

    if (q.type === 'single' || q.type === 'multi') {
      const opts = el('div', { class: 'diag-opts' });
      q.options.forEach(([v, label], k) => {
        const id = `q-${q.id}-${k}`;
        const checked = q.type === 'multi' ? val.includes(v) : val === v;
        const lab = el('label', { class: 'diag-opt', for: id });
        lab.innerHTML = `<input id="${id}" type="${q.type === 'multi' ? 'checkbox' : 'radio'}" name="${q.id}" value="${esc(v)}"${checked ? ' checked' : ''}><span>${esc(label)}</span>`;
        opts.appendChild(lab);
      });
      opts.addEventListener('change', () => {
        if (q.type === 'multi') state.answers[q.id] = [...opts.querySelectorAll('input:checked')].map((x) => x.value);
        else { state.answers[q.id] = (opts.querySelector('input:checked') || {}).value || ''; }
        save();
        const err = form.querySelector('.diag-err'); if (err) err.remove();
      });
      fs.appendChild(opts);
    } else {
      const wrap = el('div', { class: 'diag-range' });
      const out = el('output', { for: `r-${q.id}`, 'aria-live': 'polite' });
      const setOut = (v) => { out.innerHTML = `${nf(v)}<small>${esc(q.unit || '')}</small>`; };
      const range = el('input', { type: 'range', id: `r-${q.id}`, min: q.min, max: q.max, step: q.step, value: val, 'aria-label': q.title });
      const num = el('input', { type: 'number', min: q.min, max: q.max * 5, step: q.step, value: val, inputmode: 'numeric', id: `n-${q.id}` });
      const numWrap = el('label', { class: 'diag-range-num', for: `n-${q.id}` });
      numWrap.append(num, document.createTextNode(q.unit || ''));
      range.addEventListener('input', () => { num.value = range.value; state.answers[q.id] = Number(range.value); setOut(range.value); save(); });
      num.addEventListener('input', () => { const v = Math.max(q.min, Number(num.value) || 0); range.value = Math.min(q.max, v); state.answers[q.id] = v; setOut(v); save(); });
      setOut(val);
      wrap.append(out, range, numWrap);
      fs.appendChild(wrap);
    }
    form.appendChild(fs);

    const navb = el('div', { class: 'diag-nav' });
    const back = el('button', { type: 'button', class: 'btn btn-ghost' }, esc(T.back));
    back.addEventListener('click', () => { state.step -= 1; save(); render(); focusTop(); });
    const last = i === Q.length - 1;
    const next = el('button', { type: 'submit', class: 'btn btn-gold' }, `<span>${esc(last ? T.see : T.next)}</span><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
    navb.append(back, next);
    form.appendChild(navb);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (q.type === 'single' && !state.answers[q.id]) {
        if (!form.querySelector('.diag-err')) { const p = el('p', { class: 'diag-err', role: 'alert' }, esc(document.querySelector('form[data-form]')?.getAttribute('data-msg-required') || '')); fs.appendChild(p); }
        const first = fs.querySelector('input'); if (first) first.focus();
        return;
      }
      state.step += 1; save(); render(); focusTop();
      if (state.step === Q.length && window.engranaTrack) window.engranaTrack('diagnostic_complete', { idioma: T.lang });
    });
    box.appendChild(form);
  }

  function renderReport() {
    const r0 = compute(state.answers, state.over);
    const s = r0.assumptions;
    const aVal = { weeks: s.weeks, hourlyCost: s.hourlyCost, minPerRequest: s.minPerRequest, minPerQuote: s.minPerQuote[r0.answers.quotesMethod], minPerFollowup: s.minPerFollowup, adminTaskHours: s.adminTaskHours };
    const wrap = el('div', { class: 'report' });
    wrap.innerHTML = `
      <div class="rep-head" tabindex="-1" data-focus>
        <div><p class="eyebrow">${esc(R.title)}</p><p class="rep-sub">${esc(R.lead)}</p>
          <p class="rep-big" data-r="week"></p><p class="rep-sub">${esc(R.perWeek)}</p></div>
        <div class="rep-kpis"><div class="rep-kpi"><strong data-r="year"></strong><span>${esc(R.perYear)}</span></div>
          <div class="rep-kpi"><strong data-r="cost"></strong><span>${esc(R.costTail)}</span></div>
          <p class="bar-text" data-r="fte"></p></div>
      </div>
      <p class="rep-disclaimer" data-r="capped" hidden>${esc(R.capped)}</p>
      <section class="rep-sec"><h3>${esc(R.areasTitle)}</h3><div class="bars" data-r="areas"></div><p class="bar-text" data-r="unfollowed"></p></section>
      <section class="rep-sec"><h3>${esc(R.scoresTitle)}</h3><div class="scores" data-r="scores"></div></section>
      <section class="rep-sec"><h3>${esc(R.prioritiesTitle)}</h3><ol class="prio" data-r="prio"></ol></section>
      <section class="rep-sec"><h3>${esc(R.integrationsTitle)}</h3><ul class="integ" data-r="integ"></ul></section>
      <section class="rep-sec"><h3>${esc(R.assumptionsTitle)}</h3><p class="bar-text">${esc(R.assumptionsText)}</p>
        <div class="assump">${Object.keys(aVal).map((k) => `<label>${esc(R.a[k])}<input type="number" inputmode="decimal" step="any" min="0" data-a="${k}" value="${aVal[k]}"></label>`).join('')}</div>
        <details class="rep-formula"><summary>${esc(R.formula)}</summary><p>${esc(R.formulaText)}</p></details></section>
      <p class="rep-disclaimer">${esc(R.disclaimer)}</p>
      <div class="rep-actions"><button type="button" class="btn btn-line-dark" data-print>${esc(R.print)}</button><button type="button" class="btn btn-ghost" data-edit>${esc(R.edit)}</button><button type="button" class="btn btn-ghost" data-restart>${esc(T.restart)}</button></div>`;
    box.appendChild(wrap);

    const $ = (k) => wrap.querySelector(`[data-r="${k}"]`);
    function update() {
      const r = compute(state.answers, state.over);
      const range = (a, b, fmt = nf) => (a === b ? fmt(a) : `${fmt(a)}–${fmt(b)}`);
      $('week').innerHTML = `${range(r.week.low, r.week.high, (n) => nf(n, 1))}<small>${esc(T.unitWeek)}</small>`;
      $('year').textContent = range(r.year.low, r.year.high);
      $('cost').textContent = range(r.cost.low, r.cost.high, eur);
      $('fte').textContent = R.fte.replace('{low}', nf(r.fte.low, 1)).replace('{high}', nf(r.fte.high, 1));
      $('capped').hidden = !r.capped;
      const maxNow = Math.max(1, ...r.areas.map((a) => a.now));
      $('areas').innerHTML = r.areas.map((a) => `<div class="bar-row"><div class="bar-label"><span>${esc(T.areas[a.id])}</span><span>${nf(a.low, 1)}–${nf(a.high, 1)} ${esc(T.unitWeek)} · ${esc(R.now)} ${nf(a.now, 1)}</span></div>
        <div class="bar" aria-hidden="true"><i class="b-high" style="width:${(a.high / maxNow) * 100}%"></i><i class="b-low" style="width:${(a.low / maxNow) * 100}%"></i></div></div>`).join('');
      $('unfollowed').textContent = r.unfollowedQuotesWeek > 0 ? R.unfollowed.replace('{n}', nf(r.unfollowedQuotesWeek)) : '';
      const dims = ['requests', 'quotes', 'followup', 'information', 'admin'];
      $('scores').innerHTML = `<div class="score score-overall"><strong>${r.scores.overall}<small>/100</small></strong><span>${esc(R.overall)} · ${esc(R.levels[r.level])}</span></div>` +
        dims.map((k) => `<div class="score"><strong>${r.scores[k]}</strong><span>${esc(T.dims[k])}</span><div class="score-meter" aria-hidden="true"><i style="width:${r.scores[k]}%"></i></div></div>`).join('');
      $('prio').innerHTML = r.priorities.length ? r.priorities.map((k) => `<li><div><strong>${esc(T.areas[k])}</strong><span>${esc(T.areaText[k])}</span></div></li>`).join('') : `<li><div><strong>${esc(T.integrations['single-register'])}</strong></div></li>`;
      $('integ').innerHTML = r.integrations.map((k) => `<li>${esc(T.integrations[k] || k)}</li>`).join('');
      if (requestForm) {
        const inf = requestForm.querySelector('[name="informe"]');
        const labels = { ...T.areas };
        const answersText = Q.map((q) => {
          const v = r.answers[q.id];
          const lab = (x) => (q.options ? (q.options.find((o) => o[0] === x) || [x, x])[1] : x);
          return `${q.title} → ${Array.isArray(v) ? v.map(lab).join(', ') || '—' : lab(v)}`;
        }).join('\n');
        if (inf) inf.value = (summaryText(r, labels) + '\n\n' + answersText).slice(0, 4800);
      }
    }
    update();
    wrap.querySelectorAll('[data-a]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const v = inp.value === '' ? undefined : Number(inp.value);
        if (v === undefined || Number.isFinite(v)) { state.over[inp.getAttribute('data-a')] = v; save(); update(); }
      });
    });
    wrap.querySelector('[data-print]').addEventListener('click', () => window.print());
    wrap.querySelector('[data-edit]').addEventListener('click', () => { state.step = 0; save(); render(); focusTop(); });
    wrap.querySelector('[data-restart]').addEventListener('click', () => {
      state = { step: -1, answers: {}, over: {} };
      for (const q of Q) state.answers[q.id] = q.type === 'multi' ? [] : q.type === 'range' ? q.def : '';
      save(); render(); focusTop();
    });
  }

  render();
}
export { DEFAULTS };
