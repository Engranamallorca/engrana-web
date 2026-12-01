/* =====================================================================
   ENGRANA · comportamiento común (sin dependencias)
   Menú, cabecera, animaciones de entrada, vídeo de portada, diagrama de
   conexión, formularios (validación + envío a Netlify Forms) y cookies.
   ===================================================================== */
(function () {
  'use strict';
  var d = document, w = window, root = d.documentElement;
  root.classList.add('js');
  var reduce = w.matchMedia('(prefers-reduced-motion: reduce)');
  var desktop = w.matchMedia('(min-width: 1081px)');

  /* ---------- Medición (solo si se ha aceptado) ---------- */
  var ADS = root.getAttribute('data-ads') || '';
  var GA4 = root.getAttribute('data-ga4') || '';
  var CONSENT_KEY = 'cookies-engrana';
  function consent() { try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; } }
  function loadTag() {
    if (w.__engranaTag || (!ADS && !GA4)) return;
    w.__engranaTag = true;
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () { w.dataLayer.push(arguments); };
    w.gtag('consent', 'default', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' });
    w.gtag('js', new Date());
    if (ADS) w.gtag('config', ADS);
    if (GA4) w.gtag('config', GA4);
    var s = d.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + (ADS || GA4);
    d.head.appendChild(s);
  }
  function track(name, params) { try { if (w.gtag) w.gtag('event', name, Object.assign({ page_path: location.pathname }, params || {})); } catch (e) {} }
  w.engranaTrack = track;
  if (consent() === 'si') loadTag();

  var banner = d.querySelector('[data-cookie]');
  function showBanner() { if (banner) { banner.hidden = false; } }
  function choose(v) {
    try { localStorage.setItem(CONSENT_KEY, v); } catch (e) {}
    if (banner) banner.hidden = true;
    if (v === 'si') loadTag();
    else if (w.__engranaTag) location.reload(); // retirar el consentimiento descarga la etiqueta
  }
  if (banner && !consent()) showBanner();
  d.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-cookie-accept],[data-cookie-reject],[data-cookie-settings],a[href^="mailto:"]') : null;
    if (!t) return;
    if (t.hasAttribute('data-cookie-accept')) choose('si');
    else if (t.hasAttribute('data-cookie-reject')) choose('no');
    else if (t.hasAttribute('data-cookie-settings')) showBanner();
    else track('contact_email_click', { transport_type: 'beacon' });
  });

  /* ---------- Cabecera y menú ---------- */
  var header = d.querySelector('[data-header]');
  var onScroll = function () { if (header) header.classList.toggle('is-scrolled', w.scrollY > 24); };
  onScroll();
  w.addEventListener('scroll', onScroll, { passive: true });

  var menuBtn = d.querySelector('[data-menu]');
  var nav = d.getElementById('nav');
  function setMenu(open) {
    if (!menuBtn || !nav) return;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    nav.classList.toggle('open', open);
    d.body.classList.toggle('menu-open', open);
    var label = menuBtn.querySelector('.menu-label');
    if (label) label.textContent = open ? label.getAttribute('data-close') : label.getAttribute('data-open');
    if (open) { var first = nav.querySelector('a'); if (first) first.focus({ preventScroll: true }); }
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); });
  d.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (nav && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
    d.querySelectorAll('.has-sub.open').forEach(function (li) { li.classList.remove('open'); li.querySelector('.sub-toggle').setAttribute('aria-expanded', 'false'); });
  });
  desktop.addEventListener && desktop.addEventListener('change', function () { setMenu(false); });
  d.querySelectorAll('.has-sub').forEach(function (li) {
    var b = li.querySelector('.sub-toggle');
    b.addEventListener('click', function () {
      var open = !li.classList.contains('open');
      li.classList.toggle('open', open);
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    li.addEventListener('focusout', function (e) {
      if (desktop.matches && !li.contains(e.relatedTarget)) { li.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); }
    });
  });

  /* ---------- Animaciones de entrada ---------- */
  var revealEls = d.querySelectorAll('.reveal, [data-connect]');
  if ('IntersectionObserver' in w && !reduce.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Vídeo de portada ---------- */
  var video = d.querySelector('[data-hero-video]');
  var toggle = d.querySelector('[data-hero-toggle]');
  if (video) {
    var conn = navigator.connection || {};
    var saveData = conn.saveData || /(^|-)2g$/.test(conn.effectiveType || '');
    var userPaused = false;
    var start = function () {
      if (!video.src) {
        video.src = w.matchMedia('(max-width: 700px)').matches ? video.getAttribute('data-src-mobile') : video.getAttribute('data-src-desktop');
      }
      var p = video.play();
      if (p && p.catch) p.catch(function () { setPressed(true); });
    };
    var setPressed = function (paused) { if (toggle) toggle.setAttribute('aria-pressed', paused ? 'true' : 'false'); };
    video.addEventListener('playing', function () { video.classList.add('ready'); setPressed(false); });
    video.addEventListener('pause', function () { setPressed(true); });
    if (toggle) {
      toggle.hidden = false;
      toggle.addEventListener('click', function () {
        if (video.paused) { userPaused = false; start(); } else { userPaused = true; video.pause(); }
      });
    }
    if (reduce.matches || saveData) {
      setPressed(true); // se queda el fotograma fijo; la persona puede reproducirlo si quiere
    } else {
      var kick = function () { start(); };
      if (d.readyState === 'complete') setTimeout(kick, 400); else w.addEventListener('load', function () { setTimeout(kick, 400); });
    }
    if ('IntersectionObserver' in w) {
      new IntersectionObserver(function (en) {
        if (!video.src) return;
        if (en[0].isIntersecting) { if (!userPaused && !reduce.matches) video.play().catch(function () {}); }
        else video.pause();
      }, { threshold: 0.05 }).observe(video);
    }
  }

  /* ---------- Formularios ---------- */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var TEL_RE = /^\+?[0-9\s().-]{9,20}$/;
  var params = new URLSearchParams(location.search);
  d.querySelectorAll('form[data-form]').forEach(function (form) {
    var msg = function (k) { return form.getAttribute('data-msg-' + k) || ''; };
    var origin = form.querySelector('[name="pagina-origen"]');
    if (origin) origin.value = location.pathname + (d.referrer ? ' · ref: ' + d.referrer.slice(0, 200) : '');
    var srv = form.querySelector('[name="servicio"]');
    if (srv && params.get('servicio')) srv.value = params.get('servicio').slice(0, 60);

    function setError(field, text) {
      var wrap = field.closest('.field');
      if (!wrap) return;
      var e = wrap.querySelector('.field-error');
      if (!text) { wrap.classList.remove('invalid'); field.removeAttribute('aria-invalid'); if (e) e.remove(); return; }
      wrap.classList.add('invalid'); field.setAttribute('aria-invalid', 'true');
      if (!e) { e = d.createElement('p'); e.className = 'field-error'; e.id = field.id + '-err'; wrap.appendChild(e); field.setAttribute('aria-describedby', e.id); }
      e.textContent = text;
    }
    function check(f) {
      var v = (f.type === 'checkbox') ? f.checked : f.value.trim();
      var err = '';
      if (f.type === 'checkbox') { if (f.required && !v) err = msg('accept'); }
      else if (f.required && !v) err = msg('required');
      else if (v && f.type === 'email' && !EMAIL_RE.test(v)) err = msg('email');
      else if (v && f.type === 'tel' && !TEL_RE.test(v)) err = msg('phone');
      else if (v && f.minLength > 0 && v.length < f.minLength) err = f.tagName === 'TEXTAREA' ? msg('short') : msg('required');
      setError(f, err);
      return !err;
    }
    var fields = form.querySelectorAll('input:not([type=hidden]):not([name="empresa-web"]), select, textarea');
    form.setAttribute('novalidate', '');
    fields.forEach(function (f) {
      f.addEventListener('blur', function () { if (f.value || f.type === 'checkbox') check(f); });
      f.addEventListener('input', function () { if (f.closest('.field.invalid')) check(f); });
      f.addEventListener('change', function () { if (f.type === 'checkbox') check(f); });
    });

    form.addEventListener('submit', function (ev) {
      var bad = null;
      fields.forEach(function (f) { if (!check(f) && !bad) bad = f; });
      if (bad) { ev.preventDefault(); bad.focus(); return; }
      if (typeof form.beforeSend === 'function') form.beforeSend();
      track('generate_lead', { form_name: form.getAttribute('name'), tipo: (form.querySelector('[name=tipo]') || {}).value, transport_type: 'beacon' });
      if (!form.hasAttribute('data-ajax')) return; // envío normal → página de gracias
      ev.preventDefault();
      var status = form.querySelector('[data-form-status]');
      var button = form.querySelector('[type=submit]');
      var label = button.querySelector('span');
      var old = label.textContent;
      button.disabled = true; label.textContent = msg('sending');
      if (status) { status.textContent = ''; status.className = 'form-status'; }
      var body = new URLSearchParams(new FormData(form)).toString();
      fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body })
        .then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          if (status) { status.textContent = form.getAttribute('data-ok'); status.className = 'form-status ok'; }
          form.querySelectorAll('input:not([type=hidden]), select, textarea').forEach(function (f) { f.disabled = true; });
          label.textContent = old;
        })
        .catch(function () {
          if (status) {
            status.className = 'form-status err';
            status.innerHTML = '';
            status.appendChild(d.createTextNode(msg('error') + ' '));
            var a = d.createElement('a'); a.href = 'mailto:info@engrana-mallorca.com'; a.textContent = 'info@engrana-mallorca.com'; status.appendChild(a);
          }
          button.disabled = false; label.textContent = old;
        });
    });
  });
})();
