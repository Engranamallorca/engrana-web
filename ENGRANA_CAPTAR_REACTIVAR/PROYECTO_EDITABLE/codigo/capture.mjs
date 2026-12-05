// Captura fotograma a fotograma de la interfaz (MOTION_GRAPHICS/ui/ui.html) con Chromium.
// Uso: node capture.mjs <trabajos.json>   — cada trabajo: {scene, mode, t0, fmt, w, h, times:[...], out:"dir/%05d.jpg"|png, alpha}
import { createRequire } from 'module';
import fs from 'fs'; import path from 'path'; import url from 'url';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = path.dirname(url.fileURLToPath(import.meta.url));
const ROOT = path.resolve(here, '..', '..');
const UI = 'file://' + path.join(ROOT, 'MOTION_GRAPHICS', 'ui', 'ui.html');
const jobs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const TL = JSON.parse(fs.readFileSync(path.join(ROOT, 'PROYECTO_EDITABLE', 'build', 'timeline.json'), 'utf8')); const cues = TL.C;
const PAR = +(process.env.PAR || 4);
const browser = await chromium.launch();
async function run(job) {
  const page = await browser.newPage({ viewport: { width: job.w, height: job.h }, deviceScaleFactor: 1 });
  await page.goto(UI); await page.evaluate(() => document.fonts.ready);
  await page.evaluate(([c, f, s]) => window.setup(c, f, s), [cues, job.fmt, TL.subs]);
  fs.mkdirSync(path.dirname(job.out), { recursive: true });
  for (let i = 0; i < job.times.length; i++) {
    const T = job.times[i];
    await page.evaluate(([s, T, m, t0]) => window.render(s, T, m, t0), [job.scene, T, job.mode || '', job.t0 || 0]);
    const file = job.out.replace('%05d', String(job.idx ? job.idx[i] : i).padStart(5, '0'));
    await page.screenshot({ path: file, type: file.endsWith('.png') ? 'png' : 'jpeg', quality: file.endsWith('.png') ? undefined : 94, omitBackground: !!job.alpha });
  }
  await page.close();
}
const queue = [...jobs]; let done = 0;
await Promise.all(Array.from({ length: PAR }, async () => { while (queue.length) { await run(queue.shift()); done++; process.stdout.write(`\r${done}/${jobs.length} trabajos`); } }));
await browser.close(); console.log('');
