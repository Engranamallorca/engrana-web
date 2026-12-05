// Portadas (vertical 1080×1920 y horizontal 1920×1080) a partir de un fotograma del propio anuncio.
import { createRequire } from 'module'; import path from 'path'; import url from 'url'; import fs from 'fs';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const ROOT = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), '..', '..');
const UI = 'file://' + path.join(ROOT, 'MOTION_GRAPHICS', 'ui', 'cover.html');
const T1 = '¿Cuántos <span class="g">clientes</span> están olvidándose de tu empresa?';
const T2 = 'Tienes clientes que podrían volver a comprarte. <span class="g">Pero nadie les está escribiendo.</span>';
const b = await chromium.launch();
for (const [fmt, w, h] of [['v', 1080, 1920], ['h', 1920, 1080]]) {
  for (const [name, title, fs_] of [['', T1, null], ['_alternativa', T2, fmt === 'v' ? '84px' : '76px']]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.goto(UI); await p.evaluate(() => document.fonts.ready);
    const bg = 'file://' + path.join(ROOT, 'PORTADAS', `_fondo_${fmt}.jpg`);
    await p.evaluate(([bg, f, t, s]) => { window.make(bg, f, t); if (s) document.getElementById('t').style.fontSize = s; }, [bg, fmt, title, fs_]);
    await p.waitForTimeout(300);
    const out = path.join(ROOT, 'PORTADAS', `portada${name}_${fmt === 'v' ? 'vertical_1080x1920' : 'horizontal_1920x1080'}.jpg`);
    await p.screenshot({ path: out, type: 'jpeg', quality: 93 }); console.log(out); await p.close();
  }
}
await b.close();
