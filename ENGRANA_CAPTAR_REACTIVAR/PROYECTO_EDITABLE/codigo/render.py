"""ENGRANA · Captar y reactivar clientes — render de imagen.

Pasos:
  python3 render.py capture        captura con Chromium la interfaz ficticia (ui.html): pantallas, escenas y capa superior
  python3 render.py compose v|h    compone el vídeo (sin audio) en VIDEO_FINAL/_imagen_<fmt>.mp4
  python3 render.py preview v|h t1,t2,...   fotogramas sueltos para revisar

Composición: los clips de archivo se leen a resolución completa; en los planos con pantalla en croma la interfaz se
deforma con la perspectiva del monitor (seguimiento en MOTION_GRAPHICS/tracks) y se mezcla con una máscara de croma,
así la persona que tapa parte de la pantalla queda delante. Después: reencuadre con movimiento de cámara, etalonaje
suave, viñeta, grano y la capa superior (titular, avisos, subtítulos) con transparencia.
"""
import os, sys, json, math, subprocess, shutil
import numpy as np, cv2

sys.path.insert(0, os.path.dirname(__file__))
from timeline import ROOT, FPS, DURATION, BUILD, clip_path, S, C, dump

dump()
TL = json.load(open(os.path.join(BUILD, 'timeline.json')))
SEGS = TL['segments']
NFR = int(round(DURATION * FPS))
SIZES = {'v': (1080, 1920), 'h': (1920, 1080)}
SCREEN_RES = {'db': (1600, 930), 'panel': (1600, 1000)}
CAP = os.path.join(BUILD, 'frames')
TRACKS = os.path.join(ROOT, 'MOTION_GRAPHICS', 'tracks')


def seg_range(i):
    """Fotogramas que necesita el segmento i: de su inicio hasta el final del fundido con el siguiente."""
    s = SEGS[i]
    xf_next = SEGS[i + 1].get('xf', 0) if i + 1 < len(SEGS) else 0
    a = int(math.floor(s['t0'] * FPS)); b = min(NFR, int(math.ceil((s['t1'] + xf_next) * FPS)) + 1)
    return a, b


# ======================================================================================== captura de la interfaz
def capture():
    jobs = []
    def add(scene, mode, t0, fmt, w, h, frames, outdir, alpha=False, ext='jpg'):
        for k in range(0, len(frames), 45):
            ch = frames[k:k + 45]
            jobs.append(dict(scene=scene, mode=mode, t0=t0, fmt=fmt, w=w, h=h, times=[f / FPS for f in ch], idx=ch,
                             out=os.path.join(outdir, f'%05d.{ext}'), alpha=alpha))
    for i, s in enumerate(SEGS):
        a, b = seg_range(i)
        fr = list(range(a, b))
        if s['kind'] == 'gfx':
            for f in 'vh':
                W, H = SIZES[f]
                add(s['scene'], 'full' if s['scene'] == 'panel' else '', s['t0'], f, W, H, fr, os.path.join(CAP, f'gfx_{f}_{i:02d}'))
        elif s['kind'] == 'screen':
            W, H = SCREEN_RES[s['ui']]
            add(s['ui'], s['uimode'], s['t0'], 'h', W, H, fr, os.path.join(CAP, f'scr_{i:02d}'))
    for f in 'vh':
        W, H = SIZES[f]
        add('overlay', '', 0, f, W, H, list(range(NFR)), os.path.join(CAP, f'ovl_{f}'), alpha=True, ext='png')
    jp = os.path.join(BUILD, 'capture_jobs.json'); json.dump(jobs, open(jp, 'w'))
    subprocess.run(['node', os.path.join(os.path.dirname(__file__), 'capture.mjs'), jp], check=True, env={**os.environ, 'PAR': '4'})


# ======================================================================================== lectura de clips
class Reader:
    def __init__(self, cid, src):
        p = clip_path(cid)
        o = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
                                       'stream=width,height,r_frame_rate', '-of', 'json', p], capture_output=True, text=True).stdout)['streams'][0]
        n, d = o['r_frame_rate'].split('/')
        self.fps = float(n) / float(d); self.w, self.h = o['width'], o['height']
        self.start = int(round(src * self.fps))
        self.p = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', f'{self.start / self.fps:.4f}', '-i', p, '-f', 'rawvideo',
                                   '-pix_fmt', 'bgr24', '-'], stdout=subprocess.PIPE, stdin=subprocess.DEVNULL, bufsize=10 ** 8)
        self.idx = self.start - 1; self.cur = None; self.cid = cid

    def get(self, t_src):
        want = int(round(t_src * self.fps))
        while self.idx < want or self.cur is None:
            b = self.p.stdout.read(self.w * self.h * 3)
            if len(b) < self.w * self.h * 3:
                if self.cur is None: raise RuntimeError(f'sin fotogramas en {self.cid}')
                break
            self.cur = np.frombuffer(b, np.uint8).reshape(self.h, self.w, 3); self.idx += 1
        return self.cur, min(self.idx, want)

    def close(self):
        self.p.kill()


