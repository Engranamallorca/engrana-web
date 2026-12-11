PARTE 3 DE 3 del encargo «Web principal». Esta es la última parte. Con las 3 partes, responde según el punto 5 (primero la propuesta breve).

## ANEXO D — Archivos completos (continuación)

### `web/assets/css/site.css` (completo)
```css
/* =====================================================================
   ENGRANA · sistema de diseño v6
   Verde profundo + crema, oro como acento escaso. Manrope + Newsreader (cursiva editorial).
   ===================================================================== */

@font-face { font-family: 'Manrope'; font-style: normal; font-weight: 200 800; font-display: swap; src: url('/assets/fonts/manrope-latin-wght-normal.woff2') format('woff2'); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }
@font-face { font-family: 'Manrope'; font-style: normal; font-weight: 200 800; font-display: swap; src: url('/assets/fonts/manrope-latin-ext-wght-normal.woff2') format('woff2'); unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF; }
@font-face { font-family: 'Newsreader'; font-style: italic; font-weight: 300 600; font-display: swap; src: url('/assets/fonts/newsreader-latin-wght-italic.woff2') format('woff2'); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }
@font-face { font-family: 'Newsreader'; font-style: italic; font-weight: 300 600; font-display: swap; src: url('/assets/fonts/newsreader-latin-ext-wght-italic.woff2') format('woff2'); unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+1E00-1E9F, U+20A0-20AB, U+20AD-20C0, U+2C60-2C7F, U+A720-A7FF; }

:root {
  --green-950: #05201A;
  --green-900: #082820;
  --green-800: #103D33;
  --green-700: #1B5546;
  --green-600: #2C6E5C;
  --green-200: #C9DDD5;
  --gold: #E5A52F;
  --gold-600: #8C5F08; /* oro oscuro para texto pequeño (contraste AA) */
  --gold-100: #F8E8C6;
  --cream: #F5F3EC;
  --paper: #EDEAE0;
  --white: #FFFFFF;
  --ink: #0F1E1A;
  --ink-2: #33433E;
  --ink-3: #5E6B66;
  --line: #D8D4C8;
  --line-dark: rgba(245, 243, 236, 0.16);
  --on-dark: #F5F3EC;
  --on-dark-2: rgba(245, 243, 236, 0.74);

  --live: #1F7A55; --dev: #9A6A0C; --planned: #5E6B66;

  --font: 'Manrope', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  --serif: 'Newsreader', Georgia, 'Times New Roman', serif;

  --fs-display: clamp(2.6rem, 1.4rem + 5.2vw, 6rem);
  --fs-h1: clamp(2.1rem, 1.3rem + 3.2vw, 4rem);
  --fs-h2: clamp(1.65rem, 1.2rem + 1.8vw, 2.6rem);
  --fs-h3: clamp(1.15rem, 1.05rem + 0.4vw, 1.35rem);
  --fs-lead: clamp(1.08rem, 1rem + 0.35vw, 1.3rem);
  --fs-body: 1.0625rem;
  --fs-small: 0.875rem;
  --fs-eyebrow: 0.78rem;

  --gutter: clamp(1rem, 0.5rem + 2.5vw, 2.5rem);
  --maxw: 1280px;
  --sec: clamp(4.5rem, 3rem + 6vw, 9rem);
  --radius: 14px;
  --radius-lg: 22px;
  --ease: cubic-bezier(.2, .7, .2, 1);
  --header-h: 72px;
}

/* ---------------------------------------------------------------- base */
*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; scroll-padding-top: calc(var(--header-h) + 16px); }
body { margin: 0; background: var(--cream); color: var(--ink); font-family: var(--font); font-size: var(--fs-body); line-height: 1.6; font-feature-settings: 'ss01'; -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; overflow-x: hidden; }
img, picture, video, svg { display: block; max-width: 100%; }
img { height: auto; }
picture img { width: 100%; }
a { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.2em; }
a:hover { text-decoration-color: var(--gold); }
h1, h2, h3, h4 { margin: 0; font-weight: 700; line-height: 1.08; letter-spacing: -0.025em; text-wrap: balance; }
p { margin: 0 0 1em; text-wrap: pretty; }
ul, ol { margin: 0; padding: 0; list-style: none; }
button { font: inherit; color: inherit; cursor: pointer; }
em { font-family: var(--serif); font-style: italic; font-weight: 400; letter-spacing: -0.01em; }
mark { background: var(--gold-100); color: var(--ink); padding: 0 .2em; border-radius: 3px; }
:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; border-radius: 4px; }
.sr { position: absolute !important; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.skip { position: absolute; left: 1rem; top: -4rem; z-index: 100; background: var(--gold); color: var(--ink); padding: .7rem 1rem; border-radius: 8px; font-weight: 700; }
.skip:focus { top: 1rem; }
main:focus { outline: none; }
.hp { position: absolute; left: -9999px; }

.wrap { width: 100%; max-width: var(--maxw); margin: 0 auto; padding: 0 var(--gutter); }
.wrap.narrow { max-width: 820px; }
.section { padding: var(--sec) 0; }
.section.tight { padding: clamp(2.5rem, 2rem + 3vw, 4.5rem) 0; }
.section.paper { background: var(--paper); }
.dark, .section.dark { background: var(--green-900); color: var(--on-dark); }
.dark .lead, .dark p { color: var(--on-dark-2); }
.dark h1, .dark h2, .dark h3 { color: var(--on-dark); }

/* ---------------------------------------------------------------- tipografía */
.display { font-size: var(--fs-display); line-height: 1; letter-spacing: -0.04em; font-weight: 700; }
.h1 { font-size: var(--fs-h1); letter-spacing: -0.035em; }
.h2 { font-size: var(--fs-h2); }
.h3 { font-size: var(--fs-h3); letter-spacing: -0.01em; line-height: 1.25; }
.lead { font-size: var(--fs-lead); line-height: 1.55; color: var(--ink-2); max-width: 62ch; }
.eyebrow { font-size: var(--fs-eyebrow); font-weight: 700; letter-spacing: .16em; text-transform: uppercase; color: var(--green-700); margin: 0 0 1.1rem; display: flex; align-items: center; gap: .7rem; }
.eyebrow::before { content: ''; width: 22px; height: 2px; background: var(--gold); flex: none; }
.dark .eyebrow { color: var(--gold); }
.dark .eyebrow::before { background: var(--gold); }
.h1 em, .h2 em, .display em { color: var(--green-700); }
.dark .h1 em, .dark .h2 em, .dark .display em, .hero em, .closing em { color: var(--gold); }

/* ---------------------------------------------------------------- botones */
.btn { --b: var(--green-800); --c: var(--on-dark); display: inline-flex; align-items: center; gap: .6rem; min-height: 48px; padding: .8rem 1.35rem; border-radius: 999px; border: 1.5px solid var(--b); background: var(--b); color: var(--c); font-weight: 700; font-size: .98rem; letter-spacing: -0.005em; text-decoration: none; line-height: 1.2; transition: background .25s var(--ease), color .25s var(--ease), border-color .25s var(--ease), transform .25s var(--ease); }
.btn .ico { width: 18px; height: 18px; flex: none; transition: transform .3s var(--ease); }
.btn:hover .ico { transform: translateX(3px); }
.btn:hover { background: var(--green-700); border-color: var(--green-700); }
.btn-gold { --b: var(--gold); --c: var(--green-950); }
.btn-gold:hover { background: #F0B647; border-color: #F0B647; color: var(--green-950); }
.btn-line { background: transparent; border-color: rgba(245, 243, 236, .55); color: var(--on-dark); }
.btn-line:hover { background: var(--on-dark); color: var(--green-900); border-color: var(--on-dark); }
.btn-line-dark { background: transparent; border-color: var(--green-800); color: var(--green-800); }
.btn-line-dark:hover { background: var(--green-800); color: var(--on-dark); }
.btn-ghost { background: transparent; border-color: var(--line); color: var(--ink); }
.btn-ghost:hover { background: var(--paper); border-color: var(--ink-3); color: var(--ink); }
.btn-sm { min-height: 40px; padding: .5rem 1rem; font-size: .9rem; }
.btn-lg { min-height: 56px; padding: 1rem 1.6rem; font-size: 1.04rem; }
.btn-row { display: flex; flex-wrap: wrap; gap: .8rem; margin-top: 2rem; }
.text-link { color: var(--on-dark-2); font-weight: 600; }
.linklike { background: none; border: 0; padding: 0; text-decoration: underline; text-underline-offset: .2em; }
.more { display: inline-flex; align-items: center; gap: .45rem; font-weight: 700; color: var(--green-800); font-size: .95rem; }
.more .ico { width: 17px; height: 17px; transition: transform .3s var(--ease); }
a:hover .more .ico { transform: translateX(4px); }
.ico { width: 1em; height: 1em; }

/* ---------------------------------------------------------------- cabecera */
.site-header { position: fixed; inset: 0 0 auto; z-index: 50; height: var(--header-h); transition: background .35s var(--ease), box-shadow .35s var(--ease), transform .35s var(--ease); background: rgba(245, 243, 236, .92); backdrop-filter: saturate(1.4) blur(14px); -webkit-backdrop-filter: saturate(1.4) blur(14px); box-shadow: 0 1px 0 rgba(15, 30, 26, .08); }
body { padding-top: var(--header-h); }
.page-home, .page-changing, .page-ep-01, .page-ep-02 { padding-top: 0; }
.header-in { height: 100%; display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; }
.brand { display: block; flex: none; }
.brand img { height: 32px; width: auto; }
.logo-for-dark { display: none; }
.site-header.on-dark:not(.is-scrolled) { background: transparent; box-shadow: none; backdrop-filter: none; -webkit-backdrop-filter: none; }
.site-header.on-dark:not(.is-scrolled) .logo-for-light { display: none; }
.site-header.on-dark:not(.is-scrolled) .logo-for-dark { display: block; }
.site-header.is-hidden { transform: translateY(-100%); }
.nav { display: flex; align-items: center; gap: 1.6rem; }
.nav-list { display: flex; align-items: center; gap: .15rem; }
.nav-list > li { position: relative; display: flex; align-items: center; }
.nav-list > li > a { display: block; padding: .55rem .7rem; font-weight: 600; font-size: .93rem; text-decoration: none; border-radius: 8px; color: var(--ink); transition: color .2s; white-space: nowrap; }
.nav-list > li > a:hover { color: var(--green-700); }
.nav-list a[aria-current] { color: var(--green-700); box-shadow: inset 0 -2px 0 var(--gold); border-radius: 0; }
.on-dark:not(.is-scrolled) .nav-list > li > a, .on-dark:not(.is-scrolled) .sub-toggle, .on-dark:not(.is-scrolled) .lang, .on-dark:not(.is-scrolled) .menu-btn { color: var(--on-dark); }
.nav-home { display: none !important; }
.sub-toggle { background: none; border: 0; padding: .4rem .25rem; margin-left: -.45rem; border-radius: 6px; display: inline-flex; }
.sub-toggle svg { width: 11px; height: 8px; transition: transform .25s; }
.has-sub.open .sub-toggle svg { transform: rotate(180deg); }
.mega { position: absolute; top: calc(100% + 10px); left: -1rem; width: min(560px, 80vw); background: var(--white); color: var(--ink); border-radius: var(--radius-lg); box-shadow: 0 24px 60px -20px rgba(8, 40, 32, .35), 0 0 0 1px rgba(8, 40, 32, .06); padding: .8rem; opacity: 0; visibility: hidden; transform: translateY(6px); transition: opacity .22s var(--ease), transform .22s var(--ease), visibility 0s .22s; }
.mega::before { content: ''; position: absolute; inset: -12px 0 auto; height: 12px; }
.has-sub:hover .mega, .has-sub:focus-within .mega, .has-sub.open .mega { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }
.mega ul { display: grid; gap: .15rem; }
.mega li a { display: flex; gap: 1rem; padding: .8rem .9rem; border-radius: 12px; text-decoration: none; transition: background .2s; }
.mega li a:hover { background: var(--cream); }
.mega-num { font-size: .78rem; font-weight: 700; color: var(--gold-600); padding-top: .15rem; font-variant-numeric: tabular-nums; }
.mega strong { display: block; font-size: .97rem; }
.mega small { display: block; color: var(--ink-3); font-size: .84rem; line-height: 1.45; margin-top: .15rem; }
.mega-all { display: flex; align-items: center; gap: .4rem; padding: .8rem .9rem .5rem; font-weight: 700; font-size: .9rem; color: var(--green-700); text-decoration: none; border-top: 1px solid var(--line); margin-top: .4rem; }
.nav-extra { display: flex; align-items: center; gap: 1.1rem; }
.lang { display: flex; align-items: center; gap: .35rem; font-size: .82rem; font-weight: 700; letter-spacing: .04em; color: var(--ink-2); }
.lang a { text-decoration: none; padding: .3rem .2rem; opacity: .7; }
.lang a:hover { opacity: 1; }
.lang-cur { color: inherit; border-bottom: 2px solid var(--gold); padding: .1rem .1rem; }
.lang-sep { opacity: .35; font-weight: 400; }
.menu-btn { display: none; align-items: center; gap: .6rem; background: none; border: 0; padding: .6rem 0 .6rem .6rem; font-weight: 700; font-size: .92rem; min-height: 44px; }
.menu-lines { width: 22px; height: 12px; position: relative; display: block; }
.menu-lines i { position: absolute; left: 0; right: 0; height: 2px; background: currentColor; border-radius: 2px; transition: transform .3s var(--ease), top .3s var(--ease); }
.menu-lines i:first-child { top: 0; } .menu-lines i:last-child { top: 10px; }
.menu-btn[aria-expanded="true"] .menu-lines i:first-child { top: 5px; transform: rotate(45deg); }
.menu-btn[aria-expanded="true"] .menu-lines i:last-child { top: 5px; transform: rotate(-45deg); }

@media (max-width: 1080px) {
  .menu-btn { display: inline-flex; }
  .nav { position: fixed; inset: var(--header-h) 0 0; background: var(--green-900); color: var(--on-dark); flex-direction: column; align-items: stretch; justify-content: space-between; gap: 2rem; padding: 1.5rem var(--gutter) calc(2rem + env(safe-area-inset-bottom)); overflow-y: auto; opacity: 0; visibility: hidden; transform: translateY(-8px); transition: opacity .3s var(--ease), transform .3s var(--ease), visibility 0s .3s; }
  .nav.open { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }
  .menu-open .site-header { background: var(--green-900) !important; box-shadow: none; }
  .menu-open .site-header .logo-for-light { display: none; } .menu-open .site-header .logo-for-dark { display: block; }
  .menu-open .menu-btn { color: var(--on-dark) !important; }
  .menu-open { overflow: hidden; }
  .nav-list { flex-direction: column; align-items: stretch; gap: 0; }
  .nav-home { display: flex !important; }
  .nav-list > li { flex-wrap: wrap; border-bottom: 1px solid var(--line-dark); }
  .nav-list > li > a { flex: 1; color: var(--on-dark) !important; font-size: 1.45rem; font-weight: 600; padding: 1rem 0; letter-spacing: -0.02em; }
  .nav-list a[aria-current] { box-shadow: none; color: var(--gold) !important; }
  .sub-toggle { color: var(--on-dark) !important; padding: 1rem; margin: 0; }
  .sub-toggle svg { width: 14px; height: 10px; }
  .mega { position: static; width: 100%; flex-basis: 100%; background: transparent; box-shadow: none; padding: 0 0 1rem; opacity: 1; visibility: visible; transform: none; display: none; color: var(--on-dark); }
  .has-sub:hover .mega, .has-sub:focus-within .mega { display: none; }
  .has-sub.open .mega { display: block; }
  .mega li a { padding: .6rem 0; }
  .mega li a:hover { background: none; }
  .mega small { color: var(--on-dark-2); }
  .mega-all { color: var(--gold); border-color: var(--line-dark); padding-left: 0; }
  .nav-extra { flex-direction: column; align-items: flex-start; gap: 1.4rem; }
  .nav-extra .btn { min-height: 52px; font-size: 1rem; }
  .lang { color: var(--on-dark) !important; font-size: 1rem; }
}

/* ---------------------------------------------------------------- portada */
.hero { position: relative; min-height: 100svh; min-height: 100vh; display: flex; align-items: flex-end; color: var(--on-dark); background: var(--green-950); overflow: hidden; isolation: isolate; }
@supports (min-height: 100svh) { .hero { min-height: 100svh; } }
.hero-media { position: absolute; inset: 0; z-index: -1; }
.hero-poster, .hero-poster img, .hero-video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.hero-video { opacity: 0; transition: opacity 1.2s var(--ease); }
.hero-video.ready { opacity: 1; }
.hero-shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(5, 32, 26, .55) 0%, rgba(5, 32, 26, .15) 28%, rgba(5, 32, 26, .35) 55%, rgba(5, 32, 26, .92) 100%), linear-gradient(90deg, rgba(5, 32, 26, .55), rgba(5, 32, 26, 0) 70%); }
.hero-in { padding-top: calc(var(--header-h) + 3rem); padding-bottom: clamp(3rem, 2rem + 5vw, 6.5rem); }
.hero-title { max-width: 16ch; color: var(--on-dark); }
.hero-text { font-size: var(--fs-lead); color: rgba(245, 243, 236, .86); max-width: 52ch; margin: 1.6rem 0 2.2rem; }
.hero-actions { display: flex; flex-wrap: wrap; gap: .9rem; }
.hero-tag { margin: 2.6rem 0 0; font-size: var(--fs-eyebrow); letter-spacing: .2em; text-transform: uppercase; font-weight: 700; color: rgba(245, 243, 236, .7); display: flex; align-items: center; gap: .8rem; }
.hero-tag::before { content: ''; width: 28px; height: 2px; background: var(--gold); }
.hero-toggle { position: absolute; right: var(--gutter); bottom: clamp(3rem, 2rem + 5vw, 6.5rem); width: 44px; height: 44px; border-radius: 50%; border: 1px solid rgba(245, 243, 236, .4); background: rgba(5, 32, 26, .35); color: var(--on-dark); display: grid; place-items: center; backdrop-filter: blur(6px); }
.hero-toggle .ico { width: 16px; height: 16px; }
.hero-toggle .when-paused, .hero-toggle[aria-pressed="true"] .when-playing { display: none; }
.hero-toggle[aria-pressed="true"] .when-paused { display: block; }
@media (max-width: 700px) {
  .hero-actions .btn { width: 100%; justify-content: space-between; }
  .hero-toggle { bottom: auto; top: calc(var(--header-h) + 12px); }
}

/* ---------------------------------------------------------------- encabezados de sección */
.sec-head { margin-bottom: clamp(2.5rem, 2rem + 2vw, 4rem); max-width: 900px; }
.sec-head .lead { margin-top: 1.4rem; }
.sec-head-row { max-width: none; display: flex; justify-content: space-between; align-items: flex-end; gap: 2rem; flex-wrap: wrap; }
.sec-head-row > div { max-width: 820px; }
.split-head { display: grid; gap: 1.5rem; margin-bottom: clamp(2.5rem, 2rem + 2vw, 4rem); }
.split-head .eyebrow { grid-column: 1 / -1; margin: 0; }
@media (min-width: 900px) { .split-head { grid-template-columns: 1.1fr .9fr; align-items: end; gap: 3rem; } .split-head .lead { margin: 0; } }

/* ---------------------------------------------------------------- problema */
.problem-grid { display: grid; gap: 3rem; }
@media (min-width: 900px) { .problem-grid { grid-template-columns: 1.05fr .95fr; gap: 4rem; align-items: start; } }
.problem-list { display: grid; }
.problem-list li { display: grid; grid-template-columns: 3rem 1fr; gap: 1rem; padding: 1.4rem 0; border-top: 1px solid var(--line); }
.problem-list li:last-child { border-bottom: 1px solid var(--line); }
.pl-num { font-size: .85rem; font-weight: 700; color: var(--gold-600); font-variant-numeric: tabular-nums; padding-top: .2rem; }
.problem-list h3 { font-size: var(--fs-h3); margin-bottom: .35rem; }
.problem-list p { margin: 0; color: var(--ink-3); }
.problem-photos { display: grid; gap: 1rem; grid-template-columns: 1fr 1fr; }
.ph { margin: 0; }
.ph img { border-radius: var(--radius); aspect-ratio: 4 / 3.2; object-fit: cover; }
.ph-a { grid-column: 1 / -1; }
.ph-b { grid-column: 2; margin-top: -4rem; border: 6px solid var(--cream); border-radius: calc(var(--radius) + 6px); }
.ph-b img { aspect-ratio: 1; }
.ph figcaption { font-size: var(--fs-small); color: var(--ink-3); margin-top: .6rem; }
.ph-b figcaption { padding: 0 .2rem .2rem; }
@media (min-width: 900px) { .problem-photos { position: sticky; top: calc(var(--header-h) + 2rem); } }

/* ---------------------------------------------------------------- conexión */
.connect { position: relative; overflow: hidden; }
.connect::before { content: ''; position: absolute; inset: 0; background: radial-gradient(60% 70% at 75% 50%, rgba(44, 110, 92, .35), transparent 70%); pointer-events: none; }
.connect-in { position: relative; display: grid; gap: 3rem; align-items: center; }
@media (min-width: 980px) { .connect-in { grid-template-columns: .9fr 1.1fr; gap: 4rem; } }
.cx-steps { margin-top: 2.4rem; display: grid; gap: 1.2rem; }
.cx-steps li { display: grid; grid-template-columns: 2.6rem 1fr; gap: .8rem; padding-top: 1.2rem; border-top: 1px solid var(--line-dark); }
.cx-steps span { color: var(--gold); font-weight: 700; font-size: .85rem; padding-top: .15rem; }
.cx-steps h3 { font-size: 1.08rem; margin-bottom: .2rem; }
.cx-steps p { margin: 0; font-size: .98rem; }
.connect-svg { width: 100%; height: auto; overflow: visible; font-family: var(--font); }
.cx-line { fill: none; stroke: rgba(245, 243, 236, .28); stroke-width: 1.4; stroke-dasharray: 360; stroke-dashoffset: 360; transition: stroke-dashoffset 1.4s var(--ease) calc(var(--i) * 110ms), stroke .6s; }
.cx-pulse { fill: var(--gold); opacity: 0; transition: opacity .6s 1.6s; }
.cx-node rect { fill: var(--green-800); stroke: rgba(245, 243, 236, .32); stroke-width: 1; transition: fill .3s, stroke .3s; }
.cx-node text { fill: var(--on-dark); font-size: 14px; font-weight: 600; }
.cx-node { opacity: 0; transform: translateY(8px); transform-box: fill-box; transition: opacity .6s var(--ease) calc(var(--i) * 90ms), transform .6s var(--ease) calc(var(--i) * 90ms); }
.cx-core { fill: var(--gold); }
.cx-core-ring { fill: none; stroke: rgba(229, 165, 47, .4); stroke-width: 1.2; transform-origin: 300px 250px; }
.cx-core-t { fill: var(--green-950); font-size: 12.5px; font-weight: 800; letter-spacing: -.01em; }
.cx-center { opacity: 0; transition: opacity .8s var(--ease) .2s; }
.connect-fig.in .cx-line { stroke-dashoffset: 0; stroke: rgba(229, 165, 47, .55); }
.connect-fig.in .cx-pulse { opacity: .95; }
.connect-fig.in .cx-node { opacity: 1; transform: none; }
.connect-fig.in .cx-center { opacity: 1; }
.connect-fig.in .cx-core-ring { animation: ring 3.6s ease-in-out infinite 1.6s; }
@keyframes ring { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.12); opacity: .35; } }
.cx-chips { display: none; }
@media (max-width: 640px) {
  .connect-svg { display: none; }
  .cx-chips { display: flex; flex-wrap: wrap; gap: .5rem; }
  .cx-chips li { padding: .5rem .9rem; border-radius: 999px; border: 1px solid rgba(245, 243, 236, .3); background: var(--green-800); font-weight: 600; font-size: .92rem; }
  .cx-chips .cx-chip-core { background: var(--gold); color: var(--green-950); border-color: var(--gold); font-weight: 800; }
  .hero-shade { background: linear-gradient(180deg, rgba(5, 32, 26, .6) 0%, rgba(5, 32, 26, .45) 35%, rgba(5, 32, 26, .8) 60%, rgba(5, 32, 26, .96) 100%); }
}
.cx-node:hover rect { fill: var(--green-700); stroke: var(--gold); }

/* ---------------------------------------------------------------- soluciones */
.srows { border-top: 1px solid var(--line); }
.srow a { display: grid; grid-template-columns: 3.2rem 1fr auto; gap: 1rem 1.5rem; align-items: center; padding: 1.8rem 0; border-bottom: 1px solid var(--line); text-decoration: none; position: relative; transition: padding .35s var(--ease); }
.srow a::before { content: ''; position: absolute; left: 0; bottom: -1px; height: 2px; width: 0; background: var(--gold); transition: width .5s var(--ease); }
.srow a:hover::before { width: 100%; }
.srow-num { font-size: .88rem; font-weight: 700; color: var(--gold-600); font-variant-numeric: tabular-nums; align-self: start; padding-top: .45rem; }
.srow-name { display: block; font-size: clamp(1.45rem, 1.1rem + 1.4vw, 2.3rem); font-weight: 700; letter-spacing: -.03em; line-height: 1.1; }
.srow-short { display: block; color: var(--ink-3); margin-top: .5rem; max-width: 58ch; }
.srow-ex { display: none; }
.srow-go { width: 52px; height: 52px; border-radius: 50%; border: 1.5px solid var(--line); display: grid; place-items: center; transition: background .3s, border-color .3s, color .3s; }
.srow-go .ico { width: 20px; height: 20px; }
.srow a:hover .srow-go { background: var(--green-800); border-color: var(--green-800); color: var(--on-dark); }
@media (min-width: 1000px) {
  .srow a { grid-template-columns: 4rem 1.3fr 1fr auto; }
  .srow-ex { display: flex; flex-direction: column; gap: .3rem; font-size: .9rem; color: var(--ink-2); }
  .srow-ex span::before { content: '— '; color: var(--gold-600); }
  .srow a:hover { padding-left: .8rem; }
}
@media (max-width: 600px) { .srow a { grid-template-columns: 2.2rem 1fr; } .srow-go { display: none; } }

/* ---------------------------------------------------------------- tarjetas de proyecto */
.pgrid { display: grid; gap: 1.6rem; }
@media (min-width: 760px) { .pgrid { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1100px) { .pgrid { grid-template-columns: repeat(3, 1fr); } .pgrid-2 { grid-template-columns: repeat(2, 1fr); } }
.pcard-link { display: flex; flex-direction: column; height: 100%; text-decoration: none; background: var(--white); border-radius: var(--radius-lg); overflow: hidden; box-shadow: 0 0 0 1px rgba(15, 30, 26, .07); transition: box-shadow .35s var(--ease), transform .35s var(--ease); }
.pcard-link:hover { box-shadow: 0 30px 60px -30px rgba(8, 40, 32, .35), 0 0 0 1px rgba(15, 30, 26, .07); transform: translateY(-3px); }
.pcard-media { position: relative; aspect-ratio: 16 / 10; overflow: hidden; background: var(--paper); }
.pcard-media img { height: 100%; object-fit: cover; object-position: top left; transition: transform .8s var(--ease); }
.pcard-link:hover .pcard-media img { transform: scale(1.035); }
.pcard-media .badge { position: absolute; left: 1rem; top: 1rem; }
.pcard-body { padding: 1.5rem 1.5rem 1.7rem; display: flex; flex-direction: column; flex: 1; }
.pcard-body h3 { font-size: 1.3rem; margin-bottom: .6rem; }
.pcard-body p { color: var(--ink-3); font-size: .98rem; }
.pcard-body .more { margin-top: auto; }
.pcard-meta { font-size: .78rem !important; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--green-700) !important; margin-bottom: .6rem; }
.badge { display: inline-flex; align-items: center; gap: .4rem; font-size: .74rem; font-weight: 700; letter-spacing: .04em; padding: .32rem .7rem; border-radius: 999px; background: var(--white); color: var(--ink); white-space: nowrap; box-shadow: 0 0 0 1px rgba(15, 30, 26, .1); }
.badge::before { content: ''; width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
.badge-live { color: var(--live); } .badge-dev { color: var(--dev); } .badge-planned { color: var(--planned); }
.legend { display: flex; gap: .6rem; flex-wrap: wrap; margin-bottom: 2rem; }

/* ---------------------------------------------------------------- episodios */
.egrid { display: grid; gap: 1.6rem; }
@media (min-width: 800px) { .egrid { grid-template-columns: repeat(2, 1fr); } }
.ecard-link { display: block; text-decoration: none; }
.ecard-media { position: relative; border-radius: var(--radius-lg); overflow: hidden; aspect-ratio: 16 / 9; background: var(--green-950); }
.ecard-media img { height: 100%; object-fit: cover; transition: transform .8s var(--ease), opacity .4s; }
.ecard-link:hover .ecard-media img { transform: scale(1.03); opacity: .9; }
.ecard-play { position: absolute; left: 1.1rem; bottom: 1.1rem; display: inline-flex; align-items: center; gap: .55rem; background: var(--gold); color: var(--green-950); font-weight: 800; font-size: .86rem; padding: .55rem .95rem .55rem .75rem; border-radius: 999px; font-variant-numeric: tabular-nums; }
.ecard-play .ico { width: 16px; height: 16px; }
.ecard-body { padding: 1.3rem .2rem 0; }
.ecard-meta { font-size: .78rem !important; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--gold) !important; margin-bottom: .55rem; }
.ecard-body h3 { font-size: clamp(1.25rem, 1.1rem + .6vw, 1.6rem); margin-bottom: .5rem; }
.ecard-body p { margin: 0; }
.section:not(.dark) .ecard-meta { color: var(--green-700) !important; }

/* ---------------------------------------------------------------- sobre (home) */
.about-in { display: grid; gap: 3rem; align-items: center; }
@media (min-width: 900px) { .about-in { grid-template-columns: 1fr 1fr; gap: 5rem; } }
.about-photo { margin: 0; }
.about-photo img { border-radius: var(--radius-lg); aspect-ratio: 4 / 5; object-fit: cover; }
.about-photo figcaption, .cap { font-size: var(--fs-small); color: var(--ink-3); margin-top: .7rem; }
.dark .about-photo figcaption { color: var(--on-dark-2); }
.principles { display: grid; grid-template-columns: 1fr 1fr; gap: 1.2rem 1.6rem; margin: 2rem 0 2.2rem; }
.principles li { border-top: 1px solid var(--line); padding-top: .9rem; }
.principles strong { display: block; font-size: 1rem; }
.principles span { display: block; color: var(--ink-3); font-size: .93rem; margin-top: .2rem; }
.principles-lg { grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); margin-top: 2.5rem; }
.principles-lg strong { font-size: 1.15rem; }

/* ---------------------------------------------------------------- proceso */
.steps { display: grid; gap: 1.6rem; counter-reset: s; }
@media (min-width: 720px) { .steps { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1100px) { .steps { grid-template-columns: repeat(4, 1fr); } }
.steps li { position: relative; padding: 1.8rem 0 0; border-top: 2px solid var(--green-800); }
.step-num { display: inline-grid; place-items: center; width: 2.6rem; height: 2.6rem; border-radius: 50%; background: var(--green-800); color: var(--on-dark); font-size: .85rem; font-weight: 800; margin-bottom: 1.2rem; font-variant-numeric: tabular-nums; }
.steps h3 { font-size: 1.2rem; margin-bottom: .5rem; }
.steps p { color: var(--ink-3); margin: 0; }
.steps-svc { margin-top: 3rem; }

/* ---------------------------------------------------------------- CTA diagnóstico */
.diag-cta { background: var(--cream); }
.diag-cta-in { background: var(--white); border-radius: var(--radius-lg); padding: clamp(2rem, 1.5rem + 3vw, 4.5rem); display: grid; gap: 2rem; align-items: end; box-shadow: 0 0 0 1px rgba(15, 30, 26, .07); position: relative; overflow: hidden; }
.diag-cta-in::after { content: ''; position: absolute; right: -80px; top: -80px; width: 260px; height: 260px; border-radius: 50%; border: 40px solid var(--gold-100); opacity: .7; pointer-events: none; }
.diag-cta-in > * { position: relative; z-index: 1; }
@media (min-width: 900px) { .diag-cta-in { grid-template-columns: 1.4fr .6fr; } .diag-cta-act { justify-self: end; } }
.ticks { display: flex; flex-wrap: wrap; gap: .5rem 1.4rem; margin-top: 1.4rem; font-size: .92rem; font-weight: 600; color: var(--ink-2); }
.ticks li::before { content: '✓'; color: var(--gold-600); margin-right: .45rem; font-weight: 800; }
.paper + .diag-cta, .section.paper.diag-cta { background: var(--paper); }

/* ---------------------------------------------------------------- cierre */
.closing { background: var(--green-900); color: var(--on-dark); padding: clamp(5rem, 4rem + 7vw, 10rem) 0; position: relative; overflow: hidden; }
.closing::before { content: ''; position: absolute; inset: auto -10% -60% -10%; height: 120%; background: radial-gradient(50% 50% at 50% 50%, rgba(44, 110, 92, .45), transparent 70%); pointer-events: none; }
.closing-in { position: relative; text-align: center; display: flex; flex-direction: column; align-items: center; }
.closing-logo { margin-bottom: 2.6rem; }
.closing-logo img { height: 52px; width: auto; }
.closing h2 { max-width: 15ch; color: var(--on-dark); }
.closing-act { margin-top: 2.8rem; display: flex; flex-direction: column; align-items: center; gap: 1.2rem; }

/* ---------------------------------------------------------------- pie */
.site-footer { background: var(--green-950); color: var(--on-dark-2); padding: clamp(3.5rem, 3rem + 3vw, 5.5rem) 0 2rem; font-size: .95rem; }
.page-home .site-footer { border-top: 1px solid var(--line-dark); }
.foot-top { display: grid; gap: 2.5rem; padding-bottom: 3rem; border-bottom: 1px solid var(--line-dark); }
@media (min-width: 900px) { .foot-top { grid-template-columns: 1.5fr 1fr 1fr 1.1fr; gap: 3rem; } }
.foot-brand img { height: 40px; width: auto; margin-bottom: 1.4rem; }
.foot-brand p { max-width: 34ch; }
.foot-tag { font-size: .75rem; letter-spacing: .18em; text-transform: uppercase; font-weight: 700; color: var(--gold); }
.foot-col h2 { font-size: .78rem; letter-spacing: .16em; text-transform: uppercase; color: var(--on-dark); margin-bottom: 1.1rem; font-weight: 700; }
.foot-col li { margin-bottom: .55rem; }
.foot-col a { text-decoration: none; display: inline-flex; align-items: center; gap: .4rem; }
.foot-col a:hover { color: var(--on-dark); text-decoration: underline; }
.foot-bottom { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 1rem 2rem; padding-top: 1.6rem; font-size: .86rem; }
.foot-bottom p { margin: 0; }
.foot-links, .foot-langs { display: flex; gap: 1.2rem; flex-wrap: wrap; align-items: center; }
.foot-langs span { color: var(--on-dark); font-weight: 700; }
.foot-langs a, .foot-links a { text-decoration: none; }
.foot-langs a:hover, .foot-links a:hover { color: var(--on-dark); }

/* ---------------------------------------------------------------- cookies */
.cookie { position: fixed; z-index: 60; left: var(--gutter); right: var(--gutter); bottom: max(1rem, env(safe-area-inset-bottom)); max-width: 560px; margin-left: auto; background: var(--white); color: var(--ink); border-radius: var(--radius-lg); padding: 1.3rem 1.4rem; box-shadow: 0 30px 70px -25px rgba(8, 40, 32, .45), 0 0 0 1px rgba(15, 30, 26, .08); font-size: .93rem; }
.cookie p { margin: 0 0 1rem; color: var(--ink-2); }
.cookie-actions { display: flex; gap: .6rem; justify-content: flex-end; flex-wrap: wrap; }

/* ---------------------------------------------------------------- páginas interiores */
.phead { padding: clamp(2.5rem, 2rem + 3vw, 5rem) 0 clamp(2rem, 1.5rem + 2vw, 3.5rem); }
.dark-head { background: var(--green-900); color: var(--on-dark); padding-top: var(--header-h); }
.dark-head .phead-lead { color: var(--on-dark-2); }
.phead-title { max-width: 20ch; }
.phead-lead { margin-top: 1.5rem; }
.phead-in.has-aside { display: grid; gap: 2.5rem; }
@media (min-width: 960px) { .phead-in.has-aside { grid-template-columns: 1.4fr .8fr; align-items: end; gap: 4rem; } }
.phead-actions { display: flex; flex-wrap: wrap; gap: .8rem; margin-top: 2rem; }
.crumbs { margin-bottom: 2rem; font-size: .84rem; }
.crumbs ol { display: flex; flex-wrap: wrap; gap: .4rem; color: var(--ink-3); }
.crumbs li + li::before { content: '/'; margin-right: .4rem; opacity: .5; }
.crumbs a { text-decoration: none; }
.crumbs a:hover { text-decoration: underline; }
.dark .crumbs ol, .dark-head .crumbs ol { color: var(--on-dark-2); }
.facts { margin: 0; display: grid; gap: 0; background: var(--white); border-radius: var(--radius-lg); padding: .4rem 1.4rem; box-shadow: 0 0 0 1px rgba(15, 30, 26, .07); }
.facts div { display: grid; grid-template-columns: 7.5rem 1fr; gap: 1rem; padding: .9rem 0; border-bottom: 1px solid var(--line); }
.facts div:last-child { border-bottom: 0; }
.facts dt { font-size: .78rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--ink-3); padding-top: .15rem; }
.facts dd { margin: 0; font-weight: 600; overflow-wrap: anywhere; }
.svc-hero-img { margin: 0; }
.svc-hero-img img { border-radius: var(--radius-lg); aspect-ratio: 21 / 9; object-fit: cover; }
@media (max-width: 700px) { .svc-hero-img img { aspect-ratio: 4 / 3; } }
.two-col { display: grid; gap: 2rem 4rem; }
@media (min-width: 900px) { .two-col { grid-template-columns: 1fr 1fr; } }
.compare { display: grid; gap: 1.2rem; }
@media (min-width: 800px) { .compare { grid-template-columns: 1fr 1fr; } }
.compare-col { border-radius: var(--radius-lg); padding: clamp(1.5rem, 1rem + 2vw, 2.5rem); }
.compare-col h3 { font-size: .8rem; letter-spacing: .16em; text-transform: uppercase; margin-bottom: 1.3rem; }
.compare-col li { padding: .85rem 0 .85rem 1.8rem; border-top: 1px solid; position: relative; }
.compare-col li::before { position: absolute; left: 0; top: .85rem; font-weight: 800; }
.compare-today { background: var(--paper); }
.compare-today h3 { color: var(--ink-3); }
.compare-today li { border-color: var(--line); color: var(--ink-2); }
.compare-today li::before { content: '—'; color: var(--ink-3); }
.compare-better { background: var(--green-900); color: var(--on-dark); }
.compare-better h3 { color: var(--gold); }
.compare-better li { border-color: var(--line-dark); }
.compare-better li::before { content: '✓'; color: var(--gold); }
.benefits { display: grid; gap: 1.2rem; margin: 2.5rem 0 4rem; }
@media (min-width: 720px) { .benefits { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1100px) { .benefits { grid-template-columns: repeat(4, 1fr); } }
.benefits li { background: var(--white); border-radius: var(--radius); padding: 1.6rem; box-shadow: 0 0 0 1px rgba(15, 30, 26, .07); }
.benefits h3 { font-size: 1.1rem; margin-bottom: .5rem; }
.benefits p { margin: 0; color: var(--ink-3); font-size: .97rem; }
.example { display: grid; gap: 2rem; align-items: center; margin-bottom: 4rem; }
@media (min-width: 900px) { .example { grid-template-columns: .9fr 1.1fr; gap: 4rem; } }
.example figure { margin: 0; }
.example img { border-radius: var(--radius-lg); aspect-ratio: 4 / 3; object-fit: cover; object-position: top; }
.example-text { font-size: var(--fs-lead); line-height: 1.55; }
.tools h3 { font-size: .8rem; letter-spacing: .14em; text-transform: uppercase; color: var(--ink-3); margin-bottom: 1rem; }
.chips { display: flex; flex-wrap: wrap; gap: .5rem; }
.chips li { padding: .45rem .9rem; border-radius: 999px; background: var(--paper); font-size: .9rem; font-weight: 600; color: var(--ink-2); }
.faq-wrap { max-width: 900px; }
.faq { margin-top: 2rem; border-top: 1px solid var(--line); }
.faq details { border-bottom: 1px solid var(--line); }
.faq summary { cursor: pointer; list-style: none; padding: 1.4rem 3rem 1.4rem 0; font-weight: 700; font-size: 1.08rem; position: relative; }
.faq summary::-webkit-details-marker { display: none; }
.faq summary::after { content: ''; position: absolute; right: .4rem; top: 50%; width: 14px; height: 14px; margin-top: -7px; background: linear-gradient(currentColor, currentColor) center / 14px 2px no-repeat, linear-gradient(currentColor, currentColor) center / 2px 14px no-repeat; transition: transform .3s var(--ease); color: var(--green-700); }
.faq details[open] summary::after { transform: rotate(45deg); }
.faq details p { margin: 0 0 1.5rem; color: var(--ink-2); max-width: 70ch; }
.other-svc ul { display: flex; flex-wrap: wrap; gap: .6rem; }
.other-svc a { display: inline-flex; align-items: center; gap: .6rem; padding: .7rem 1.1rem; border-radius: 999px; background: var(--white); box-shadow: 0 0 0 1px rgba(15, 30, 26, .08); text-decoration: none; font-weight: 600; font-size: .93rem; }
.other-svc a span { color: var(--gold-600); font-size: .8rem; font-weight: 800; }
.other-svc a:hover { box-shadow: 0 0 0 1.5px var(--green-800); }
.other-svc .ico { width: 16px; height: 16px; }

.svc-grid { display: grid; gap: 1.6rem; }
@media (min-width: 760px) { .svc-grid { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1100px) { .svc-grid { grid-template-columns: repeat(3, 1fr); } }
.svc-card a { display: flex; flex-direction: column; height: 100%; background: var(--white); border-radius: var(--radius-lg); overflow: hidden; text-decoration: none; box-shadow: 0 0 0 1px rgba(15, 30, 26, .07); transition: transform .35s var(--ease), box-shadow .35s var(--ease); }
.svc-card a:hover { transform: translateY(-3px); box-shadow: 0 30px 60px -30px rgba(8, 40, 32, .35), 0 0 0 1px rgba(15, 30, 26, .07); }
.svc-card-media { aspect-ratio: 16 / 10; overflow: hidden; background: var(--paper); }
.svc-card-media img { height: 100%; object-fit: cover; }
.svc-card-body { padding: 1.5rem; display: flex; flex-direction: column; flex: 1; }
.svc-num { font-size: .8rem; font-weight: 800; color: var(--gold-600); margin-bottom: .6rem; }
.svc-card-body h2 { margin-bottom: .6rem; }
.svc-card-body p { color: var(--ink-3); }
.svc-card-body .more { margin-top: auto; padding-top: 1rem; }
.mini li { font-size: .9rem; color: var(--ink-2); padding: .3rem 0; border-top: 1px solid var(--line); }

/* proyecto */
.gallery { display: grid; gap: 1.4rem; }
@media (min-width: 900px) { .gallery { grid-template-columns: 1.6fr 1fr; align-items: start; } .gallery-portrait { grid-template-columns: repeat(2, minmax(0, 360px)); justify-content: center; } }
.gal-item { margin: 0; }
.gal-item img { border-radius: var(--radius); box-shadow: 0 20px 50px -30px rgba(8, 40, 32, .45), 0 0 0 1px rgba(15, 30, 26, .08); }
.gal-item figcaption { font-size: var(--fs-small); color: var(--ink-3); margin-top: .7rem; }
.gal-item.portrait { max-width: 360px; margin-inline: auto; }
.note { font-size: var(--fs-small); color: var(--ink-3); margin-top: 1.6rem; padding-left: 1rem; border-left: 2px solid var(--gold); }
.story { display: grid; gap: 2rem; }
@media (min-width: 900px) { .story { grid-template-columns: repeat(3, 1fr); gap: 3rem; } }
.story h2 { margin-bottom: .8rem; }
.story p { color: var(--ink-2); }
.features { margin-top: 2rem; border-top: 1px solid var(--line); }
.features li { display: flex; justify-content: space-between; align-items: flex-start; gap: 1.5rem; padding: 1.4rem 0; border-bottom: 1px solid var(--line); }
.features h3 { font-size: 1.1rem; margin-bottom: .3rem; }
.features p { margin: 0; color: var(--ink-3); max-width: 70ch; }
.results { margin-top: 2.5rem; background: var(--white); border-radius: var(--radius-lg); padding: 1.8rem; box-shadow: 0 0 0 1px rgba(15, 30, 26, .07); }
.results p { margin: .6rem 0 0; color: var(--ink-2); }

/* episodio */
.ep-head { padding: calc(var(--header-h) + 2.5rem) 0 3rem; }
.ep-head .h1 { max-width: 22ch; }
.ep-head .lead { margin-top: 1.2rem; }
.player { margin-top: 2.5rem; border-radius: var(--radius-lg); overflow: hidden; background: #000; aspect-ratio: 16 / 9; box-shadow: 0 40px 80px -40px rgba(0, 0, 0, .7); }
.player video { width: 100%; height: 100%; }
.ep-meta { margin-top: 1rem; font-size: var(--fs-small); }
.ep-body { display: grid; gap: 3rem; }
@media (min-width: 960px) { .ep-body { grid-template-columns: 1.5fr .8fr; gap: 5rem; } .ep-aside { position: sticky; top: calc(var(--header-h) + 2rem); align-self: start; } }
.ep-aside h2 { margin-bottom: 1rem; }
.ep-aside h2 + ul { margin-bottom: 2.4rem; }
.sources li, .notes li { padding: .7rem 0; border-top: 1px solid var(--line); font-size: .93rem; }
.notes li { color: var(--ink-3); }
.transcript p { color: var(--ink-2); }
.callout { background: var(--gold-100); border-radius: var(--radius); padding: 1rem 1.2rem; font-size: .95rem; color: var(--ink); }
.prose { font-size: 1.08rem; line-height: 1.72; }
.prose h2 { font-size: var(--fs-h3); margin: 2.4rem 0 .8rem; }
.prose ul { list-style: disc; padding-left: 1.3rem; margin-bottom: 1.2em; }
.prose blockquote { margin: 2rem 0; padding: .2rem 0 .2rem 1.4rem; border-left: 3px solid var(--gold); font-family: var(--serif); font-style: italic; font-size: 1.4rem; line-height: 1.4; color: var(--green-800); }
.legal h2 { scroll-margin-top: calc(var(--header-h) + 1rem); }

/* sobre */
.founder { display: grid; gap: 2rem; align-items: center; max-width: 980px; }
@media (min-width: 760px) { .founder { grid-template-columns: 180px 1fr; gap: 3.5rem; } }
.founder-mark { width: 160px; height: 160px; border-radius: 50%; background: var(--green-800); color: var(--gold); display: grid; place-items: center; font-family: var(--serif); font-style: italic; font-size: 3.4rem; }
.founder-role { color: var(--green-700); font-weight: 700; margin: .4rem 0 1rem; }
.local { display: grid; gap: 1rem; margin-top: 2rem; }
@media (min-width: 600px) { .local { grid-template-columns: 1fr 1fr; } }
.local li { border-top: 1px solid var(--line-dark); padding-top: .9rem; }
.local strong { display: block; color: var(--gold); font-family: var(--serif); font-style: italic; font-weight: 400; font-size: 1.25rem; }
.local span { color: var(--on-dark-2); font-size: .95rem; }
.ideas { display: grid; gap: 1.6rem; grid-template-columns: repeat(auto-fill, minmax(220px, 300px)); }
.idea { margin: 0; }
.idea img { border-radius: var(--radius); }
.idea figcaption { margin-top: .9rem; display: grid; gap: .2rem; }
.idea figcaption span { font-weight: 700; }
.idea figcaption small { color: var(--ink-3); font-size: .9rem; }

/* blog */
.posts { display: grid; gap: 2rem; }
.post-card a { display: grid; gap: 1.5rem 3rem; text-decoration: none; align-items: center; }
@media (min-width: 800px) { .post-card a { grid-template-columns: .9fr 1.1fr; } }
.post-media img { border-radius: var(--radius-lg); aspect-ratio: 16 / 10; object-fit: cover; }
.post-card h2 { margin-bottom: .8rem; }
.post-card p { color: var(--ink-3); }
.post-hero { margin: 0 0 2.5rem; }
.post-hero img { border-radius: var(--radius-lg); }

/* contacto */
.contact-in { display: grid; gap: 3rem; }
@media (min-width: 960px) { .contact-in { grid-template-columns: 1.3fr .7fr; gap: 4rem; align-items: start; } }
.contact-aside { display: grid; gap: 1.5rem; }
.aside-card { background: var(--green-900); color: var(--on-dark); border-radius: var(--radius-lg); padding: 1.8rem; }
.aside-card p { color: var(--on-dark-2); }
.aside-card h2 { margin-bottom: .6rem; }
.thanks { padding: clamp(5rem, 4rem + 6vw, 9rem) 0; }
.nf-links { margin: 2rem 0; border-top: 1px solid var(--line); }
.nf-links a { display: flex; justify-content: space-between; align-items: center; padding: 1rem 0; border-bottom: 1px solid var(--line); text-decoration: none; font-weight: 600; font-size: 1.1rem; }
.nf-links .ico { width: 18px; height: 18px; }

/* ---------------------------------------------------------------- formularios */
.form { display: grid; gap: 1.2rem 1.4rem; background: var(--white); border-radius: var(--radius-lg); padding: clamp(1.4rem, 1rem + 2vw, 2.4rem); box-shadow: 0 0 0 1px rgba(15, 30, 26, .07); }
@media (min-width: 700px) { .form { grid-template-columns: 1fr 1fr; } }
.field { display: grid; gap: .45rem; }
.field-full { grid-column: 1 / -1; }
.field label { font-weight: 700; font-size: .92rem; }
.field input, .field select, .field textarea { width: 100%; font: inherit; font-size: 1rem; color: var(--ink); background: var(--cream); border: 1.5px solid transparent; border-radius: 12px; padding: .85rem 1rem; min-height: 50px; transition: border-color .2s, background .2s; }
.field textarea { resize: vertical; min-height: 140px; }
.field input:focus, .field select:focus, .field textarea:focus { outline: none; border-color: var(--green-700); background: var(--white); }
.field.invalid input, .field.invalid select, .field.invalid textarea { border-color: #B3261E; background: #FFF6F5; }
.field-error { color: #B3261E; font-size: .86rem; font-weight: 600; }
.field-check { grid-template-columns: auto 1fr; align-items: start; gap: .8rem; }
.field-check input { width: 22px; height: 22px; min-height: 0; margin-top: .15rem; accent-color: var(--green-800); }
.field-check label { font-weight: 500; font-size: .9rem; color: var(--ink-2); }
.field-check .field-error { grid-column: 2; }
.form-foot { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem 1.5rem; }
.form-status { margin: 0; font-weight: 600; font-size: .95rem; }
.form-status.ok { color: var(--live); }
.form-status.err { color: #B3261E; }
.form button[disabled] { opacity: .6; cursor: progress; }

/* ---------------------------------------------------------------- diagnóstico */
.diag { background: var(--white); border-radius: var(--radius-lg); box-shadow: 0 0 0 1px rgba(15, 30, 26, .07); padding: clamp(1.4rem, 1rem + 2.5vw, 3rem); min-height: 380px; }
.diag-progress { height: 6px; background: var(--paper); border-radius: 99px; overflow: hidden; margin-bottom: 1rem; }
.diag-progress span { display: block; height: 100%; width: 0; background: var(--gold); border-radius: 99px; transition: width .45s var(--ease); }
.diag-step-label { font-size: .82rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--ink-3); margin-bottom: 1.6rem; }
.diag-q { border: 0; margin: 0; padding: 0; min-width: 0; }
.diag-q legend { font-size: var(--fs-h2); font-weight: 700; letter-spacing: -.03em; line-height: 1.12; margin-bottom: .6rem; padding: 0; max-width: 28ch; }
.diag-help { color: var(--ink-3); margin-bottom: 1.6rem; }
.diag-opts { display: grid; gap: .7rem; margin-top: 1.6rem; }
@media (min-width: 700px) { .diag-opts { grid-template-columns: 1fr 1fr; } }
.diag-opt { position: relative; }
.diag-opt input { position: absolute; opacity: 0; inset: 0; width: 100%; height: 100%; margin: 0; cursor: pointer; }
.diag-opt span { display: flex; align-items: center; gap: .9rem; min-height: 58px; padding: .9rem 1.1rem; border-radius: 14px; background: var(--cream); border: 1.5px solid transparent; font-weight: 600; transition: border-color .2s, background .2s; }
.diag-opt span::before { content: ''; flex: none; width: 20px; height: 20px; border-radius: 50%; border: 2px solid var(--ink-3); transition: all .2s; }
.diag-opt input[type="checkbox"] + span::before { border-radius: 6px; }
.diag-opt input:checked + span { border-color: var(--green-800); background: #EAF1EE; }
.diag-opt input:checked + span::before { background: var(--green-800) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5 10.5l3.2 3L15 7' fill='none' stroke='%23fff' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center / 14px no-repeat; border-color: var(--green-800); }
.diag-opt input:focus-visible + span { outline: 2px solid var(--gold); outline-offset: 2px; }
.diag-range { margin-top: 2rem; display: grid; gap: 1rem; }
.diag-range output { font-size: clamp(2.4rem, 2rem + 2vw, 3.6rem); font-weight: 800; letter-spacing: -.04em; color: var(--green-800); font-variant-numeric: tabular-nums; line-height: 1; }
.diag-range output small { font-size: 1rem; font-weight: 600; color: var(--ink-3); letter-spacing: 0; margin-left: .4rem; }
.diag-range input[type="range"] { width: 100%; accent-color: var(--green-800); height: 32px; }
.diag-range-num { display: flex; align-items: center; gap: .6rem; font-size: .9rem; color: var(--ink-3); }
.diag-range-num input { width: 6.5rem; font: inherit; padding: .5rem .7rem; border-radius: 10px; border: 1.5px solid var(--line); background: var(--cream); }
.diag-nav { display: flex; justify-content: space-between; gap: 1rem; margin-top: 2.5rem; padding-top: 1.5rem; border-top: 1px solid var(--line); }
.diag-err { color: #B3261E; font-weight: 600; margin-top: 1rem; }
.diag-intro p { color: var(--ink-2); }
/* informe */
.rep-head { display: grid; gap: 2rem; padding-bottom: 2.5rem; border-bottom: 1px solid var(--line); }
@media (min-width: 900px) { .rep-head { grid-template-columns: 1.3fr .7fr; align-items: end; } }
.rep-big { font-size: clamp(3rem, 2rem + 5vw, 6rem); font-weight: 800; letter-spacing: -.05em; line-height: .95; color: var(--green-800); font-variant-numeric: tabular-nums; margin: .4rem 0; }
.rep-big small { font-size: .3em; letter-spacing: 0; font-weight: 600; color: var(--ink-3); margin-left: .3rem; }
.rep-sub { font-size: 1.15rem; font-weight: 600; color: var(--ink-2); }
.rep-kpis { display: grid; gap: .8rem; }
.rep-kpi { background: var(--cream); border-radius: var(--radius); padding: 1rem 1.2rem; }
.rep-kpi strong { display: block; font-size: 1.5rem; letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
.rep-kpi span { font-size: .88rem; color: var(--ink-3); }
.rep-sec { padding: 2.4rem 0; border-bottom: 1px solid var(--line); }
.rep-sec h3 { font-size: 1.3rem; margin-bottom: 1.4rem; }
.bars { display: grid; gap: 1.2rem; }
.bar-row { display: grid; gap: .4rem; }
.bar-label { display: flex; justify-content: space-between; gap: 1rem; font-weight: 600; font-size: .95rem; }
.bar-label span:last-child { font-variant-numeric: tabular-nums; color: var(--ink-2); white-space: nowrap; }
.bar { position: relative; height: 12px; background: var(--paper); border-radius: 99px; overflow: hidden; }
.bar i { position: absolute; top: 0; bottom: 0; left: 0; border-radius: 99px; transition: width .7s var(--ease); }
.bar .b-high { background: var(--gold-100); }
.bar .b-low { background: var(--gold); }
.bar-text { font-size: .9rem; color: var(--ink-3); margin: 0; }
.scores { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); }
.score { background: var(--cream); border-radius: var(--radius); padding: 1.1rem; }
.score strong { display: block; font-size: 1.8rem; letter-spacing: -.03em; color: var(--green-800); font-variant-numeric: tabular-nums; }
.score span { font-size: .88rem; color: var(--ink-3); font-weight: 600; }
.score-meter { height: 5px; border-radius: 99px; background: var(--paper); margin-top: .7rem; overflow: hidden; }
.score-meter i { display: block; height: 100%; background: var(--green-700); }
.score-overall { background: var(--green-900); color: var(--on-dark); }
.score-overall strong { color: var(--gold); }
.score-overall span { color: var(--on-dark-2); }
.prio { counter-reset: p; display: grid; gap: .8rem; }
.prio li { counter-increment: p; display: grid; grid-template-columns: 2.4rem 1fr; gap: .8rem; align-items: start; }
.prio li::before { content: counter(p); display: grid; place-items: center; width: 2.2rem; height: 2.2rem; border-radius: 50%; background: var(--green-800); color: var(--on-dark); font-weight: 800; font-size: .9rem; }
.prio strong { display: block; }
.prio span { color: var(--ink-3); font-size: .95rem; }
.integ li { padding: .8rem 0 .8rem 1.6rem; border-top: 1px solid var(--line); position: relative; }
.integ li::before { content: '↔'; position: absolute; left: 0; color: var(--gold-600); font-weight: 800; }
.assump { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); margin-top: 1.4rem; }
.assump label { display: grid; gap: .35rem; font-size: .88rem; font-weight: 600; color: var(--ink-2); }
.assump input { font: inherit; font-size: 1rem; padding: .65rem .8rem; border-radius: 10px; border: 1.5px solid var(--line); background: var(--cream); width: 100%; }
.assump input:focus { outline: none; border-color: var(--green-700); background: var(--white); }
.rep-formula { margin-top: 1.4rem; font-size: .93rem; color: var(--ink-3); }
.rep-formula summary { cursor: pointer; font-weight: 700; color: var(--green-700); }
.rep-disclaimer { margin-top: 2rem; font-size: .92rem; color: var(--ink-2); background: var(--gold-100); border-radius: var(--radius); padding: 1.1rem 1.3rem; }
.rep-actions { display: flex; flex-wrap: wrap; gap: .8rem; margin-top: 2rem; }
.diag-request { margin-top: 2rem; display: grid; gap: 2rem; }
@media (min-width: 960px) { .diag-request { grid-template-columns: .8fr 1.2fr; gap: 3rem; align-items: start; } }
.diag-request-copy p { color: var(--ink-2); margin-top: 1rem; }

/* ---------------------------------------------------------------- animaciones de entrada */
.js .reveal { opacity: 0; transform: translateY(22px); transition: opacity .9s var(--ease) var(--d, 0ms), transform .9s var(--ease) var(--d, 0ms); }
.js .reveal.in { opacity: 1; transform: none; }
.js .hero-title, .js .hero-text, .js .hero-actions, .js .hero-tag { animation: rise 1.1s var(--ease) both; }
.js .hero-text { animation-delay: .15s; } .js .hero-actions { animation-delay: .3s; } .js .hero-tag { animation-delay: .45s; }
@keyframes rise { from { opacity: 0; transform: translateY(26px); } to { opacity: 1; transform: none; } }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; transition-delay: 0s !important; scroll-behavior: auto !important; }
  .js .reveal { opacity: 1; transform: none; }
  .cx-pulses { display: none; }
  .cx-line { stroke-dashoffset: 0; }
  .cx-node, .cx-center { opacity: 1; transform: none; }
}

/* ---------------------------------------------------------------- impresión (informe del diagnóstico) */
@media print {
  .site-header, .site-footer, .cookie, .phead, .rep-actions, .diag-request, .diag-nav, .crumbs, .skip { display: none !important; }
  body { background: #fff; padding: 0; font-size: 11pt; }
  .diag { box-shadow: none; padding: 0; }
  .section { padding: 0; }
  .rep-sec { break-inside: avoid; padding: 1.2rem 0; }
  .assump input { border: 0; background: none; padding: 0; }
  .js .reveal { opacity: 1; transform: none; }
}
.section > .wrap > h2.h2 { margin-bottom: clamp(1.6rem, 1.2rem + 1.5vw, 2.6rem); }
```

