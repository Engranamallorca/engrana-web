// src/assets/js/main.js — Engrana Productos: demos, formularios, tracking, herramienta enlaces
(function() {
  'use strict';

  // ─── CONFIG & ESTADO ──────────────────────────────────────────────
  const TRACK_ENDPOINT = (window.AJUSTES && window.AJUSTES.tracking?.endpoint) || '/.netlify/functions/track-event';
  const LANG = document.documentElement.lang || 'es';
  const PRODUCT_ID = window.PRODUCT_ID || null;
  const DEMO_CONFIG = window.DEMO_CONFIG || {};
  let refCode = null;
  let businessName = null;

  // ─── UTILIDADES ───────────────────────────────────────────────────
  function $(sel, ctx = document) { return ctx.querySelector(sel); }
  function $$(sel, ctx = document) { return Array.from(ctx.querySelectorAll(sel)); }
  function track(evento, extra = {}) {
    if (!navigator.onLine) return;
    const payload = { evento, producto: PRODUCT_ID, ref: refCode, idioma: LANG, ...extra, ts: Date.now() };
    fetch(TRACK_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), keepalive: true }).catch(() => {});
  }
  function getParams() {
    const url = new URL(window.location.href);
    return { ref: url.searchParams.get('ref'), n: url.searchParams.get('n'), producto: url.searchParams.get('producto') };
  }
  function setRefInForms(ref) {
    $$('input[name="ref"]').forEach(inp => inp.value = ref);
  }
  function showBusinessName(name) {
    $$('[data-business-name]').forEach(el => el.textContent = name);
  }
  function formatEUR(n) { return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(n).replace('€', '').trim() + ' €'; }
  function formatEURDec(n) { return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 }).format(n); }

  // ─── INICIALIZACIÓN COMÚN ─────────────────────────────────────────
  function initCommon() {
    const params = getParams();
    refCode = params.ref;
    businessName = params.n;
    if (refCode) { sessionStorage.setItem('engrana_ref', refCode); track('page_view'); }
    else { refCode = sessionStorage.getItem('engrana_ref'); }
    if (refCode) setRefInForms(refCode);
    if (businessName) showBusinessName(businessName);

    // Preselección select producto en alta/llamada
    if (params.producto) {
      $$('select[name="producto"]').forEach(sel => { sel.value = params.producto; });
    }

    // Botones CTA tracking
    $$('.cta-group a[data-product]').forEach(a => {
      a.addEventListener('click', () => track('cta_click', { cta: a.classList.contains('btn--primary') ? 'contratar' : a.classList.contains('btn--secondary') ? 'llamada' : 'whatsapp', product: a.dataset.product }));
    });

    // Modal Próximamente
    const modal = $('#waitlist-modal');
    if (modal) {
      $$('.waitlist-btn').forEach(btn => btn.addEventListener('click', () => {
        $('#modal-producto').value = btn.dataset.product;
        $('#wl-ref').value = refCode || '';
        modal.showModal();
      }));
      $('.modal-close', modal).addEventListener('click', () => modal.close());
      modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
    }

    // Envío formularios con fetch
    $$('.netlify-form').forEach(form => {
      form.addEventListener('submit', async e => {
        e.preventDefault();
        const status = $('.form-status', form);
        const btn = $('button[type="submit"]', form);
        const original = btn.textContent;
        btn.disabled = true; btn.textContent = textosComunes.enviando; status.textContent = '';
        const data = new FormData(form);
        // Añadir ref si no está
        if (refCode && !data.has('ref')) data.append('ref', refCode);
        try {
          const resp = await fetch(form.action, { method: 'POST', body: new URLSearchParams(data), headers: { 'Accept': 'application/json' } });
          if (resp.ok || resp.redirected) {
            track('form_submit', { form: form.name, product: data.get('producto') || data.get('producto_interes') });
            window.location.href = resp.url || `/${LANG}/gracias/`;
          } else { throw new Error('Error ' + resp.status); }
        } catch (err) { status.textContent = textosComunes.error; btn.disabled = false; btn.textContent = original; }
      });
    });

    // Tracking vídeo
    $$('video').forEach(v => v.addEventListener('play', () => track('video_play', { product: PRODUCT_ID }), { once: true }));
  }

  // ─── DEMO CONCIERGE ───────────────────────────────────────────────
  function initConciergeDemo() {
    const root = $('#demo-root-concierge'); if (!root) return;
    const config = DEMO_CONFIG;
    const preguntas = config.preguntasEjemplo?.[LANG] || config.preguntasEjemplo?.es || [];
    const idiomasChat = config.idiomasChat || ['es'];
    const finca = config.fincaDemo?.[LANG] || config.fincaDemo?.es || 'Finca Demo';
    const respuestas = {
      es: { 'Desayuno': 'Sirvimos desayuno de 8:00 a 10:30 en la terraza. Incluye pan, bollería, fruta, café, té y zumo.', 'Piscina': 'Abierta de 10:00 a 20:00. Toallas en la recepción. No hay socorrista.', 'WiFi': 'Red: Finca_Son_Oliver_Guest / Clave: oliver2024', 'Salida': 'Hasta las 11:00. Si necesitas late check-out, avísanos la víspera.', 'Taxi aeropuerto': 'Llamamos nosotros. Sale unos 90 €, 45 min. ¿Te reservo uno?', 'Farmacia': 'Farmacia central de Muro, 3 km. Abre hasta 21:00. Guardia: 600 000 000.', 'Pan sin gluten': 'Panadería "El Forn" en Muro (abre 7:30). Tienen pan, magdalenas y empanadas sin gluten.', 'Rutas bici': 'Tenemos mapas de 30, 50 y 80 km. La llana por la bahía es ideal para familias.', 'Playa': 'Playa de Muro a 5 min en coche. Arena fina, agua poco profunda. Alquiler de hamacas.', 'Cena': 'Cocinamos bajo pedido (24 h antes). Menú mallorquín 35 €/pax. ¿Te paso la carta?' },
      en: { 'Breakfast': 'Served 8–10:30 on the terrace. Bread, pastries, fruit, coffee, tea, juice.', 'Pool': 'Open 10–20. Towels at reception. No lifeguard.', 'WiFi': 'SSID: Finca_Son_Oliver_Guest / Pass: oliver2024', 'Checkout': 'Until 11:00. Late check-out on request the day before.', 'Airport taxi': 'We call it. ~90 €, 45 min. Shall I book?', 'Pharmacy': 'Central pharmacy in Muro, 3 km. Open until 21:00. On-call: 600 000 000.', 'Gluten-free bread': 'Bakery "El Forn" in Muro (opens 7:30). Bread, muffins, empanadas GF.', 'Bike routes': 'We have 30, 50, 80 km maps. The flat bay route is great for families.', 'Beach': 'Playa de Muro 5 min drive. Fine sand, shallow water. Sunbed rental.', 'Dinner': 'Cooked on order (24 h notice). Mallorcan menu 35 €/pp. Want the menu?' },
      de: { 'Frühstück': '8–10:30 auf der Terrasse. Brot, Gebäck, Obst, Kaffee, Tee, Saft.', 'Pool': '10–20 Uhr geöffnet. Handtücher an der Rezeption. Kein Bademeister.', 'WLAN': 'SSID: Finca_Son_Oliver_Guest / Pass: oliver2024', 'Checkout': 'Bis 11:00. Late Check-out auf Anfrage am Vortag.', 'Flughafen-Taxi': 'Wir rufen an. ~90 €, 45 Min. Soll ich buchen?', 'Apotheke': 'Zentralapotheke Muro, 3 km. Bis 21:00. Notdienst: 600 000 000.', 'Glutenfreies Brot': 'Bäckerei "El Forn" in Muro (ab 7:30). Brot, Muffins, Empanadas glutenfrei.', 'Fahrradrouten': 'Karten für 30, 50, 80 km. Die flache Bucht-Route ist super für Familien.', 'Strand': 'Playa de Muro 5 Min. Auto. Feiner Sand, flaches Wasser. Liegenverleih.', 'Abendessen': 'Auf Bestellung (24 Std. vorher). Mallorquinisches Menü 35 €/Pers. Menü schicken?' },
      ca: { 'Esmorzar': 'Servim de 8 a 10:30 a la terrassa. Pa, pastisseria, fruit, cafè, te, suc.', 'Piscina': 'Oberta de 10 a 20. Toalles a la recepció. No hi ha socorrista.', 'WiFi': 'Xarxa: Finca_Son_Oliver_Guest / Clau: oliver2024', 'Sortida': 'Fins a les 11:00. Late check-out si aviseu la vispera.', 'Taxi aeroport': 'Nosaltres el trucam. Uns 90 €, 45 min. En reservo un?', 'Farmàcia': 'Farmàcia central de Muro, 3 km. Oberta fins a 21:00. Guàrdia: 600 000 000.', 'Pa sense gluten': 'Forn "El Forn" a Muro (obre 7:30). Pa, magdalenas i empanades sense gluten.', 'Rutes bici': 'Tenim mapes de 30, 50 i 80 km. La plana per la badia és ideal per famílies.', 'Platja': 'Platja de Muro a 5 min de cotxe. Sorra fina, aigua poc fonda. Lloguer de cadenes.', 'Sopar': 'Cuinem sota comanda (24 h abans). Menú mallorquí 35 €/pax. Us passo la carta?' }
    };
    const delicados = ['reembolso','cancelación','queja','precio','refund','cancellation','complaint','price','stornierung','beschwerde','preis'];
    let history = [];

    function render() {
      root.innerHTML = `
        <div class="chat-wrap">
          <div class="chat-header"><span class="chat-avatar">🏠</span><div><strong>${esc(finca)}</strong><br><small>${esc(textosComunes.demoAviso)}</small></div></div>
          <div class="chat-msgs" id="chat-msgs" role="log" aria-live="polite">${history.map(h => `<div class="msg ${h.from}">${esc(h.text)}</div>`).join('')}</div>
          <div class="chat-suggestions" id="chat-suggs" role="group" aria-label="Preguntas frecuentes">${preguntas.map(q => `<button type="button" class="sugg-btn" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>
          <form class="chat-input" id="chat-form"><input type="text" id="chat-input" placeholder="Escribe tu pregunta…" autocomplete="off"><button type="submit" class="btn btn--primary" aria-label="Enviar">➤</button></form>
        </div>
        <aside class="owner-panel hidden" id="owner-panel" role="complementary" aria-label="Móvil del propietario">
          <div class="owner-header"><span class="owner-avatar">📱</span><strong>Móvil del propietario</strong></div>
          <div class="owner-alert" id="owner-alert"></div>
          <p class="owner-note">${esc('Este aviso aparece en el móvil del dueño cuando la IA no sabe responder o el tema es delicado.')}</p>
        </aside>`;
      // Eventos
      $$('.sugg-btn', root).forEach(b => b.addEventListener('click', () => send(b.dataset.q)));
      $('#chat-form', root).addEventListener('submit', e => { e.preventDefault(); const t = $('#chat-input', root).value.trim(); if (t) send(t); });
    }
    function send(text) {
      history.push({ from: 'user', text }); track('demo_interact', { demo: 'concierge', question: text });
      const lower = text.toLowerCase();
      const esDelicado = delicados.some(d => lower.includes(d));
      const resp = respuestas[LANG]?.[text] || (idiomasChat.includes(LANG) ? respuestas[LANG] : respuestas.es)[text];
      if (resp && !esDelicado) { history.push({ from: 'bot', text: resp }); }
      else {
        history.push({ from: 'bot', text: 'Lo siento, no tengo esa información. Se lo paso a la persona encargada.' });
        showOwnerAlert(text);
      }
      render(); scrollBottom();
    }
    function showOwnerAlert(q) {
      const panel = $('#owner-panel'); if (!panel) return;
      panel.classList.remove('hidden');
      $('#owner-alert', panel).textContent = `Nueva consulta de "${esc(businessName || 'visitante')}": "${esc(q)}"`;
      track('demo_interact', { demo: 'concierge', event: 'owner_alert', question: q });
    }
    function scrollBottom() { const msgs = $('#chat-msgs'); if (msgs) msgs.scrollTop = msgs.scrollHeight; }
    render();
  }

  // ─── DEMO SIMULADOR ───────────────────────────────────────────────
  function initSimuladorDemo() {
    const root = $('#demo-root-simulador'); if (!root) return;
    const cfg = DEMO_CONFIG;
    const temporadas = cfg.temporadas || {};
    const precios = cfg.preciosBase || {};
    const avisos = cfg.avisos?.[LANG] || cfg.avisos?.es || '';
    let state = { fecha: null, invitados: 100, temporada: 'media', ceremonia: true, menu: true, barraHoras: 4, alojamiento: 0, extras: {} };

    function calc() {
      const t = temporadas[state.temporada] || { factor: 1 };
      let total = 0; const desglose = [];
      if (state.ceremonia) { const c = precios.ceremonia || 0; total += c; desglose.push({ label: 'Ceremonia', valor: c }); }
      if (state.menu) { const m = (precios.menuPorPersona || 0) * state.invitados; total += m; desglose.push({ label: `Menú (${state.invitados} pers.)`, valor: m }); }
      if (state.barraHoras > 0) { const b = (precios.barraLibreHora || 0) * state.barraHoras; total += b; desglose.push({ label: `Barra libre (${state.barraHoras} h)`, valor: b }); }
      if (state.alojamiento > 0) { const a = (precios.alojamientoPorHabitacion || 0) * state.alojamiento; total += a; desglose.push({ label: `Alojamiento (${state.alojamiento} hab.)`, valor: a }); }
      for (const [k, v] of Object.entries(state.extras)) { if (v && precios.extras?.[k]) { const val = precios.extras[k]; total += val; desglose.push({ label: k.charAt(0).toUpperCase()+k.slice(1), valor: val }); } }
      const conFactor = Math.round(total * t.factor);
      const porInv = state.invitados ? Math.round(conFactor / state.invitados) : 0;
      return { total: conFactor, porInv, desglose, factor: t.factor };
    }

    function render() {
      const c = calc();
      root.innerHTML = `
        <div class="simulador-wrap">
          <form id="sim-form" class="sim-form">
            <div class="form-grid">
              <div class="form-row"><label>Fecha de la boda</label><input type="date" id="sim-fecha" value="${state.fecha || ''}"></div>
              <div class="form-row"><label>Invitados</label><input type="number" id="sim-inv" min="2" max="500" value="${state.invitados}"></div>
              <div class="form-row"><label>Temporada</label><select id="sim-temp">${Object.entries(temporadas).map(([k,v]) => `<option value="${k}" ${k===state.temporada?'selected':''}>${esc(k)} (×${v.factor})</option>`).join('')}</select></div>
              <fieldset class="form-row checks"><legend>Servicios</legend><label><input type="checkbox" id="sim-cer" ${state.ceremonia?'checked':''}> Ceremonia</label><label><input type="checkbox" id="sim-men" ${state.menu?'checked':''}> Menú</label><label><input type="checkbox" id="sim-alo" ${state.alojamiento>0?'checked':''}> Alojamiento</label></fieldset>
              <div class="form-row"><label>Horas barra libre</label><input type="number" id="sim-bar" min="0" max="8" value="${state.barraHoras}"></div>
              <div class="form-row"><label>Habitaciones alojamiento</label><input type="number" id="sim-hab" min="0" max="20" value="${state.alojamiento}"></div>
              <fieldset class="form-row checks"><legend>Extras</legend>${Object.keys(precios.extras||{}).map(k => `<label><input type="checkbox" class="sim-ext" data-key="${k}" ${state.extras[k]?'checked':''}> ${esc(k.charAt(0).toUpperCase()+k.slice(1))}</label>`).join('')}</fieldset>
            </div>
          </form>
          <div class="sim-result">
            <h3>Presupuesto orientativo</h3>
            <ul class="sim-desglose">${c.desglose.map(d => `<li><span>${esc(d.label)}</span><strong>${formatEURDec(d.valor)}</strong></li>`).join('')}</ul>
            <p class="sim-factor">Factor temporada (${state.temporada}): ×${c.factor}</p>
            <p class="sim-total"><strong>Total: ${formatEURDec(c.total)}</strong> · Precio por invitado: ${formatEURDec(c.porInv)}</p>
            <p class="demo-aviso">${esc(avisos)}</p>
            <div class="sim-actions">
              <button type="button" class="btn btn--secondary" id="sim-print">${esc('Imprimir / Guardar PDF')}</button>
              <button type="button" class="btn btn--outline" id="sim-send">${esc('Enviar a la finca (demo)')}</button>
            </div>
          </div>
        </div>`;
      // Eventos
      $('#sim-form', root).addEventListener('input', e => {
        const id = e.target.id; const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        if (id === 'sim-fecha') state.fecha = val;
        else if (id === 'sim-inv') state.invitados = parseInt(val) || 0;
        else if (id === 'sim-temp') state.temporada = val;
        else if (id === 'sim-cer') state.ceremonia = val;
        else if (id === 'sim-men') state.menu = val;
        else if (id === 'sim-alo') state.alojamiento = val ? 1 : 0;
        else if (id === 'sim-bar') state.barraHoras = parseInt(val) || 0;
        else if (id === 'sim-hab') state.alojamiento = parseInt(val) || 0;
        else if (e.target.classList.contains('sim-ext')) state.extras[e.target.dataset.key] = val;
        render(); track('demo_interact', { demo: 'simulador', field: id });
      });
      $('#sim-print', root).addEventListener('click', () => { track('demo_interact', { demo: 'simulador', action: 'print' }); window.print(); });
      $('#sim-send', root).addEventListener('click', () => { track('demo_interact', { demo: 'simulador', action: 'send_demo' }); alert(esc('Demo: esto no envía nada. En la versión real, la finca recibiría el presupuesto por email.')); });
    }
    render();
  }

  // ─── DEMO RUTAS ───────────────────────────────────────────────────
  function initRutasDemo() {
    const root = $('#demo-root-rutas'); if (!root) return;
    const perfiles = DEMO_CONFIG.perfiles || [];
    let currentRoute = null;
    let map = null;

    // Carga dinámica de MapLibre solo aquí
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
            <h3>${esc('Elige perfil')}</h3>
            <div class="perfiles-btns">${perfiles.map(p => `<button type="button" class="perfil-btn ${p.archivo===currentRoute?'active':''}" data-file="${p.archivo}">${esc(p.label[LANG])}</button>`).join('')}</div>
            <div class="ruta-info" id="ruta-info"></div>
            <button type="button" class="btn btn--primary" id="btn-gpx" disabled>${esc('Descargar .gpx')}</button>
          </div>
          <div class="rutas-map" id="rutas-map" style="height:500px"></div>
          <div class="rutas-elevacion" id="rutas-elevacion"></div>
          <p class="demo-aviso">${esc(DEMO_CONFIG.avisos?.[LANG] || DEMO_CONFIG.avisos?.es || '')}</p>
        </div>`;
      // Eventos botones
      $$('.perfil-btn', root).forEach(b => b.addEventListener('click', () => loadRoute(b.dataset.file)));
      $('#btn-gpx', root).addEventListener('click', exportGPX);
      // Carga la primera por defecto
      if (perfiles.length) loadRoute(perfiles[0].archivo);
    }

    async function loadRoute(file) {
      currentRoute = file;
      $$('.perfil-btn', root).forEach(b => b.classList.toggle('active', b.dataset.file === file));
      const res = await fetch(`/assets/data/routes/${file}`); if (!res.ok) return;
      const data = await res.json();
      const puntos = data.puntos || [];
      const km = data.km || 0;
      const desnivel = data.desnivel || 0;
      // Mapa
      if (!map) {
        map = new maplibregl.Map({ container: 'rutas-map', style: 'https://tiles.openfreemap.org/styles/liberty', center: puntos[0] ? [puntos[0][0], puntos[0][1]] : [3.1, 39.7], zoom: 10 });
        map.addControl(new maplibregl.NavigationControl(), 'top-right');
      }
      // Línea
      const geojson = { type: 'Feature', geometry: { type: 'LineString', coordinates: puntos.map(p => [p[0], p[1]]) } };
      if (map.getSource('route')) map.getSource('route').setData(geojson);
      else {
        map.addSource('route', { type: 'geojson', data: geojson });
        map.addLayer({ id: 'route-line', type: 'line', source: 'route', paint: { 'line-color': '#103D33', 'line-width': 4, 'line-opacity': 0.8 } });
      }
      map.fitBounds(puntos.reduce((b, c) => { b.extend(c); return b; }, new maplibregl.LngLatBounds(puntos[0], puntos[0])), { padding: 50 });
      // Perfil elevación SVG
      drawElevation(puntos);
      // Info
      $('#ruta-info', root).innerHTML = `<p><strong>${esc(file.replace('.json',''))}</strong></p><p>${km} km · ${desnivel} m+</p><p>Tiempo estimado: ${estimateTime(km, desnivel)}</p>`;
      $('#btn-gpx', root).disabled = false;
      track('demo_interact', { demo: 'rutas', route: file });
    }

    function drawElevation(puntos) {
      const el = $('#rutas-elevacion'); if (!el) return;
      const elevations = puntos.map(p => p[2] || 0);
      const maxE = Math.max(...elevations); const minE = Math.min(...elevations);
      const w = 600, h = 150, pad = 20;
      const xScale = (w - 2*pad) / (puntos.length - 1);
      const yScale = (h - 2*pad) / (maxE - minE || 1);
      const path = puntos.map((p, i) => `${pad + i*xScale},${h - pad - (p[2]-minE)*yScale}`).join(' ');
      el.innerHTML = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-label="Perfil de elevación"><defs><linearGradient id="grad" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#E5A52F"/><stop offset="100%" stop-color="#103D33"/></linearGradient></defs><path d="M${path}" fill="none" stroke="url(#grad)" stroke-width="2"/><path d="M${path} L${w-pad},${h-pad} L${pad},${h-pad} Z" fill="url(#grad)" opacity="0.2"/></svg>`;
    }

    function estimateTime(km, desnivel) {
      const vllano = 22; const vsubida = 10; // km/h efectivos
      const t = km / vllano + desnivel / 1000 / vsubida;
      const h = Math.floor(t); const m = Math.round((t - h) * 60);
      return `${h}h ${m}min`;
    }

    function exportGPX() {
      if (!currentRoute) return;
      fetch(`/assets/data/routes/${currentRoute}`).then(r => r.json()).then(data => {
        const pts = data.puntos || [];
        const gpx = `<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1" creator="Engrana Productos"><trk><name>${esc(data.id)}</name><trkseg>${pts.map(p => `<trkpt lat="${p[1]}" lon="${p[0]}"><ele>${p[2]}</ele></trkpt>`).join('')}</trkseg></trk></gpx>`;
        const blob = new Blob([gpx], { type: 'application/gpx+xml' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = url; a.download = `${data.id}.gpx`; a.click(); URL.revokeObjectURL(url);
        track('demo_interact', { demo: 'rutas', action: 'download_gpx', route: currentRoute });
      });
    }

    render();
  }

  // ─── HERRAMIENTA ENLACES ──────────────────────────────────────────
  function initHerramienta() {
    const form = $('#link-gen'); if (!form) return;
    const result = $('#tool-result');
    const urlOut = $('#tool-url');
    const qrWrap = $('#tool-qr');
    const copyBtn = $('#tool-copy');
    const dlBtn = $('#tool-download');
    const msgLinkedin = $('#tool-msg-linkedin');
    const msgInsta = $('#tool-msg-instagram');
    const msgWA = $('#tool-msg-whatsapp');

    form.addEventListener('submit', e => {
      e.preventDefault();
      const nombre = $('#tool-nombre', form).value.trim();
      const producto = $('#tool-producto', form).value;
      const idioma = $('#tool-idioma', form).value;
      if (!nombre || !producto) return;
      const prod = (window.productos || []).find(p => p.id === producto);
      const prodName = prod?.nombre?.[idioma] || prod?.nombre?.es || producto;
      // Genera ref único
      const ref = 'E-' + Math.random().toString(36).slice(2, 8).toUpperCase();
      const base = `https://productos.engrana-mallorca.com/${idioma}/${prod.slug[idioma]}/`;
      const full = `${base}?ref=${ref}&n=${encodeURIComponent(nombre)}`;
      // QR
      qrWrap.innerHTML = '';
      if (window.qrcode) window.qrcode(0, 'M').addData(full).make().createImgTag(4, 4).then ? void 0 : qrWrap.appendChild(window.qrcode(0, 'M').addData(full).make().createImgTag(4, 4));
      // Fallback simple si qrcode no expone API esperada
      if (!qrWrap.firstChild) {
        const img = document.createElement('img'); img.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(full)}`; qrWrap.appendChild(img);
      }
      urlOut.value = full;
      // Mensajes
      const waText = textosComunes.whatsappText[idioma].replace('{producto}', prodName);
      msgLinkedin.value = `Hola ${nombre}, he preparado una demo de ${prodName} para vosotros. ${full} ¿Os parece bien si os la enseño 2 min?`;
      msgInsta.value = `Hola ${nombre}! 👋 He visto vuestra finca y he preparado una demo de ${prodName}. ${full} ¿Queréis verla?`;
      msgWA.value = `Hola, he visto ${prodName} en vuestra web y quiero más información. ${full}`;
      result.classList.remove('hidden');
      track('demo_interact', { demo: 'herramienta_enlaces', product: producto });
    });

    copyBtn.addEventListener('click', () => { urlOut.select(); document.execCommand('copy'); copyBtn.textContent = textos.herramientaEnlaces.resultados.copiar[LANG] + ' ✓'; setTimeout(() => copyBtn.textContent = textos.herramientaEnlaces.resultados.copiar[LANG], 1500); });
    dlBtn.addEventListener('click', () => { const canvas = qrWrap.querySelector('canvas') || qrWrap.querySelector('img'); if (canvas) { const a = document.createElement('a'); a.href = canvas.toDataURL ? canvas.toDataURL() : canvas.src; a.download = `qr-${urlOut.value.split('ref=')[1]?.split('&')[0]}.png`; a.click(); } });
  }

  // ─── TEXTOS COMUNES PARA JS (inyectados desde build) ──────────────
  const textosComunes = window.TEXTOS_COMUNES || {
    enviando: 'Enviando…', error: 'Ha ocurrido un error. Inténtalo de nuevo.', demoAviso: 'Demostración con datos de ejemplo.'
  };

  // ─── ARRANQUE ─────────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', () => {
    initCommon();
    if (PRODUCT_ID === 'concierge') initConciergeDemo();
    else if (PRODUCT_ID === 'simulador') initSimuladorDemo();
    else if (PRODUCT_ID === 'rutas') initRutasDemo();
    if (document.body.classList.contains('page-tool')) initHerramienta();
  });

  // Helpers globales para build.mjs
  window.esc = function esc(html) { return String(html).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#039;'); };
})();
