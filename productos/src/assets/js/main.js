// src/assets/js/main.js — Engrana Productos: demos, formularios, tracking, herramienta enlaces
(function() {
  'use strict';

  const TRACK_ENDPOINT = '/.netlify/functions/track-event';
  const LANG = document.documentElement.lang || 'es';
  const PRODUCT_ID = window.PRODUCT_ID || null;
  const DEMO_CONFIG = window.DEMO_CONFIG || {};
  const TEXTOS = window.TEXTOS || {};
  const PRODUCTOS_UI = window.PRODUCTOS_UI || [];
  const PLANTILLAS = window.PLANTILLAS || { es: {}, en: {}, de: {} };
  const COPIAR_TXT = window.COPIAR_TXT || 'Copiar';
  const COPIADO_TXT = window.COPIADO_TXT || '✓ Copiado';
  const COPIAR_FILA_TXT = window.COPIAR_FILA_TXT || 'Copiar fila para seguimiento';
  const REF_TXT = window.REF_TXT || 'Ref. generado';
  let refCode = null;
  let businessName = null;
  let ownerAlertMsg = null;
  let ultimo = null; // { fecha, nombre, prodName, idioma, ref, full }

  function $(sel, ctx = document) { return ctx.querySelector(sel); }
  function $$(sel, ctx = document) { return Array.from(ctx.querySelectorAll(sel)); }
  function esc(html) { return String(html).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#039;'); }
  function track(evento, detalle = '') {
    if (!navigator.onLine) return;
    const payload = { evento, producto: PRODUCT_ID, ref: refCode, idioma: LANG, detalle: String(detalle) };
    fetch(TRACK_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), keepalive: true }).catch(() => {});
  }
  function getParams() {
    const url = new URL(window.location.href);
    return { ref: url.searchParams.get('ref'), n: url.searchParams.get('n'), producto: url.searchParams.get('producto') };
  }
  function setRefInForms(ref) { $$('input[name="ref"]').forEach(inp => inp.value = ref); }
  function showBusinessName(name) { $$('[data-business-name]').forEach(el => el.textContent = name); }
  function fmt(n, locale) { return new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(n); }
  function fmtDec(n, locale) { return new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 }).format(n); }
  const LOCALE = { es: 'es-ES', en: 'en-GB', de: 'de-DE' }[LANG] || 'es-ES';

  function initCommon() {
    const params = getParams();
    refCode = params.ref;
    businessName = params.n;
    if (refCode) { sessionStorage.setItem('engrana_ref', refCode); }
    else { refCode = sessionStorage.getItem('engrana_ref'); }
    if (PRODUCT_ID) track('page_view');
    if (refCode) setRefInForms(refCode);
    if (businessName) showBusinessName(businessName);

    if (params.producto) { $$('select[name="producto"]').forEach(sel => { sel.value = params.producto; }); }

    $$('.cta-group a[data-product]').forEach(a => a.addEventListener('click', () => track('cta_click', a.classList.contains('btn--primary') ? 'cta:contratar' : a.classList.contains('btn--secondary') ? 'cta:llamada' : 'cta:whatsapp')));

    const modal = $('#waitlist-modal');
    if (modal) {
      $$('.waitlist-btn').forEach(btn => btn.addEventListener('click', () => { $('#modal-producto').value = btn.dataset.product; $('#wl-ref').value = refCode || ''; modal.showModal(); }));
      $('.modal-close', modal).addEventListener('click', () => modal.close());
      modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
    }

    $$('.netlify-form').forEach(form => {
      form.addEventListener('submit', async e => {
        e.preventDefault();
        const status = $('.form-status', form);
        const btn = $('button[type="submit"]', form);
        const original = btn.textContent;
        btn.disabled = true; btn.textContent = TEXTOS.enviando || 'Enviando…'; status.textContent = '';
        const data = new FormData(form);
        if (refCode && !data.has('ref')) data.append('ref', refCode);
        try {
          const resp = await fetch('/', { method: 'POST', body: new URLSearchParams(data), headers: { 'Accept': 'application/json' } });
          if (resp.ok) {
            track('form_submit', `form:${form.name}`);
            if (form.closest('dialog')) { status.textContent = TEXTOS.enviado || 'Enviado correctamente'; btn.disabled = true; }
            else { window.location.href = `/${LANG}/gracias/`; }
          } else { throw new Error('Error ' + resp.status); }
        } catch { status.textContent = TEXTOS.error || 'Ha ocurrido un error. Inténtalo de nuevo.'; btn.disabled = false; btn.textContent = original; }
      });
    });

    $$('video').forEach(v => v.addEventListener('play', () => track('video_play'), { once: true }));
  }

  // ─── CONCIERGE ────────────────────────────────────────────────────
  function initConciergeDemo() {
    const root = $('#demo-root-concierge'); if (!root) return;
    const cfg = DEMO_CONFIG;
    const preguntas = cfg.preguntasEjemplo?.[LANG] || cfg.preguntasEjemplo?.es || [];
    const ui = cfg.textosUI?.[LANG] || cfg.textosUI?.es || {};
    const respuestas = cfg.respuestas?.[LANG] || cfg.respuestas?.es || {};
    const delicados = ['reembolso','cancelación','queja','precio','refund','cancellation','complaint','price','stornierung','beschwerde','preis'];
    let history = [];

    function render() {
      root.innerHTML = `
        <div class="demo-root-wrap">
          <div class="chat-wrap">
            <div class="chat-header"><span class="chat-avatar">🏠</span><div><strong>${esc(cfg.fincaDemo?.[LANG] || cfg.fincaDemo?.es || 'Finca Demo')}</strong><br><small>${esc(TEXTOS.demoAviso)}</small></div></div>
            <div class="chat-msgs" id="chat-msgs" role="log" aria-live="polite">${history.map(h => `<div class="msg ${h.from}">${esc(h.text)}</div>`).join('')}</div>
            <div class="chat-suggestions" id="chat-suggs" role="group" aria-label="${esc(ui.tituloChat || 'Preguntas frecuentes')}">${preguntas.map((q,i) => `<button type="button" class="sugg-btn" data-idx="${i}">${esc(q)}</button>`).join('')}</div>
            <form class="chat-input" id="chat-form"><input type="text" id="chat-input" placeholder="${esc(ui.placeholder)}" autocomplete="off"><button type="submit" class="btn btn--primary" aria-label="${esc(ui.botEnviar)}">➤</button></form>
          </div>
          <aside class="owner-panel ${ownerAlertMsg ? '' : 'hidden'}" id="owner-panel" role="complementary" aria-label="${esc(ui.panelTitulo)}">
            <div class="owner-header"><span class="owner-avatar">📱</span><strong>${esc(ui.panelTitulo)}</strong></div>
            <div class="owner-alert" id="owner-alert"></div>
            <p class="owner-note">${esc(ui.panelNota)}</p>
          </aside>
        </div>`;
      // textContent para evitar XSS
      if (ownerAlertMsg) $('#owner-alert', root).textContent = ownerAlertMsg;
      $$('.sugg-btn', root).forEach(b => b.addEventListener('click', () => send(preguntas[+b.dataset.idx], +b.dataset.idx)));
      $('#chat-form', root).addEventListener('submit', e => { e.preventDefault(); const t = $('#chat-input', root).value.trim(); if (t) send(t, 'libre'); });
    }
    function send(text, idx) {
      history.push({ from: 'user', text }); track('demo_interact', `q:${idx}`);
      const lower = text.toLowerCase();
      const esDelicado = delicados.some(d => lower.includes(d));
      const resp = respuestas[text];
      if (resp && !esDelicado) { history.push({ from: 'bot', text: resp }); }
      else {
        history.push({ from: 'bot', text: ui.sinRespuesta || 'Lo siento, no tengo esa información. Se lo paso a la persona encargada.' });
        ownerAlertMsg = (ui.nuevaConsulta || 'Nueva consulta de "{nombre}": "{pregunta}"').replace('{nombre}', businessName || 'visitante').replace('{pregunta}', text);
      }
      render(); scrollBottom();
    }
    function scrollBottom() { const msgs = $('#chat-msgs'); if (msgs) msgs.scrollTop = msgs.scrollHeight; }
    render();
  }

  // ─── SIMULADOR ────────────────────────────────────────────────────
  function initSimuladorDemo() {
    const root = $('#demo-root-simulador'); if (!root) return;
    const cfg = DEMO_CONFIG;
    const temporadas = cfg.temporadas || {};
    const precios = cfg.preciosBase || {};
    const ui = cfg.textosUI?.[LANG] || cfg.textosUI?.es || {};
    let state = { fecha: null, invitados: 100, temporada: 'media', ceremonia: true, menu: true, barraHoras: 4, habitaciones: 0, extras: {} };

    function calc() {
      const t = temporadas[state.temporada] || { factor: 1, meses: [] };
      let total = 0; const desglose = [];
      if (state.ceremonia) { const c = precios.ceremonia || 0; total += c; desglose.push({ label: ui.ceremonia, valor: c }); }
      if (state.menu) { const m = (precios.menuPorPersona || 0) * state.invitados; total += m; desglose.push({ label: `${ui.menu} (${state.invitados})`, valor: m }); }
      if (state.barraHoras > 0) { 
  const precio = precios.barraLibrePorInvitadoHora || 0; 
  const b = precio * state.invitados * state.barraHoras; 
  total += b; 
  desglose.push({ label: `${ui.barraHoras} (${state.invitados} × ${state.barraHoras}h)`, valor: b }); 
}
      if (state.habitaciones > 0) { const a = (precios.alojamientoPorHabitacion || 0) * state.habitaciones; total += a; desglose.push({ label: `${ui.habitaciones} (${state.habitaciones})`, valor: a }); }
      for (const [k, v] of Object.entries(state.extras)) { if (v && precios.extras?.[k]) { const val = precios.extras[k]; total += val; desglose.push({ label: ui.extrasLabels?.[k] || k.charAt(0).toUpperCase()+k.slice(1), valor: val }); } }
      const conFactor = Math.round(total * t.factor);
      const porInv = state.invitados ? Math.round(conFactor / state.invitados) : 0;
      return { total: conFactor, porInv, desglose, factor: t.factor };
    }

    function render() {
      const c = calc();
      const seasonLabels = { baja: ui.temporadaBaja, media: ui.temporadaMedia, alta: ui.temporadaAlta };
      const seasonOpts = Object.entries(temporadas).map(([k,v]) => `<option value="${k}" ${k===state.temporada?'selected':''}>${esc(seasonLabels[k] || k)}</option>`).join('');
      const extraOpts = Object.keys(precios.extras||{}).map(k => `<label><input type="checkbox" class="sim-ext" data-key="${k}" ${state.extras[k]?'checked':''}> ${esc(ui.extrasLabels?.[k] || k.charAt(0).toUpperCase()+k.slice(1))}</label>`).join('');
      root.innerHTML = `
        <div class="simulador-wrap">
          <form id="sim-form" class="sim-form">
            <div class="form-grid">
              <div class="form-row"><label for="sim-fecha">${esc(ui.fecha)}</label><input type="date" id="sim-fecha" value="${state.fecha || ''}"></div>
              <div class="form-row"><label for="sim-inv">${esc(ui.invitados)}</label><input type="number" id="sim-inv" min="2" max="500" value="${state.invitados}"></div>
              <div class="form-row"><label for="sim-temp">${esc(ui.temporada)}</label><select id="sim-temp">${seasonOpts}</select></div>
              <fieldset class="form-row checks"><legend>${esc(ui.servicios)}</legend><label><input type="checkbox" id="sim-cer" ${state.ceremonia?'checked':''}> ${esc(ui.ceremonia)}</label><label><input type="checkbox" id="sim-men" ${state.menu?'checked':''}> ${esc(ui.menu)}</label></fieldset>
              <div class="form-row"><label for="sim-bar">${esc(ui.barraHoras)}</label><input type="number" id="sim-bar" min="0" max="8" value="${state.barraHoras}"></div>
              <div class="form-row"><label for="sim-hab">${esc(ui.habitaciones)}</label><input type="number" id="sim-hab" min="0" max="20" value="${state.habitaciones}"></div>
              <fieldset class="form-row checks"><legend>${esc(ui.extras)}</legend>${extraOpts}</fieldset>
            </div>
          </form>
          <div class="sim-result">
            <h3>${esc(ui.desglose)}</h3>
            <ul class="sim-desglose">${c.desglose.map(d => `<li><span>${esc(d.label)}</span><strong>${fmt(d.valor, LOCALE)}</strong></li>`).join('')}</ul>
            <p class="sim-total"><strong>${esc(ui.total)}: ${fmt(c.total, LOCALE)}</strong> · ${esc(ui.porInvitado)}: ${fmt(c.porInv, LOCALE)}</p>
            <p class="demo-aviso">${esc(cfg.avisos?.[LANG] || cfg.avisos?.es || '')}</p>
            <div class="sim-actions"><button type="button" class="btn btn--secondary" id="sim-print">${esc(ui.imprimir)}</button><button type="button" class="btn btn--outline" id="sim-send">${esc(ui.enviarDemo)}</button></div>
            <p class="sim-status" id="sim-status" aria-live="polite"></p>
          </div>
        </div>`;
      $('#sim-form', root).addEventListener('input', e => {
        const id = e.target.id, val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        if (id === 'sim-fecha') { state.fecha = val; const mes = new Date(val).getMonth()+1; for (const [k,v] of Object.entries(temporadas)) if (v.meses.includes(mes)) { state.temporada = k; break; } }
        else if (id === 'sim-inv') state.invitados = parseInt(val) || 0;
        else if (id === 'sim-temp') state.temporada = val;
        else if (id === 'sim-cer') state.ceremonia = val;
        else if (id === 'sim-men') state.menu = val;
        else if (id === 'sim-bar') state.barraHoras = parseInt(val) || 0;
        else if (id === 'sim-hab') state.habitaciones = parseInt(val) || 0;
        else if (e.target.classList.contains('sim-ext')) { state.extras[e.target.dataset.key] = val; track('demo_interact', `extra:${e.target.dataset.key}`); }
        render(); if (id) track('demo_interact', `campo:${id}`);
      });
      $('#sim-print', root).addEventListener('click', () => { track('demo_interact', 'print'); window.print(); });
      $('#sim-send', root).addEventListener('click', () => { track('demo_interact', 'enviar'); $('#sim-status', root).textContent = ui.msgEnviado; });
    }
    render();
  }

  // ─── RUTAS ────────────────────────────────────────────────────────
  function initRutasDemo() {
    const root = $('#demo-root-rutas'); if (!root) return;
    const perfiles = DEMO_CONFIG.perfiles || [];
    const ui = DEMO_CONFIG.textosUI?.[LANG] || DEMO_CONFIG.textosUI?.es || {};
    let currentRoute = null;
    let map = null;
    let routeData = null;

    function loadMapLibre() {
      return new Promise((resolve, reject) => {
        if (window.maplibregl) return resolve();
        const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = '/assets/vendor/maplibre-gl.css'; document.head.appendChild(css);
        const script = document.createElement('script'); script.src = '/assets/vendor/maplibre-gl.js'; script.onload = resolve; script.onerror = reject; document.head.appendChild(script);
      });
    }

    async function render() {
      await loadMapLibre();
      root.innerHTML = `
        <div class="rutas-wrap">
          <div class="rutas-sidebar">
            <h3>${esc(ui.eligePerfil)}</h3>
            <div class="perfiles-btns">${perfiles.map(p => `<button type="button" class="perfil-btn ${p.archivo===currentRoute?'active':''}" data-file="${p.archivo}">${esc(p.label[LANG])}</button>`).join('')}</div>
            <div class="ruta-info" id="ruta-info"></div>
            <button type="button" class="btn btn--primary" id="btn-gpx" disabled>${esc(ui.descargar)}</button>
          </div>
          <div class="rutas-map" id="rutas-map"></div>
          <div class="rutas-elevacion" id="rutas-elevacion"></div>
          <p class="demo-aviso" style="grid-column:1/-1">${esc(DEMO_CONFIG.avisos?.[LANG] || DEMO_CONFIG.avisos?.es || '')}</p>
        </div>`;
      $$('.perfil-btn', root).forEach(b => b.addEventListener('click', () => loadRoute(b.dataset.file)));
      $('#btn-gpx', root).addEventListener('click', exportGPX);
      if (perfiles.length) loadRoute(perfiles[0].archivo);
    }

    async function loadRoute(file) {
      currentRoute = file;
      $$('.perfil-btn', root).forEach(b => b.classList.toggle('active', b.dataset.file === file));
      const res = await fetch(`/assets/data/routes/${file}`); if (!res.ok) return;
      routeData = await res.json();
      const puntos = routeData.puntos || [];
      const km = routeData.km || 0;
      const desnivel = routeData.desnivel || 0;
      if (!map) {
        map = new maplibregl.Map({ container: 'rutas-map', style: 'https://tiles.openfreemap.org/styles/liberty', center: puntos[0] ? [puntos[0][0], puntos[0][1]] : [3.1, 39.7], zoom: 10 });
        map.addControl(new maplibregl.NavigationControl(), 'top-right');
        map.on('load', () => { drawRoute(puntos); map.resize(); });
        window.addEventListener('resize', () => map.resize());
      } else { drawRoute(puntos); }
      drawElevation(puntos, km);
      const perf = perfiles.find(p => p.archivo === file);
      $('#ruta-info', root).innerHTML = `<p><strong>${esc(perf?.label[LANG] || file.replace('.json',''))}</strong></p><p>${km} ${esc(ui.km)} · ${desnivel} ${esc(ui.desnivel)}</p><p>${esc(ui.tiempo)}: ${estimateTime(km, desnivel)}</p>`;
      $('#btn-gpx', root).disabled = false;
      track('demo_interact', `perfil:${file}`);
    }

    function drawRoute(puntos) {
      const geojson = { type: 'Feature', geometry: { type: 'LineString', coordinates: puntos.map(p => [p[0], p[1]]) } };
      if (map.getSource('route')) map.getSource('route').setData(geojson);
      else { map.addSource('route', { type: 'geojson', data: geojson }); map.addLayer({ id: 'route-line', type: 'line', source: 'route', paint: { 'line-color': '#103D33', 'line-width': 4, 'line-opacity': 0.8 } }); }
      map.fitBounds(puntos.reduce((b, c) => { b.extend(c); return b; }, new maplibregl.LngLatBounds(puntos[0], puntos[0])), { padding: 50 });
    }

    function drawElevation(puntos, kmTotal) {
      const el = $('#rutas-elevacion'); if (!el) return;
      const elevations = puntos.map(p => p[2] || 0);
      const maxE = Math.max(...elevations); const minE = Math.min(...elevations);
      const w = 600, h = 150, pad = 40;
      const xScale = (w - 2*pad) / Math.max(1, puntos.length - 1);
      const yScale = (h - 2*pad) / (maxE - minE || 1);
      const path = puntos.map((p, i) => `${pad + i*xScale},${h - pad - (p[2]-minE)*yScale}`).join(' ');
      // Ejes y etiquetas
      const xAxis = `<line x1="${pad}" y1="${h-pad}" x2="${w-pad}" y2="${h-pad}" stroke="#999" stroke-width="1"/>`;
      const yAxis = `<line x1="${pad}" y1="${pad}" x2="${pad}" y2="${h-pad}" stroke="#999" stroke-width="1"/>`;
      const kmLeft = `<text x="${pad}" y="${h-pad+20}" font-size="10" fill="#666">0 km</text>`;
      const kmRight = `<text x="${w-pad}" y="${h-pad+20}" text-anchor="end" font-size="10" fill="#666">${esc(kmTotal.toLocaleString(LOCALE, { maximumFractionDigits: 1 }))} km</text>`;
      const altBottom = `<text x="${pad-8}" y="${h-pad+4}" text-anchor="end" font-size="10" fill="#666">${minE}m</text>`;
      const altTop = `<text x="${pad-8}" y="${pad+4}" text-anchor="end" font-size="10" fill="#666">${maxE}m</text>`;
      const xLabel = `<text x="${w/2}" y="${h-6}" text-anchor="middle" font-size="11" fill="#666">${esc(ui.ejeKm)}</text>`;
      const yLabel = `<text x="10" y="${h/2}" text-anchor="middle" font-size="11" fill="#666" transform="rotate(-90,10,${h/2})">${esc(ui.ejeAlt)}</text>`;
      el.innerHTML = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet" aria-label="${esc(ui.perfilAria)}"><defs><linearGradient id="grad" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#E5A52F"/><stop offset="100%" stop-color="#103D33"/></linearGradient></defs>${xAxis}${yAxis}${kmLeft}${kmRight}${altBottom}${altTop}${xLabel}${yLabel}<path d="M${path}" fill="none" stroke="url(#grad)" stroke-width="2"/><path d="M${path} L${w-pad},${h-pad} L${pad},${h-pad} Z" fill="url(#grad)" opacity="0.2"/></svg>`;
    }

    function estimateTime(km, desnivel) {
      const vllano = 22, vsubida = 10;
      const t = km / vllano + desnivel / 1000 / vsubida;
      const h = Math.floor(t); const m = Math.round((t - h) * 60);
      return `${h}h ${m}min`;
    }

    function exportGPX() {
      if (!routeData) return;
      const pts = routeData.puntos || [];
      const gpx = `<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1" creator="Engrana Productos" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>${esc(routeData.id)}</name><trkseg>${pts.map(p => `<trkpt lat="${p[1]}" lon="${p[0]}"><ele>${p[2]}</ele></trkpt>`).join('')}</trkseg></trk></gpx>`;
      const blob = new Blob([gpx], { type: 'application/gpx+xml' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = `${routeData.id}.gpx`; a.click(); URL.revokeObjectURL(url);
      track('demo_interact', 'gpx');
    }

    render();
  }

  // ─── HERRAMIENTA ENLACES ──────────────────────────────────────────
  function initHerramienta() {
    const form = $('#link-gen'); if (!form) return;
    const result = $('#tool-result');
    const urlOut = $('#tool-url');
    const refOut = $('#tool-ref');
    const refLabel = $('#tool-ref-label');
    const qrWrap = $('#tool-qr');
    const copyBtn = $('#tool-copy');
    const dlBtn = $('#tool-download');
    const copyRowBtn = $('#tool-copy-row');
    const msgLinkedin = $('#tool-msg-linkedin');
    const msgInsta = $('#tool-msg-instagram');
    const msgWA = $('#tool-msg-whatsapp');

    form.addEventListener('submit', e => {
      e.preventDefault();
      const nombre = $('#tool-nombre', form).value.trim();
      const productoId = $('#tool-producto', form).value;
      const idioma = $('#tool-idioma', form).value;
      if (!nombre || !productoId) return;
      const prod = PRODUCTOS_UI.find(p => p.id === productoId);
      if (!prod) return;
      const prodName = prod.nombre[idioma] || prod.nombre.es || productoId;
      const sector = prod.sector[idioma] || prod.sector.es || 'negocio';
      const ref = 'E-' + Math.random().toString(36).slice(2, 8).toUpperCase();
      const base = `https://productos.engrana-mallorca.com/${idioma}/${prod.slug[idioma]}/`;
      const full = `${base}?ref=${ref}&n=${encodeURIComponent(nombre)}`;

      if (window.qrcode) {
        const qr = qrcode(0, 'M'); qr.addData(full); qr.make();
        qrWrap.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 2 });
      } else { qrWrap.textContent = 'QR lib no cargada'; }

      urlOut.value = full;
      refOut.value = ref;
      refLabel.textContent = REF_TXT;

      // Plantillas 3 idiomas
      const tpl = PLANTILLAS[idioma] || PLANTILLAS.es || {};
      const fill = (str) => str.replace('{nombre}', nombre).replace('{producto}', prodName).replace('{sector}', sector).replace('{url}', full);
      msgLinkedin.value = fill(tpl.linkedin || '');
      msgInsta.value = fill(tpl.instagram || '');
      msgWA.value = fill(tpl.whatsapp || '');

      // Guarda para botones posteriores
      const fecha = new Date().toISOString().split('T')[0];
      ultimo = { fecha, nombre, prodName, idioma, ref, full };

      result.classList.remove('hidden');
      track('demo_interact', `herramienta:${productoId}`);
    });

    copyBtn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(urlOut.value); copyBtn.textContent = COPIADO_TXT; setTimeout(() => copyBtn.textContent = COPIAR_TXT, 1500); } catch { copyBtn.textContent = 'Error'; }
    });
    dlBtn.addEventListener('click', () => {
      const svg = qrWrap.querySelector('svg');
      if (svg) { const canvas = document.createElement('canvas'); const ctx = canvas.getContext('2d'); const data = new XMLSerializer().serializeToString(svg); const img = new Image(); img.onload = () => { canvas.width = img.width; canvas.height = img.height; ctx.drawImage(img, 0, 0); const a = document.createElement('a'); a.href = canvas.toDataURL('image/png'); a.download = `qr-${ultimo?.ref || 'demo'}.png`; a.click(); }; img.src = 'data:image/svg+xml;base64,' + btoa(data); }
    });
    copyRowBtn.addEventListener('click', async () => {
      if (!ultimo) return;
      const row = `${ultimo.fecha};${ultimo.nombre};${ultimo.prodName};${ultimo.idioma};${ultimo.ref};${ultimo.full}`;
      try { await navigator.clipboard.writeText(row); copyRowBtn.textContent = COPIADO_TXT; setTimeout(() => copyRowBtn.textContent = COPIAR_FILA_TXT, 1500); } catch { copyRowBtn.textContent = 'Error'; }
    });
  }

  // ─── ARRANQUE ──────────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', () => {
    initCommon();
    if (PRODUCT_ID === 'concierge') initConciergeDemo();
    else if (PRODUCT_ID === 'simulador') initSimuladorDemo();
    else if (PRODUCT_ID === 'rutas') initRutasDemo();
    if (document.body.classList.contains('page-tool')) initHerramienta();
  });
})();