### `web/assets/js/site.js` (completo)
```javascript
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
```

---

## ANEXO E — Informe de entrega de la web principal (1 de diciembre de 2026)

> Histórico: desde entonces la web se publicó. Lo pendiente de privacidad es justo el punto 3.2 de este encargo.

### Rediseño integral de Engrana · informe de entrega (1 de diciembre de 2026)

Rama: `claude/engrana-ia-video-production-7qozc0`. **No se ha publicado en producción.** Producción sigue sirviendo la web anterior (despliegue `6b00a4dfbb927938de6d9301`).

#### 1. Qué ha cambiado
- Arquitectura: de HTML suelto en la raíz a un **generador estático sin dependencias** (`web/build.mjs`) que produce `dist/`. Contenidos separados por idioma en `web/content/`.
- Identidad: verde profundo `#082820`/`#103D33`, crema `#F5F3EC`, oro `#E5A52F` solo en acentos; Manrope + cursiva editorial Newsreader (fuentes autoalojadas); secciones claras y oscuras alternas; logotipo **original** (PNG/WebP a partir de los archivos limpios, sin redibujar). El logo SVG redibujado de la web anterior ya no se usa.
- Idiomas: ES/EN/DE completos con slugs traducidos, selector a página equivalente, hreflang + x-default, sitemap multilingüe, OG por idioma.
- Navegación: Inicio, Soluciones (megamenú con las 5), Proyectos, Lo que está cambiando, Sobre Engrana, Contacto + CTA «Diagnóstico gratuito».

