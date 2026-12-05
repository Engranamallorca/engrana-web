"""Seguimiento de las pantallas en croma de los clips de archivo.
Para cada fotograma detecta el área verde, la ajusta a un cuadrilátero y suaviza las esquinas en el tiempo.
Salida: MOTION_GRAPHICS/tracks/<id>.json  ({fps, w, h, quads: [[x,y]*4 por fotograma] en píxeles de la fuente})."""
import os, sys, json, subprocess
import numpy as np, cv2

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
CLIPS = os.path.join(ROOT, 'VIDEO_CLIPS', '4K')
OUT = os.path.join(ROOT, 'MOTION_GRAPHICS', 'tracks'); os.makedirs(OUT, exist_ok=True)
SCALE = 4  # se analiza a 1/4 de resolución y se refina en el borde


def probe(p):
    o = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,r_frame_rate',
                        '-of', 'json', p], capture_output=True, text=True).stdout
    s = json.loads(o)['streams'][0]; n, d = s['r_frame_rate'].split('/')
    return s['width'], s['height'], float(n) / float(d)


def order(pts):
    pts = np.array(pts, np.float32)
    c = pts.mean(0)
    ang = np.arctan2(pts[:, 1] - c[1], pts[:, 0] - c[0])
    pts = pts[np.argsort(ang)]  # -pi..pi: arriba-izq primero aprox.
    s = pts.sum(1); i = int(np.argmin(s))
    return np.roll(pts, -i, 0)  # TL, TR, BR, BL (sentido horario en imagen)


def quad_from_mask(m):
    cs, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    if not cs: return None
    c = max(cs, key=cv2.contourArea)
    if cv2.contourArea(c) < 0.01 * m.size: return None
    hull = cv2.convexHull(c)[:, 0, :].astype(np.float64).tolist()
    if len(hull) < 4: return None
    # Visvalingam: elimina el vértice que menos área aporta hasta quedarse con 4
    while len(hull) > 4:
        n = len(hull)
        areas = []
        for i in range(n):
            a, b, cc = np.array(hull[i - 1]), np.array(hull[i]), np.array(hull[(i + 1) % n])
            areas.append(abs((b[0] - a[0]) * (cc[1] - a[1]) - (cc[0] - a[0]) * (b[1] - a[1])) / 2)
        hull.pop(int(np.argmin(areas)))
    return order(hull)


# Clips en los que la cabeza de la persona tapa el lado izquierdo de la pantalla:
# se toma la forma de un fotograma de referencia y se mueve con las dos esquinas derechas (siempre visibles).
ANCHOR_RIGHT = {'593707321'}


def anchor_right(arr):
    L = np.linalg.norm(arr[:, 3] - arr[:, 0], axis=1); R = np.linalg.norm(arr[:, 2] - arr[:, 1], axis=1)
    area = np.array([cv2.contourArea(q.astype(np.float32)) for q in arr])
    score = area / area.max() - np.abs(L - R) / R
    ref = arr[int(np.argmax(score))].copy()
    # la esquina inferior izquierda queda siempre tapada por el hombro: se completa como paralelogramo
    ref[3] = ref[0] + ref[2] - ref[1]
    out = arr.copy()
    for i, q in enumerate(arr):
        # similitud (escala + rotación + traslación) que lleva TR,BR de la referencia a las del fotograma
        a0, a1 = ref[1], ref[2]; b0, b1 = q[1], q[2]
        va, vb = a1 - a0, b1 - b0
        s = np.linalg.norm(vb) / np.linalg.norm(va)
        ang = np.arctan2(vb[1], vb[0]) - np.arctan2(va[1], va[0])
        Rm = s * np.array([[np.cos(ang), -np.sin(ang)], [np.sin(ang), np.cos(ang)]])
        out[i] = (ref - a0) @ Rm.T + b0
    return out


def track(cid):
    p = os.path.join(CLIPS, f'AdobeStock_{cid}_4K.mov')
    w, h, fps = probe(p)
    sw, sh = w // SCALE, h // SCALE
    proc = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', p, '-vf', f'scale={sw}:{sh}', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'],
                            stdout=subprocess.PIPE)
    quads = []
    while True:
        b = proc.stdout.read(sw * sh * 3)
        if len(b) < sw * sh * 3: break
        f = np.frombuffer(b, np.uint8).reshape(sh, sw, 3)
        hsv = cv2.cvtColor(f, cv2.COLOR_BGR2HSV)
        m = cv2.inRange(hsv, (35, 70, 60), (90, 255, 255))
        m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
        q = quad_from_mask(m)
        quads.append(None if q is None else (q * SCALE + SCALE / 2).tolist())
    proc.wait()
    # rellena huecos y suaviza (mediana + media móvil de 5)
    idx = [i for i, q in enumerate(quads) if q is not None]
    arr = np.zeros((len(quads), 4, 2), np.float32)
    for i in range(len(quads)):
        j = min(idx, key=lambda k: abs(k - i)); arr[i] = quads[j]
    if cid in ANCHOR_RIGHT:
        arr = anchor_right(arr)
    med = arr.copy()
    for i in range(len(arr)):
        med[i] = np.median(arr[max(0, i - 2):i + 3], 0)
    sm = med.copy()
    for i in range(len(arr)):
        sm[i] = med[max(0, i - 2):i + 3].mean(0)
    json.dump({'fps': fps, 'w': w, 'h': h, 'missing': len(quads) - len(idx), 'quads': sm.round(2).tolist()},
              open(os.path.join(OUT, f'{cid}.json'), 'w'))
    print(cid, w, h, round(fps, 3), 'frames', len(quads), 'sin detección', len(quads) - len(idx))


if __name__ == '__main__':
    for cid in sys.argv[1:] or ['593707321', '537122279', '2061531689', '480976950']:
        track(cid)