_tracks = {}
def track(cid):
    if cid not in _tracks: _tracks[cid] = json.load(open(os.path.join(TRACKS, f'{cid}.json')))
    return _tracks[cid]


def ease(x):
    x = min(1, max(0, x)); return x * x * (3 - 2 * x)


# ======================================================================================== pantalla en croma
def composite_screen(frame, quad, ui):
    """Deforma la interfaz con la perspectiva del monitor y la mezcla con la máscara de croma."""
    H, W = frame.shape[:2]
    q = np.array(quad, np.float32)
    x0, y0 = np.floor(q.min(0) - 12).astype(int); x1, y1 = np.ceil(q.max(0) + 12).astype(int)
    x0, y0 = max(0, x0), max(0, y0); x1, y1 = min(W, x1), min(H, y1)
    roi = frame[y0:y1, x0:x1].astype(np.float32)
    uh, uw = ui.shape[:2]
    # «pantalla encendida»: un punto menos de contraste y un brillo suave como el de un monitor real
    uif = ui.astype(np.float32) * 0.93 + 10
    M = cv2.getPerspectiveTransform(np.float32([[0, 0], [uw, 0], [uw, uh], [0, uh]]), (q - [x0, y0]).astype(np.float32))
    warped = cv2.warpPerspective(uif, M, (x1 - x0, y1 - y0), flags=cv2.INTER_AREA if (x1 - x0) < uw else cv2.INTER_CUBIC)
    poly = np.zeros(roi.shape[:2], np.uint8)
    cv2.fillPoly(poly, [np.round(q - [x0, y0]).astype(np.int32)], 255)
    poly = cv2.dilate(poly, np.ones((5, 5), np.uint8))
    b, g, r = roi[..., 0], roi[..., 1], roi[..., 2]
    gness = g - np.maximum(r, b)
    a = np.clip((gness - 18) / 40, 0, 1)
    k = max(9, int(W * 0.011) | 1)
    a = cv2.morphologyEx(a, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k, k)))
    a = cv2.GaussianBlur(a, (0, 0), 1.6) * (poly / 255.0)
    # supresión del verde que se refleja en los bordes del primer plano
    fg = roi.copy(); fg[..., 1] = np.minimum(fg[..., 1], np.maximum(fg[..., 0], fg[..., 2]) * 1.04)
    out = warped * a[..., None] + fg * (1 - a[..., None])
    frame = frame.copy(); frame[y0:y1, x0:x1] = np.clip(out, 0, 255).astype(np.uint8)
    return frame


# ======================================================================================== encuadre y etalonaje
def frame_crop(src, fmt, z, cx, cy):
    """Recorta una ventana con la proporción de salida, zoom z (1 = máximo encuadre posible) centrada en (cx, cy)."""
    OW, OH = SIZES[fmt]
    H, W = src.shape[:2]
    ar = OW / OH
    if W / H > ar: ch = H / z; cw = ch * ar
    else: cw = W / z; ch = cw / ar
    x = min(max(cx * W - cw / 2, 0), W - cw); y = min(max(cy * H - ch / 2, 0), H - ch)
    M = np.float32([[OW / cw, 0, -x * OW / cw], [0, OH / ch, -y * OH / ch]])
    return cv2.warpAffine(src, M, (OW, OH), flags=cv2.INTER_AREA, borderMode=cv2.BORDER_REFLECT)


_vig = {}
def grade(img, fmt, strength=1.0):
    OW, OH = SIZES[fmt]
    if fmt not in _vig:
        yy, xx = np.mgrid[0:OH, 0:OW].astype(np.float32)
        d = np.sqrt(((xx - OW / 2) / (OW / 2)) ** 2 + ((yy - OH / 2) / (OH / 2)) ** 2)
        _vig[fmt] = (1 - 0.22 * np.clip(d - 0.45, 0, 1) ** 1.6)[..., None]
    f = img.astype(np.float32) / 255
    f = f * (1 - 0.06 * strength) + 0.035 * strength                     # negros levantados, contraste suave
    f = f + (f - f.mean(axis=2, keepdims=True)) * -0.06 * strength       # algo menos de saturación
    f[..., 2] *= 1 + 0.03 * strength; f[..., 0] *= 1 - 0.035 * strength  # temperatura cálida
    f = f * (_vig[fmt] if strength else 1)
    return np.clip(f * 255, 0, 255)


def grain(img, n, amt=3.0):
    rng = np.random.default_rng(n)
    g = rng.normal(0, amt, img.shape[:2]).astype(np.float32)
    return img + g[..., None]