#### 2. Qué se ha creado (67 páginas: 22 por idioma + 404)
Portada con los 10 bloques pedidos · Soluciones + 5 páginas de servicio (problema, hoy/con Engrana, por qué, cómo, beneficios, ejemplo, herramientas, FAQ, relacionados) · Proyectos + INOX-BRICO, Gaspar Picó SL, Taxi 25 Muro con estado por funcionalidad (en uso / en desarrollo / previsto) · Lo que está cambiando + episodios 01 y 02 (vídeo propio, fuentes, notas, transcripción traducida) · Sobre Engrana · Blog + artículo · Diagnóstico interactivo · Contacto · Gracias · Privacidad y cookies · 404 por idioma.

#### 3. Qué está terminado y probado
- **Diagnóstico**: 12 preguntas progresivas con barra de progreso, atrás/adelante (conserva respuestas), informe visual antes de pedir datos (rango de horas/semana y año, coste editable, áreas, madurez, prioridades, integraciones según herramientas), supuestos editables con recálculo al momento, fórmula visible, tope de prudencia del 35 % de horas de oficina, aviso de que no es una promesa de ahorro, guardar como PDF, solicitud del informe completo. Sin IA simulada: todo es cálculo local. 12 pruebas unitarias + prueba de punta a punta con Playwright.
- **Formularios**: validación localizada, honeypot, revalidación en servidor (`submission-created.js`, 4 pruebas nuevas), envío AJAX comprobado contra un servidor local (llega `form-name=diagnostico`, `tipo`, `idioma`, `informe`).
- **Calidad**: 62 páginas rastreadas sin errores de consola, sin enlaces internos rotos, un solo h1, todas las imágenes con alt, hreflang válidos, sin desbordamiento horizontal a 375 px.
- **Lighthouse (móvil, servidor local sin compresión)**: rendimiento 96–98, accesibilidad 100, buenas prácticas 100, SEO 100. CLS 0–0,004. LCP 2,3–2,6 s sin compresión; en Netlify (Brotli + HTTP/2) debería quedar por debajo de 2,5 s, pero no lo he medido en producción.
- Pruebas totales del repositorio: **43/43**.

