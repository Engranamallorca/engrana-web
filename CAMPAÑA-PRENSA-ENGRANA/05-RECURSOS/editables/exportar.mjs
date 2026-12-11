// Exporta cada pieza de campana.html a PNG al tamaño exacto.
// Uso: node exportar.mjs   (desde esta carpeta; requiere Playwright)
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright'); // instalado globalmente (npm i -g playwright)
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const out = (d, f) => path.join(root, d, f);

const piezas = [
  ['linkedin', out('01-LINKEDIN', 'imagen-linkedin.png')],
  ['ig1', out('02-INSTAGRAM', 'carrusel-01.png')],
  ['ig2', out('02-INSTAGRAM', 'carrusel-02.png')],
  ['ig3', out('02-INSTAGRAM', 'carrusel-03.png')],
  ['ig4', out('02-INSTAGRAM', 'carrusel-04.png')],
  ['ig5', out('02-INSTAGRAM', 'carrusel-05.png')],
  ['story_noticia', out('02-INSTAGRAM', 'story-noticia.png')],
  ['story_enlace_limpia', out('02-INSTAGRAM', 'story-enlace.png')],
  ['story_enlace', out('02-INSTAGRAM', 'story-enlace-guia-sticker.png')],
  ['facebook_v', out('03-FACEBOOK', 'imagen-facebook-vertical.png')],
  ['facebook_c', out('03-FACEBOOK', 'imagen-facebook-cuadrada.png')],
  ['whatsapp', out('04-WHATSAPP', 'imagen-whatsapp.png')],
  ['contactos', out('04-WHATSAPP', 'imagen-contactos-1200x630.png')],
];

const only = process.argv.slice(2);
const browser = await chromium.launch();
for (const [p, file] of piezas) {
  if (only.length && !only.includes(p)) continue;
  const page = await browser.newPage({ viewport: { width: 1200, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(here, 'campana.html') + '?p=' + p);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth > 0));
  const [w, h] = await page.evaluate(() => window.__SIZE);
  await page.setViewportSize({ width: w, height: h });
  await page.waitForTimeout(150);
  await page.screenshot({ path: file, clip: { x: 0, y: 0, width: w, height: h } });
  console.log(p, w + 'x' + h, path.relative(root, file));
  await page.close();
}
await browser.close();
