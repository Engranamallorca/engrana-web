// QA local de dist/: enlaces internos, recursos, errores de consola, hreflang y capturas.
// Uso: node web/tools/qa.mjs [carpeta-capturas]
import { createRequire } from 'node:module';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const DIST = path.join(ROOT, 'dist');
const SHOTS = process.argv[2] || '';
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.xml': 'application/xml', '.txt': 'text/plain' };
const resolveFile = (u) => { let p = path.join(DIST, decodeURIComponent(u.split('?')[0])); if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html'); return fs.existsSync(p) ? p : null; };
const server = http.createServer((req, res) => {
  if (req.method === 'POST') { let b = ''; req.on('data', (c) => (b += c)); req.on('end', () => { fs.appendFileSync(path.join(ROOT, 'dist/.posts.log'), b + '\n'); res.writeHead(200); res.end('ok'); }); return; }
  const f = resolveFile(req.url);
  if (!f) { res.writeHead(404); return res.end('404'); }
  const data = fs.readFileSync(f);
  const range = req.headers.range;
  const type = TYPES[path.extname(f)] || 'application/octet-stream';
  if (range) { const [s, e] = range.replace('bytes=', '').split('-'); const start = +s, end = e ? +e : data.length - 1; res.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${start}-${end}/${data.length}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1 }); return res.end(data.subarray(start, end + 1)); }
  res.writeHead(200, { 'Content-Type': type, 'Content-Length': data.length }); res.end(data);
}).listen(0);
const base = `http://127.0.0.1:${server.address().port}`;
const pages = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) { if (!['assets', 'diagnostico', 'img'].includes(e.name)) walk(p); } else if (e.name === 'index.html') pages.push('/' + path.relative(DIST, d).split(path.sep).join('/') + (d === DIST ? '' : '/')); } })(DIST);
const problems = [];
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1366, height: 860 } });
const page = await ctx.newPage();
let current = '';
page.on('console', (m) => { if (m.type() === 'error') problems.push(`[consola] ${current}: ${m.text()}`); });
page.on('pageerror', (e) => problems.push(`[js] ${current}: ${e.message}`));
page.on('requestfailed', (r) => { if (r.url().startsWith(base) && !r.url().endsWith('.mp4')) problems.push(`[fallo] ${current}: ${r.url()}`); });
page.on('response', (r) => { if (r.url().startsWith(base) && r.status() >= 400) problems.push(`[${r.status()}] ${current}: ${r.url().replace(base, '')}`); });
const linkSet = new Set();
for (const p of pages) {
  current = p;
  await page.goto(base + p, { waitUntil: 'load' });
  const info = await page.evaluate(() => ({
    links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
    h1: document.querySelectorAll('h1').length,
    alt: [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).length,
    hreflang: [...document.querySelectorAll('link[hreflang]')].map((l) => l.href),
    canonical: document.querySelector('link[rel=canonical]')?.href,
    title: document.title, desc: document.querySelector('meta[name=description]')?.content || '',
    overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
  }));
  if (info.h1 !== 1) problems.push(`[h1] ${p}: ${info.h1} h1`);
  if (info.alt) problems.push(`[alt] ${p}: ${info.alt} imágenes sin alt`);
  if (info.desc.length < 50 || info.desc.length > 170) problems.push(`[meta] ${p}: descripción de ${info.desc.length} caracteres`);
  if (info.title.length > 75) problems.push(`[title] ${p}: título de ${info.title.length} caracteres`);
  if (info.overflow) problems.push(`[overflow] ${p}: desbordamiento horizontal (escritorio)`);
  info.links.forEach((l) => linkSet.add(l.split('#')[0]));
  for (const h of info.hreflang) { const u = new URL(h); if (!resolveFile(u.pathname)) problems.push(`[hreflang] ${p}: ${u.pathname} no existe`); }
}
for (const l of linkSet) {
  if (!l || l.startsWith('http') || l.startsWith('mailto:')) continue;
  if (!resolveFile(l)) problems.push(`[enlace roto] ${l}`);
}
// Móvil: desbordamiento horizontal
const mob = await browser.newContext({ viewport: { width: 375, height: 760 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const mp = await mob.newPage();
for (const p of pages) {
  await mp.goto(base + p, { waitUntil: 'load' });
  const o = await mp.evaluate(() => { const w = document.documentElement.clientWidth; return [...document.querySelectorAll('body *')].filter((e) => { const r = e.getBoundingClientRect(); return r.right > w + 1 && getComputedStyle(e).position !== 'fixed' && !e.closest('.hp,.sr,.mega,.nav'); }).slice(0, 3).map((e) => e.tagName + '.' + e.className); });
  if (o.length) problems.push(`[overflow móvil] ${p}: ${o.join(', ')}`);
}
if (SHOTS) {
  fs.mkdirSync(SHOTS, { recursive: true });
  const list = ['/es/', '/es/soluciones/automatizacion-empresarial/', '/es/proyectos/inox-brico/', '/es/diagnostico/', '/en/', '/de/lo-que-esta-cambiando/'.replace('lo-que-esta-cambiando', 'was-sich-veraendert')];
  for (const [name, c] of [['escritorio', ctx], ['movil', mob]]) {
    const pg = await c.newPage();
    for (const u of list) {
      await pg.goto(base + u, { waitUntil: 'load' });
      await pg.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } window.scrollTo(0, 0); });
      await pg.waitForTimeout(500);
      await pg.screenshot({ path: path.join(SHOTS, `${name}${u.replace(/\//g, '_')}.jpg`), fullPage: true, type: 'jpeg', quality: 70 });
    }
  }
}
await browser.close(); server.close();
console.log(`${pages.length} páginas revisadas, ${linkSet.size} enlaces únicos.`);
console.log(problems.length ? problems.join('\n') : 'Sin problemas detectados.');
process.exitCode = problems.length ? 1 : 0;