#### 4. Conexiones verificadas y no verificadas
| Conexión | Estado |
|---|---|
| Envío del formulario al endpoint de Netlify | Verificado en local (petición correcta). **No** verificado contra Netlify real: necesita un despliegue de vista previa. |
| Aviso por correo a info@engrana-mallorca.com | **No verificable** con las herramientas disponibles: revisar en Netlify → Forms → `diagnostico` → notificaciones. |
| Etiqueta de Google Ads tras aceptar cookies | Código revisado; no probado contra Google. |
| Diagnóstico anterior (`/diagnostico/`) y su webhook | Conservado sin cambios; sus 27 pruebas siguen pasando. |

#### 5. Problemas pendientes
- Privacidad: titular, NIF, domicilio, proveedor de correo y plazo de conservación están marcados **PENDIENTE** (no se han inventado). Es un bloqueo legal para publicar.
- Material visual provisional de archivo licenciado: ver `GRABACIONES.md`. No hay retrato del fundador (se usa un monograma).
- Algunas meta descripciones en alemán superan ligeramente 160 caracteres (Google las recorta; no es un error).
- Las URLs `.html` antiguas de imágenes no listadas podrían dar 404 si estaban enlazadas desde fuera.
- El vídeo de los episodios se sirve en 720p desde Netlify (13–15 MB); si crece la serie, conviene un alojamiento de vídeo.

