// Calcula las rutas reales de la demo con BRouter (OpenStreetMap + SRTM) y las guarda simplificadas.
// Uso: NODE_USE_ENV_PROXY=1 node productos/src/assets/data/routes/calcular-rutas.mjs   (necesita acceso a brouter.de; la variable solo hace falta detrás de un proxy)
import { writeFileSync } from 'node:fs';
const P = {
  playaMuro: [3.1180, 39.8000], alcudia: [3.1213, 39.8530], portPollenca: [3.0830, 39.9050],
  formentor: [3.2128, 39.9617], pollenca: [3.0158, 39.8771], femenia: [2.9490, 39.8570], lluc: [2.8853, 39.8228],
  muro: [3.0559, 39.7357], sineu: [3.0112, 39.6427], petra: [3.1124, 39.6131], santaMargalida: [3.1028, 39.7023],
  canPicafort: [3.1554, 39.7656], saPobla: [3.0236, 39.7697], calaSantVicenc: [3.0570, 39.9230],
};
const RUTAS = {
  'bahia-cafe': ['playaMuro', 'alcudia', 'portPollenca', 'calaSantVicenc', 'portPollenca', 'alcudia', 'playaMuro'],
  'pla-interior': ['playaMuro', 'muro', 'sineu', 'petra', 'santaMargalida', 'canPicafort', 'playaMuro'],
  'formentor': ['playaMuro', 'alcudia', 'portPollenca', 'formentor', 'portPollenca', 'alcudia', 'playaMuro'],
  'lluc': ['playaMuro', 'saPobla', 'pollenca', 'femenia', 'lluc', 'femenia', 'pollenca', 'alcudia', 'playaMuro'],
};
const dist = (a, b) => { const R = 6371000, r = Math.PI / 180; const dLat = (b[1] - a[1]) * r, dLon = (b[0] - a[0]) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[1] * r) * Math.cos(b[1] * r) * Math.sin(dLon / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); };
for (const [id, pts] of Object.entries(RUTAS)) {
  const lonlats = pts.map(k => P[k].join(',')).join('|');
  const url = `https://brouter.de/brouter?lonlats=${lonlats}&profile=fastbike&alternativeidx=0&format=geojson`;
  const res = await fetch(url); if (!res.ok) throw new Error(id + ' ' + res.status);
  const gj = await res.json(); const f = gj.features[0];
  const c = f.geometry.coordinates; // [lon, lat, ele]
  // Simplificación: un punto cada ~60 m
  const out = [c[0]]; let acc = 0;
  for (let i = 1; i < c.length; i++) { acc += dist(c[i - 1], c[i]); if (acc >= 60 || i === c.length - 1) { out.push(c[i]); acc = 0; } }
  const ruta = { id, km: +(f.properties['track-length'] / 1000).toFixed(1), desnivel: +f.properties['filtered ascend'],
    fuente: 'BRouter (perfil fastbike) sobre OpenStreetMap y elevación SRTM', calculada: new Date().toISOString().slice(0, 10),
    puntos: out.map(p => [+p[0].toFixed(5), +p[1].toFixed(5), Math.round(p[2] ?? 0)]) };
  writeFileSync(new URL(`./${id}.json`, import.meta.url), JSON.stringify(ruta));
  console.log(id, ruta.km, 'km', ruta.desnivel, 'm+', ruta.puntos.length, 'puntos');
  await new Promise(r => setTimeout(r, 1500));
}
