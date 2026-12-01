// Genera las imágenes Open Graph por idioma (1200×630) con Playwright, a partir del logotipo original.
// Uso: node web/tools/og.mjs   (requiere haber ejecutado antes node web/build.mjs)
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'node:fs';
import path from 'node:path';
import { HOME } from '../content/pages.mjs';
import { UI } from '../content/site.mjs';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const A = path.join(ROOT, 'web/assets');
const b64 = (f) => fs.readFileSync(path.join(A, f)).toString('base64');
const font = b64('fonts/manrope-latin-wght-normal.woff2');
const serif = b64('fonts/newsreader-latin-wght-italic.woff2');
const logo = b64('img/logo-engrana-claro-480.png');
const poster = b64('img/portada-poster.jpg');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const lang of ['es', 'en', 'de']) {
  const t = HOME[lang].hero.h1.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  await page.setContent(`<html><head><style>
  @font-face{font-family:M;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:200 800}
  @font-face{font-family:N;font-style:italic;src:url(data:font/woff2;base64,${serif}) format('woff2')}
  body{margin:0;width:1200px;height:630px;background:#082820;font-family:M;color:#F5F3EC;position:relative;overflow:hidden}
  .bg{position:absolute;inset:0;background:url(data:image/jpeg;base64,${poster}) center/cover;opacity:.32}
  .sh{position:absolute;inset:0;background:linear-gradient(90deg,#082820 30%,rgba(8,40,32,.55))}
  .in{position:absolute;inset:64px 72px;display:flex;flex-direction:column;justify-content:space-between}
  img{height:46px;width:auto;align-self:flex-start}
  h1{font-size:${lang === 'de' ? 58 : 60}px;line-height:1.02;letter-spacing:-.035em;font-weight:700;margin:0;max-width:960px}
  em{font-family:N;font-weight:400;color:#E5A52F}
  p{margin:0;font-size:17px;letter-spacing:.2em;text-transform:uppercase;font-weight:700;color:rgba(245,243,236,.75);display:flex;align-items:center;gap:14px}
  p:before{content:'';width:34px;height:2px;background:#E5A52F}
  </style></head><body><div class="bg"></div><div class="sh"></div><div class="in"><img src="data:image/png;base64,${logo}"><h1>${t}</h1><p>${UI[lang].tagline}</p></div></body></html>`);
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(A, `img/og-${lang}.jpg`), type: 'jpeg', quality: 86 });
  console.log('og-' + lang + '.jpg');
}
await browser.close();