#### 6. Intervenciones humanas necesarias
1. Completar los datos legales de `web/content/legal.mjs`.
2. Revisar textos (sobre todo EN/DE) y la historia de «Sobre Engrana».
3. Abrir un despliegue de vista previa de la rama, enviar un formulario real de contacto y otro de informe, y confirmar que llegan al correo.
4. Decidir si `/diagnostico/` (versión anterior) se redirige a la nueva.
5. Grabar el material de `GRABACIONES.md`.

#### 7. Qué falta para publicar
Puntos 1 y 3 anteriores. Después: fusionar la rama en `main`; Netlify construirá con `netlify.toml` (`node web/build.mjs` → `dist`). Vuelta atrás en un clic al despliegue `6b00a4dfbb927938de6d9301` (ver `web/README.md`).

### Grabaciones reales que faltan (para sustituir el material de archivo)

Hoy la web usa fotogramas y clips documentales **licenciados** de Adobe Stock como material provisional (marcados `archivo-licenciado` en `web/assets/media.json`). No hay personas generadas por IA, pero tampoco son de Engrana. Esta es la lista para grabar material propio. Ninguna de estas grabaciones se ha hecho todavía.

**Formato general**: vídeo 4K o 1080p a 25 fps, perfil plano si la cámara lo permite, planos de 8–12 s sin movimientos bruscos, sin audio necesario. Foto en RAW o JPG de máxima calidad, horizontal salvo que se indique. Pedir **consentimiento por escrito** a toda persona reconocible y a la empresa del lugar.