# ======================================================================================== composición
class SegRender:
    def __init__(self, i, fmt):
        self.i, self.s, self.fmt = i, SEGS[i], fmt
        s = self.s
        self.cid = s.get('idh', s.get('id')) if fmt == 'h' else s.get('id')
        self.src = s.get('srch', s.get('src', 0)) if fmt == 'h' else s.get('src', 0)
        self.reader = Reader(self.cid, self.src) if s['kind'] in ('clip', 'screen') else None

    def frame(self, n):
        s, fmt = self.s, self.fmt
        T = n / FPS
        if s['kind'] == 'gfx':
            p = os.path.join(CAP, f'gfx_{fmt}_{self.i:02d}', f'{n:05d}.jpg')
            return cv2.imread(p).astype(np.float32)
        lt = T - s['t0']; dur = s['t1'] - s['t0']
        img, sidx = self.reader.get(self.src + lt * s.get('speed', 1.0))
        if s['kind'] == 'screen':
            tr = track(self.cid)
            qi = min(len(tr['quads']) - 1, sidx)
            ui = cv2.imread(os.path.join(CAP, f'scr_{self.i:02d}', f'{n:05d}.jpg'))
            img = composite_screen(img, tr['quads'][qi], ui)
        # movimiento de cámara
        p = ease(lt / max(dur, 0.01)) * 0.7 + (lt / max(dur, 0.01)) * 0.3
        mv = s.get('move', 'in')
        z0, z1 = s.get('z0', 1.0 if mv != 'out' else 1.08), s.get('z1', 1.08 if mv != 'out' else 1.0)
        z = z0 + (z1 - z0) * p
        fx, fy = s.get('fx', 0.5), s.get('fy', 0.5)
        if s['kind'] == 'screen' and 'fx' not in s:
            q = np.array(track(self.cid)['quads'][min(len(track(self.cid)['quads']) - 1, sidx)])
            c = q.mean(0); fx = 0.5 * 0.5 + 0.5 * c[0] / img.shape[1]; fy = 0.5 * 0.5 + 0.5 * c[1] / img.shape[0]
        out = frame_crop(img, fmt, z, fx, fy)
        return grade(out, fmt)

    def close(self):
        if self.reader: self.reader.close()


def compose(fmt, frames=None, out=None):
    OW, OH = SIZES[fmt]
    active = {}
    def seg(i):
        if i not in active: active[i] = SegRender(i, fmt)
        return active[i]
    enc = None
    if out:
        enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{OW}x{OH}', '-r', str(FPS),
                                '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', '14', '-pix_fmt', 'yuv420p', '-tune', 'film', out],
                               stdin=subprocess.PIPE)
    base_enc = None
    if out:
        bp = os.path.join(ROOT, 'MOTION_GRAPHICS', f'_base_sin_rotulos_{fmt}.mp4')
        base_enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{OW}x{OH}', '-r', str(FPS),
                                     '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '15', '-pix_fmt', 'yuv420p', bp], stdin=subprocess.PIPE)
    res = []
    for n in (frames if frames is not None else range(NFR)):
        T = n / FPS
        i = max(k for k, s in enumerate(SEGS) if s['t0'] <= T + 1e-6)
        s = SEGS[i]
        img = seg(i).frame(n)
        xf = s.get('xf', 0)
        if i > 0 and xf > 0 and T < s['t0'] + xf:
            a = ease((T - s['t0']) / xf)
            img = img * a + seg(i - 1).frame(n) * (1 - a)
        # libera segmentos que ya no se usan
        for k in [k for k in active if k < i - 1 or (k == i - 1 and T >= s['t0'] + xf)]:
            active.pop(k).close()
        if base_enc: base_enc.stdin.write(np.clip(img, 0, 255).astype(np.uint8).tobytes())
        ov = cv2.imread(os.path.join(CAP, f'ovl_{fmt}', f'{n:05d}.png'), cv2.IMREAD_UNCHANGED)
        if ov is not None:
            a = ov[..., 3:4].astype(np.float32) / 255
            img = img * (1 - a) + ov[..., :3].astype(np.float32) * a
        img = grain(img, n, 2.2)
        # fundido de entrada mínimo (2 fotogramas) y salida a verde oscuro en los últimos 0,4 s
        if T > DURATION - 0.4:
            k = (DURATION - T) / 0.4; img = img * k + np.array([32, 40, 8], np.float32) * (1 - k)
        img8 = np.clip(img, 0, 255).astype(np.uint8)
        if enc: enc.stdin.write(img8.tobytes())
        else: res.append(img8)
        if n % 150 == 0: print(f'{fmt} {n}/{NFR}', flush=True)
    for r in active.values(): r.close()
    if enc: enc.stdin.close(); enc.wait()
    if base_enc: base_enc.stdin.close(); base_enc.wait()
    return res


if __name__ == '__main__':
    cmd = sys.argv[1]
    if cmd == 'capture':
        capture()
    elif cmd == 'compose':
        fmt = sys.argv[2]
        os.makedirs(os.path.join(ROOT, 'VIDEO_FINAL'), exist_ok=True)
        compose(fmt, out=os.path.join(ROOT, 'VIDEO_FINAL', f'_imagen_{fmt}.mp4'))
    elif cmd == 'preview':
        fmt = sys.argv[2]; ts = [float(x) for x in sys.argv[3].split(',')]
        od = '/tmp/claude-0/pv'; os.makedirs(od, exist_ok=True)
        for t in ts:  # cada fotograma por separado (los lectores se abren en el punto exacto)
            n = int(round(t * FPS))
            im = compose(fmt, frames=[n])[0]
            cv2.imwrite(os.path.join(od, f'{fmt}_{t:06.2f}.jpg'), im)