| # | Dónde se usa | Qué grabar | Formato | Sustituye a |
|---|---|---|---|---|
| 1 | Portada (vídeo de fondo, 15–25 s) | Secuencia de 5–6 planos: nave o almacén real de un cliente; manos preparando un pedido; pantalla con el pipeline de INOX-BRICO (anonimizado); oficina con alguien revisando pedidos; exterior de una empresa en Mallorca al amanecer. Planos lentos, luz natural. | Vídeo horizontal 16:9 **y** versión vertical 9:16 (o encuadre que permita recortar) | `portada-escritorio.mp4`, `portada-movil.mp4` y pósters |
| 2 | Portada · problema | Persona de oficina al teléfono tomando nota de un pedido (de espaldas o de perfil). | Foto horizontal | `st-telefono` |
| 3 | Portada · problema | Pantalla con una hoja de cálculo real de pedidos (datos ocultos o de ejemplo). | Foto, detalle | `st-hoja-calculo` |
| 4 | Automatización | Escaneo o registro de albaranes/papeles en un mostrador. | Foto | `st-escaneo`, `st-papeles` |
| 5 | IA aplicada | Manos en teclado con una bandeja de correo (sin datos reales legibles). | Foto | `st-teclado` |
| 6 | Desarrollo de aplicaciones / Marketing | Jaume trabajando con un cliente delante de una pantalla, en la empresa del cliente. | Foto horizontal + vertical | `st-equipo` |
| 7 | Sobre Engrana | **Retrato de Jaume Moranta** (fundador) en Muro: uno de estudio sobrio y uno en contexto (calle o empresa). | Foto vertical 4:5 y horizontal | El monograma «JM» provisional |
| 8 | Proyecto Gaspar Picó SL | Instalaciones de Gaspar Picó SL (con su permiso): almacén, mostrador, oficina. | Fotos horizontales | La foto aérea de Muro (hoy se indica que es de la zona, no de la empresa) |
| 9 | Proyecto Taxi 25 Muro | Taxista usando la aplicación en el móvil dentro del vehículo (pantalla con datos de ejemplo). | Foto vertical y horizontal | Solo capturas |
| 10 | Episodios | Presentación breve de Jaume a cámara (opcional) para abrir futuros episodios con voz propia. | Vídeo 16:9 con audio limpio | — |

Al recibir el material: pasarlo por `web/tools/media.py` (o generar los anchos 640/1280/1920 en AVIF, WebP y JPG), mantener el nombre de archivo y cambiar `kind` a `real` en `media.json`.

fin
