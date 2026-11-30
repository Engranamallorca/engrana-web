"""ENGRANA | LO QUE ESTÁ CAMBIANDO — Ep. 02 — motor de composición.

Uso: python3 render.py v|h [--from T] [--to T] [--out FILE] [--layer FILE] [--nosubs] [--stills t1,t2]
  v = vertical 1080x1920, h = horizontal 1920x1080
Compone: metraje (Ken Burns + etalonaje + viñeta) · motion graphics vectoriales (Skia) ·
rótulos · subtítulos · grano. Escribe vídeo sin audio (el audio lo mezcla mix_audio.py).
--layer escribe además la capa de grafismo con alfa (QuickTime Animation) para Premiere.
"""
import sys, os, math, subprocess, argparse
import numpy as np, cv2, skia
sys.path.insert(0, os.path.dirname(__file__))
from timeline import *

ap = argparse.ArgumentParser()
ap.add_argument('fmt')
ap.add_argument('--from', dest='t_from', type=float, default=0.0)
ap.add_argument('--to', dest='t_to', type=float, default=DURATION)
ap.add_argument('--out')
ap.add_argument('--layer')
ap.add_argument('--nosubs', action='store_true')
ap.add_argument('--layeronly', action='store_true')
ap.add_argument('--stills')
A = ap.parse_args()

V = A.fmt == 'v'
W, H = (1080, 1920) if V else (1920, 1080)
FONTS = os.path.join(ROOT, 'MOTION_GRAPHICS', 'fuentes')
MG = os.path.join(ROOT, 'MOTION_GRAPHICS')

# ---------------------------------------------------------------- paleta Engrana
DEEP = (8, 40, 32)      # #082820
GREEN = (16, 61, 51)    # #103D33
GOLD = (229, 165, 47)   # #E5A52F
CREAM = (245, 243, 236)  # #F5F3EC
INK = (6, 22, 18)


def C(rgb, a=1.0):
    return skia.Color4f(rgb[0] / 255, rgb[1] / 255, rgb[2] / 255, max(0.0, min(1.0, a)))


def CI(rgb, a=1.0):
    return skia.ColorSetARGB(int(max(0, min(1, a)) * 255), *rgb)


def P(rgb, a=1.0, stroke=None, cap=None):
    p = skia.Paint(AntiAlias=True)
    p.setColor4f(C(rgb, a))
    if stroke:
        p.setStyle(skia.Paint.kStroke_Style)
        p.setStrokeWidth(stroke)
        p.setStrokeCap(cap or skia.Paint.kRound_Cap)
    return p


_tf = {}


def F(name, size):
    if name not in _tf:
        _tf[name] = skia.Typeface.MakeFromFile(os.path.join(FONTS, name))
    f = skia.Font(_tf[name], size)
    f.setSubpixel(True)
    f.setEdging(skia.Font.Edging.kAntiAlias)
    return f


def HEAD(s): return F('BricolageGrotesque-Bold.ttf', s)
def SEMI(s): return F('Inter-SemiBold.otf', s)
def MED(s): return F('Inter-Medium.otf', s)
def REG(s): return F('Inter-Regular.otf', s)
def BOLD(s): return F('Inter-Bold.otf', s)


def clamp(x, a=0.0, b=1.0): return a if x < a else b if x > b else x
def eo(x): x = clamp(x); return 1 - (1 - x) ** 3
def eio(x): x = clamp(x); return 4 * x ** 3 if x < .5 else 1 - (-2 * x + 2) ** 3 / 2
def prog(t, t0, d): return clamp((t - t0) / d) if d > 0 else float(t >= t0)


def vis(t, tin, tout, din=0.55, dout=0.4):
    """alpha de aparición/desaparición y progreso de entrada (para desplazamientos)."""
    if t < tin or t > tout + dout:
        return 0.0, 0.0
    pin = eo(prog(t, tin, din))
    pout = 1 - eio(prog(t, tout, dout))
    return pin * pout, pin


def tw(font, s, tracking=0.0):
    return font.measureText(s) + tracking * max(0, len(s) - 1)


def text(c, s, x, y, font, rgb=CREAM, a=1.0, align='l', tracking=0.0, shadow=0):
    if a <= 0.003 or not s:
        return
    w = tw(font, s, tracking)
    if align == 'c': x -= w / 2
    elif align == 'r': x -= w
    p = P(rgb, a)
    if shadow:
        p.setImageFilter(skia.ImageFilters.DropShadow(0, shadow * .35, shadow, shadow, CI((0, 0, 0), .55 * a)))
    if tracking == 0:
        c.drawString(s, x, y, font, p)
    else:
        for ch in s:
            c.drawString(ch, x, y, font, p)
            x += font.measureText(ch) + tracking


def kicker(c, s, x, y, a=1.0, size=None, rgb=GOLD, rule=True, align='l', shadow=0):
    size = size or (25 if V else 21)
    f = SEMI(size)
    tr = size * 0.16
    if rule and align == 'l':
        pl = P(rgb, a, stroke=2.2)
        if shadow:
            pl.setImageFilter(skia.ImageFilters.DropShadow(0, 1, 6, 6, CI((0, 0, 0), .6 * a)))
        c.drawLine(x, y - size * .36, x + size * 1.3, y - size * .36, pl)
        x += size * 1.9
    text(c, s, x, y, f, rgb, a, align=align, tracking=tr, shadow=shadow)


def rrect(c, x, y, w, h, r, fill=None, fa=1.0, stroke=None, sa=1.0, sw=1.5):
    rr = skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x, y, w, h), r, r)
    if fill is not None and fa > 0:
        c.drawRRect(rr, P(fill, fa))
    if stroke is not None and sa > 0:
        c.drawRRect(rr, P(stroke, sa, stroke=sw))


def wrap(font, s, maxw):
    words, lines, cur = s.split(' '), [], ''
    for w_ in words:
        cand = (cur + ' ' + w_).strip()
        if font.measureText(cand) <= maxw or not cur:
            cur = cand
        else:
            lines.append(cur); cur = w_
    if cur: lines.append(cur)
    return lines


def load_img(path):
    return skia.Image.MakeFromEncoded(skia.Data.MakeFromFileName(path))


GEAR = load_img(os.path.join(MG, 'logo_engranaje.png'))
WORD = load_img(os.path.join(MG, 'logo_wordmark.png'))
SAMP = skia.SamplingOptions(skia.FilterMode.kLinear, skia.MipmapMode.kLinear)


def draw_img(c, img, x, y, w, h, a=1.0):
    p = skia.Paint(AntiAlias=True); p.setAlphaf(clamp(a))
    c.drawImageRect(img, skia.Rect.MakeXYWH(x, y, w, h), SAMP, p)


def gear(c, cx, cy, size, rot=0.0, a=1.0):
    c.save(); c.translate(cx, cy); c.rotate(rot)
    draw_img(c, GEAR, -size / 2, -size / 2, size, size, a)
    c.restore()


# ---------------------------------------------------------------- iconos vectoriales
def ic_check(c, cx, cy, s, rgb=GOLD, a=1.0, p=1.0, sw=None):
    pts = [(cx - s * .42, cy + s * .02), (cx - s * .12, cy + s * .32), (cx + s * .45, cy - s * .32)]
    l1 = math.dist(pts[0], pts[1]); l2 = math.dist(pts[1], pts[2]); L = (l1 + l2) * clamp(p)
    pa = P(rgb, a, stroke=sw or s * .16)
    if L <= 0: return
    if L <= l1:
        k = L / l1; c.drawLine(*pts[0], pts[0][0] + (pts[1][0] - pts[0][0]) * k, pts[0][1] + (pts[1][1] - pts[0][1]) * k, pa)
    else:
        c.drawLine(*pts[0], *pts[1], pa); k = (L - l1) / l2
        c.drawLine(*pts[1], pts[1][0] + (pts[2][0] - pts[1][0]) * k, pts[1][1] + (pts[2][1] - pts[1][1]) * k, pa)


def ic_mail(c, x, y, s, rgb=CREAM, a=1.0):
    w, h = s, s * .72
    rrect(c, x, y, w, h, s * .1, stroke=rgb, sa=a, sw=s * .075)
    pa = P(rgb, a, stroke=s * .075)
    c.drawLine(x + s * .08, y + s * .1, x + w / 2, y + h * .58, pa)
    c.drawLine(x + w - s * .08, y + s * .1, x + w / 2, y + h * .58, pa)


def ic_person(c, cx, cy, s, rgb=CREAM, a=1.0):
    c.drawCircle(cx, cy - s * .2, s * .19, P(rgb, a, stroke=s * .08))
    path = skia.Path(); path.addArc(skia.Rect.MakeXYWH(cx - s * .36, cy + s * .08, s * .72, s * .6), 180, 180)
    c.drawPath(path, P(rgb, a, stroke=s * .08))


def dot(c, cx, cy, r, rgb=GOLD, a=1.0, glow=0.0):
    if glow > 0:
        p = skia.Paint(AntiAlias=True)
        p.setShader(skia.GradientShader.MakeRadial((cx, cy), r * 4, [CI(rgb, .45 * glow * a), CI(rgb, 0)]))
        c.drawCircle(cx, cy, r * 4, p)
    c.drawCircle(cx, cy, r, P(rgb, a))


# ---------------------------------------------------------------- fondo de grafismo
def make_bg():
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    cx, cy = W * .5, H * .42
    d = np.sqrt(((xx - cx) / W) ** 2 + ((yy - cy) / H) ** 2) * 1.6
    k = np.clip(d, 0, 1)[..., None]
    col = (np.array(GREEN, np.float32) * (1 - k) * 0.92 + np.array(DEEP, np.float32) * k * 0.95 + np.array(INK, np.float32) * k * 0.05)
    img = np.dstack([col, np.full((H, W, 1), 255, np.float32)]).astype(np.uint8)
    # retícula de puntos muy sutil
    step = 54
    for y in range(step // 2, H, step):
        for x in range(step // 2, W, step):
            cv2.circle(img, (x, y), 1, (60, 96, 86, 255), -1, cv2.LINE_AA)
    return skia.Image.fromarray(np.ascontiguousarray(img))


BG = make_bg()


def gfx_bg(c, t, a=1.0):
    p = skia.Paint(); p.setAlphaf(a)
    c.drawImage(BG, 0, 0, SAMP, p)
    # luz dorada muy tenue que deriva lentamente
    gx = W * (.5 + .22 * math.sin(t * .23)); gy = H * (.3 + .1 * math.cos(t * .17))
    g = skia.Paint(AntiAlias=True)
    g.setShader(skia.GradientShader.MakeRadial((gx, gy), max(W, H) * .55, [CI(GOLD, .055 * a), CI(GOLD, 0)]))
    c.drawRect(skia.Rect.MakeWH(W, H), g)


# ================================================================ ESCENAS DE GRAFISMO
def sc_intro(c, t, tl, seg):
    gfx_bg(c, t)
    cx, cy = W / 2, H / 2 - (40 if V else 20)
    a = eo(prog(t, .15, .6))
    rot = -30 * (1 - eio(prog(t, .25, 1.1)))
    sz = 120 if V else 104
    gear(c, cx, cy - sz * .62, sz, rot, a)
    a2 = eo(prog(t, .75, .6))
    kicker(c, 'LO QUE ESTÁ CAMBIANDO', cx, cy + sz * .55, a2, size=26 if V else 22, rule=False, align='c')
    text(c, f'Episodio {EPISODE}', cx, cy + sz * .55 + (48 if V else 40), MED(24 if V else 20), CREAM, a2 * .6, align='c')


def ic_camera(c, cx, cy, s, rgb=CREAM, a=1.0):
    rrect(c, cx - s * .5, cy - s * .3, s * .72, s * .6, s * .1, stroke=rgb, sa=a, sw=s * .07)
    path = skia.Path(); path.moveTo(cx + s * .22, cy - s * .12); path.lineTo(cx + s * .5, cy - s * .28)
    path.lineTo(cx + s * .5, cy + s * .28); path.lineTo(cx + s * .22, cy + s * .12); path.close()
    c.drawPath(path, P(rgb, a, stroke=s * .07))
    c.drawCircle(cx - s * .14, cy, s * .13, P(rgb, a, stroke=s * .06))


def ic_alert(c, cx, cy, s, rgb=GOLD, a=1.0):
    path = skia.Path(); path.moveTo(cx, cy - s * .45); path.lineTo(cx + s * .5, cy + s * .4); path.lineTo(cx - s * .5, cy + s * .4); path.close()
    c.drawPath(path, P(rgb, a, stroke=s * .08))
    c.drawLine(cx, cy - s * .12, cx, cy + s * .14, P(rgb, a, stroke=s * .09))
    c.drawCircle(cx, cy + s * .27, s * .05, P(rgb, a))


def ic_doc(c, cx, cy, s, rgb=CREAM, a=1.0):
    rrect(c, cx - s * .35, cy - s * .45, s * .7, s * .9, s * .08, stroke=rgb, sa=a, sw=s * .07)
    for k in range(3):
        c.drawLine(cx - s * .2, cy - s * .18 + k * s * .2, cx + s * .2, cy - s * .18 + k * s * .2, P(rgb, a, stroke=s * .06))


def ic_eye(c, cx, cy, s, rgb=CREAM, a=1.0):
    path = skia.Path(); path.moveTo(cx - s * .5, cy); path.quadTo(cx, cy - s * .45, cx + s * .5, cy); path.quadTo(cx, cy + s * .45, cx - s * .5, cy)
    c.drawPath(path, P(rgb, a, stroke=s * .07))
    c.drawCircle(cx, cy, s * .14, P(rgb, a))


def ic_db(c, cx, cy, s, rgb=CREAM, a=1.0):
    for k in range(3):
        c.drawOval(skia.Rect.MakeXYWH(cx - s * .4, cy - s * .42 + k * s * .28, s * .8, s * .26), P(rgb, a, stroke=s * .065))


def ic_frame(c, cx, cy, s, rgb=CREAM, a=1.0):
    L = s * .22
    for sx in (-1, 1):
        for sy in (-1, 1):
            x0, y0 = cx + sx * s * .45, cy + sy * s * .35
            c.drawLine(x0, y0, x0 - sx * L, y0, P(rgb, a, stroke=s * .07)); c.drawLine(x0, y0, x0, y0 - sy * L, P(rgb, a, stroke=s * .07))
    c.drawCircle(cx, cy, s * .08, P(rgb, a))


# ----------------------------------------------------------------- mapeo fuente -> pantalla (sigue al Ken Burns)
_dims = {}


def src_dims(cid):
    if cid not in _dims:
        r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0',
                            clip_path(cid)], capture_output=True, text=True).stdout.strip().split(',')
        _dims[cid] = (int(r[0]), int(r[1]))
    return _dims[cid]


def seg_of(cid, t0):
    for s in SEGMENTS:
        if s['kind'] == 'clip' and s['id'] == cid and abs(s['t0'] - t0) < 1e-3:
            return s


def map_pt(seg, t, u, v):
    sw, sh = src_dims(seg['id'])
    s0 = max(PW / sw, PH / sh)
    ox, oy = (sw * s0 - PW) * seg.get('fx', .5), (sh * s0 - PH) * seg.get('fy', .5)
    s, x0, y0 = kb_params(seg, t)
    return ((u * sw * s0 - ox) - x0) * s, ((v * sh * s0 - oy) - y0) * s


def interp_keys(keys, ts):
    if ts <= keys[0][0]: return keys[0][1:]
    if ts >= keys[-1][0]: return keys[-1][1:]
    for k0, k1 in zip(keys[:-1], keys[1:]):
        if k0[0] <= ts <= k1[0]:
            f = (ts - k0[0]) / (k1[0] - k0[0])
            f = f * f * (3 - 2 * f)
            return tuple(a + (b - a) * f for a, b in zip(k0[1:], k1[1:]))


def detection_box(c, x0, y0, x1, y1, label, kind, a, p, inside=False):
    """Recuadro de detección minimalista: esquinas, filete fino y etiqueta."""
    if a <= 0.01: return
    gold = kind in ('alert', 'warn')
    col = GOLD if gold else CREAM
    # entrada: el recuadro se cierra desde un 12 % más grande
    k = 1 + .12 * (1 - p)
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    w, h = (x1 - x0) * k, (y1 - y0) * k
    x0, x1, y0, y1 = cx - w / 2, cx + w / 2, cy - h / 2, cy + h / 2
    x0 = max(4, x0); y0 = max(4, y0); x1 = min(W - 4, x1); y1 = min(H - 4, y1)
    w, h = x1 - x0, y1 - y0
    if w < 10 or h < 10: return
    L = min(w, h) * .2
    sw = 3.0 if gold else 2.2
    if kind == 'alert':
        c.drawRect(skia.Rect.MakeXYWH(x0, y0, w, h), P(GOLD, .10 * a))
    thin = P(col, (.55 if gold else .32) * a, stroke=1.2)
    if kind == 'warn':
        thin.setPathEffect(skia.DashPathEffect.Make([10, 8], (t_global * 30) % 18))
    c.drawRect(skia.Rect.MakeXYWH(x0, y0, w, h), thin)
    pc = P(col, a, stroke=sw, cap=skia.Paint.kSquare_Cap)
    for (xx, yy, dx, dy) in [(x0, y0, 1, 1), (x1, y0, -1, 1), (x0, y1, 1, -1), (x1, y1, -1, -1)]:
        c.drawLine(xx, yy, xx + dx * L, yy, pc); c.drawLine(xx, yy, xx, yy + dy * L, pc)
    # etiqueta
    f = SEMI(19 if V else 16)
    tr = 1.6
    tw_ = tw(f, label, tr) + 22
    th = 30 if V else 26
    lx, ly = x0, y0 - th - 6
    if ly < 70 or inside: ly = y0 + 10; lx = x0 + 10
    if lx + tw_ > W - 10: lx = W - 10 - tw_
    rrect(c, lx, ly, tw_, th, 4, fill=GOLD if gold else DEEP, fa=(.95 if gold else .78) * a)
    text(c, label, lx + 11, ly + th * .68, f, DEEP if gold else CREAM, a, tracking=tr)
    if kind == 'ok':
        c.drawCircle(x1 - 16, y0 + 16, 10, P(GOLD, a))
        ic_check(c, x1 - 16, y0 + 16, 11, DEEP, a, 1, sw=2.2)


t_global = 0.0


def ov_detections(c, t):
    global t_global
    t_global = t
    for d in DETECTIONS:
        a, p = vis(t, d['t_in'], d['t_out'], .35, .25)
        if a <= 0: continue
        seg = seg_of(d['clip'], d['seg_t0'])
        ts = seg['src_in'] + (t - seg['t0']) * seg.get('speed', 1.0)
        u0, v0, u1, v1 = interp_keys(d['keys'], ts)
        x0, y0 = map_pt(seg, t, u0, v0); x1, y1 = map_pt(seg, t, u1, v1)
        detection_box(c, x0, y0, x1, y1, d['label'], d['kind'], a, eo(p), d.get('inside', False))


def sc_combinar(c, t, tl, seg):
    gfx_bg(c, t)
    t0 = seg['t0']
    ka, _ = vis(t, t0 + .2, 999)
    items = [('Cámaras', 'Captan la imagen', N(76.98), ic_camera),
             ('Inteligencia artificial', 'La interpreta', N(77.64), ic_eye),
             ('Sistemas de la empresa', 'ERP · CRM · almacén', N(79.58), ic_db)]
    tgt = N(81.86)
    if V:
        kicker(c, 'NO ES MAGIA', 110, 330, ka)
        text(c, 'Es combinar tres piezas', 110, 405, HEAD(58), CREAM, ka)
        boxes = [(110, 480 + i * 175, 860, 145) for i in range(3)]
        res = (110, 1035, 860, 150)
    else:
        kicker(c, 'NO ES MAGIA', 150, 170, ka)
        text(c, 'Es combinar tres piezas', 150, 240, HEAD(52), CREAM, ka)
        boxes = [(150 + i * 420, 330, 380, 250) for i in range(3)]
        res = (150, 660, 1640, 150)
    for i, ((tt, dd, ti, ic), (x, y, w, h)) in enumerate(zip(items, boxes)):
        a, p = vis(t, ti, 999, .5)
        if a <= 0: continue
        y += (1 - p) * 22
        rrect(c, x, y, w, h, 18, fill=DEEP, fa=.92 * a, stroke=CREAM, sa=.16 * a)
        if V:
            ic(c, x + 70, y + h / 2, 56, GOLD, a)
            text(c, tt, x + 140, y + 66, HEAD(42), CREAM, a)
            text(c, dd, x + 140, y + 106, REG(26), CREAM, a * .7)
        else:
            ic(c, x + 70, y + 80, 60, GOLD, a)
            text(c, tt, x + 36, y + 170, HEAD(36), CREAM, a)
            text(c, dd, x + 36, y + 212, REG(22), CREAM, a * .7)
        if i < 2:
            pa = eo(prog(t, items[i + 1][2] - .1, .4))
            if V:
                text(c, '+', W / 2, y + h + 22, HEAD(36), GOLD, pa, align='c')
            else:
                text(c, '+', x + w + 20, y + h / 2 + 14, HEAD(40), GOLD, pa, align='c')
    # convergencia hacia la información útil
    ra, rp = vis(t, tgt, 999, .6)
    if ra > 0:
        x, y, w, h = res
        for (bx, by, bw, bh) in boxes:
            sx, sy = (bx + bw / 2, by + bh) if not V else (bx + bw - 30, by + bh / 2)
            ex, ey = (x + w / 2, y) if not V else (x + w - 30, y)
            lp = eio(prog(t, tgt, .6))
            if not V:
                c.drawLine(sx, sy, sx + (ex - sx) * lp, sy + (ey - sy) * lp, P(GOLD, .5 * ra, stroke=2))
        y += (1 - rp) * 20
        rrect(c, x, y, w, h, 18, fill=GREEN, fa=.95 * ra, stroke=GOLD, sa=.9 * ra, sw=2.2)
        text(c, 'Información útil', x + 40, y + (70 if V else 72), HEAD(48 if V else 46), GOLD, ra)
        text(c, 'que la empresa puede usar para decidir y actuar', x + 40, y + (114 if V else 116), REG(25 if V else 24), CREAM, ra * .75)


FLOW = [('CÁMARA', 'Observa una zona del almacén', N(84.44), ic_camera),
        ('CAPTURA DE IMAGEN', 'Fotograma del pasillo B', N(85.70), ic_frame),
        ('INTERPRETACIÓN CON IA', 'Modelo entrenado para embalajes', N(86.74), ic_eye),
        ('DETECCIÓN DE ANOMALÍA', 'Posible embalaje dañado', N(89.51), ic_frame),
        ('GENERACIÓN DE ALERTA', 'Aviso al equipo de almacén', N(92.37), ic_alert),
        ('REGISTRO DE INCIDENCIA', 'Se crea en el sistema de gestión', N(93.54), ic_doc),
        ('REVISIÓN HUMANA', 'El responsable comprueba y decide', N(95.67), ic_person)]
THUMB = load_img(os.path.join(MG, 'miniatura_caja_deteriorada.png'))


def sc_flujo(c, t, tl, seg):
    gfx_bg(c, t)
    t0 = seg['t0']
    ka, _ = vis(t, t0 + .2, 999)
    if V:
        hx, hy = 110, 290
        nx, ny0, nw, nh, gap = 110, 380, 860, 74, 86
    else:
        hx, hy = 140, 128
        nx, ny0, nw, nh, gap = 140, 232, 760, 78, 92
    kicker(c, 'DE VER UNA IMAGEN A GENERAR UNA ACCIÓN', hx, hy, ka)
    text(c, 'Cuando la cámara se conecta con la empresa', hx, hy + (58 if V else 56), HEAD(38 if V else 44), CREAM, ka)
    times = [f[2] for f in FLOW]
    lx = nx + 40
    for i, (title, det, ti, ic) in enumerate(FLOW):
        y = ny0 + i * gap
        a, p = vis(t, ti, 999, .45)
        if a <= 0: continue
        if i < len(FLOW) - 1:
            lp = eio(prog(t, times[i + 1] - .4, .4))
            if lp > 0:
                y0_, y1_ = y + nh / 2 + 20, y + gap + nh / 2 - 20
                c.drawLine(lx, y0_, lx, y0_ + (y1_ - y0_) * lp, P(GOLD, .55, stroke=2.2))
        last = i == len(FLOW) - 1
        active = last or t < times[i + 1]
        xo = (1 - p) * 22
        rrect(c, nx + xo, y, nw, nh, 14, fill=DEEP, fa=.9 * a, stroke=GOLD if active else CREAM,
              sa=(.85 if active else .13) * a, sw=2 if active else 1.3)
        c.drawCircle(lx + xo, y + nh / 2, 22, P(GOLD if (active or last) else GREEN, a * (1 if active else .9)))
        ic(c, lx + xo, y + nh / 2, 24, DEEP if (active or last) else GOLD, a)
        tx = nx + 86 + xo
        text(c, title, tx, y + (34 if V else 34), BOLD(24 if V else 21), CREAM, a, tracking=.8)
        text(c, det, tx, y + (62 if V else 60), REG(21 if V else 18), GOLD if (last or i == 3) else CREAM, a * .75)
    flow_panel(c, t)


def flow_panel(c, t):
    """Ejemplo: la imagen de una caja dañada termina convertida en una incidencia."""
    a, p = vis(t, N(85.70), 999, .5)
    if a <= 0: return
    shrink = eio(prog(t, N(92.0), .6))
    phase2 = eo(prog(t, N(97.37), .8))
    if V:
        x, y, w = 110, 1000, 860
        tw_, th_ = 330, 186
        cx0, cy0, cw = x + 350, y, w - 350
    else:
        x, y, w = 980, 232, 800
        tw_, th_ = 800 - 500 * shrink, 450 - (450 - 169) * shrink
        cx0, cy0, cw = x, y + 169 + 24, w
    ix, iy = x, y + (1 - p) * 20
    c.save(); c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(ix, iy, tw_, th_), 14, 14), True)
    draw_img(c, THUMB, ix, iy, tw_, th_, a)
    c.restore()
    rrect(c, ix, iy, tw_, th_, 14, stroke=GOLD if phase2 > 0 else CREAM, sa=(.2 + .6 * phase2) * a, sw=1.5 + phase2)
    da, dp = vis(t, N(89.51), 999, .35)
    if da > 0:
        detection_box(c, ix + tw_ * .22, iy + th_ * .20, ix + tw_ * .68, iy + th_ * .95,
                      'EMBALAJE DAÑADO' if tw_ > 420 else 'DAÑADO', 'alert', da, eo(dp))
    if not V and phase2 > 0:
        kicker(c, 'DE IMAGEN', x + 330, y + 60, phase2)
        kicker(c, 'A INFORMACIÓN', x + 330, y + 100, phase2, rule=False)
        text(c, 'Lo que ve la cámara queda registrado', x + 330, y + 146, REG(20), CREAM, phase2 * .75)
    aa, ap = vis(t, N(92.37), 999, .4)
    if aa > 0:
        hh = 60
        yy = cy0 + (1 - ap) * 14
        rrect(c, cx0, yy, cw, hh, 12, fill=GOLD, fa=.95 * aa)
        ic_alert(c, cx0 + 32, yy + hh / 2, 24, DEEP, aa)
        text(c, 'Alerta · posible embalaje dañado' if not V else 'Alerta · embalaje dañado', cx0 + 58, yy + hh / 2 + 7, SEMI(20 if V else 20), DEEP, aa)
    ia, ip = vis(t, N(93.54), 999, .45)
    if ia > 0:
        ry = cy0 + 72 + (1 - ip) * 14
        if V:
            rows = [('INCIDENCIA', 'INC-0127 · Embalaje dañado'), ('UBICACIÓN', 'Pasillo B · estante 3')]
            rh, step = 140, 62
        else:
            rows = [('INCIDENCIA', 'INC-0127 · Embalaje dañado'), ('UBICACIÓN', 'Pasillo B · estante 3'),
                    ('ORIGEN', 'Cámara 03 · imagen adjunta'), ('ASIGNADA A', 'Responsable de almacén')]
            rh, step = 236, 52
        rrect(c, cx0, ry, cw, rh, 12, fill=CREAM, fa=.96 * ia, stroke=GOLD, sa=.9 * phase2 * ia, sw=3)
        for j, (k, v) in enumerate(rows):
            ra_ = ia * eo(prog(t, N(93.54) + .15 * j + (2.1 if j == 3 else 0), .35))
            ry_ = ry + 38 + j * step
            if V:
                text(c, k, cx0 + 22, ry_ - 6, SEMI(14), (70, 96, 88), ra_, tracking=1.6)
                text(c, v, cx0 + 22, ry_ + 20, MED(20), DEEP, ra_)
            else:
                text(c, k, cx0 + 24, ry_, SEMI(15), (70, 96, 88), ra_, tracking=1.6)
                text(c, v, cx0 + 190, ry_, MED(20), DEEP, ra_)
        sa = eo(prog(t, N(95.67), .4)) * ia
        if sa > 0:
            sy = ry + rh + 12
            rrect(c, cx0, sy, cw, 52, 26, fill=DEEP, fa=.95 * sa, stroke=GOLD, sa=.9 * sa, sw=2)
            ic_person(c, cx0 + 30, sy + 28, 26, GOLD, sa)
            text(c, 'Pendiente de revisión humana', cx0 + 58, sy + 33, SEMI(19), GOLD, sa)


def sc_cierre(c, t, tl, seg):
    gfx_bg(c, t)
    S = (0.64 if V else 0.62)
    LW = 1044 * S
    ox = W / 2 - LW / 2 + 5 * S
    oy = H / 2 - (230 if V else 175)
    gcx, gcy, gsz = ox + (140.5 - 5) * S, oy + 164 * S, 278 * S
    ta = seg['t0'] + .3
    a = eo(prog(t, ta, .7))
    rot = -30 * (1 - eio(prog(t, ta, 1.6)))
    gear(c, gcx, gcy, gsz, rot, a)
    wp = eio(prog(t, ta + .55, 1.0))
    wx, wy, ww, wh = ox + (365 - 5) * S, oy + 122 * S, WORD.width() * S, WORD.height() * S
    if wp > 0:
        c.save(); c.clipRect(skia.Rect.MakeXYWH(wx, wy - 4, ww * wp, wh + 8))
        draw_img(c, WORD, wx, wy, ww, wh, 1.0)
        c.restore()
    rp = eio(prog(t, ta + 1.45, .9))
    ry = oy + 300 * S + (80 if V else 64)
    c.drawLine(W / 2 - 160 * rp, ry, W / 2 + 160 * rp, ry, P(GOLD, .9, stroke=2))
    sa = eo(prog(t, ta + 1.8, .8))
    text(c, 'LO QUE ESTÁ CAMBIANDO', W / 2, ry + (68 if V else 58), SEMI(34 if V else 30), CREAM, sa, align='c', tracking=7)
    ua = eo(prog(t, ta + 2.6, .8))
    text(c, 'engrana-mallorca.com', W / 2, ry + (128 if V else 108), REG(24 if V else 21), CREAM, ua * .55, align='c')


SCENES = dict(intro=sc_intro, combinar=sc_combinar, flujo=sc_flujo, cierre=sc_cierre)

# ================================================================ RÓTULOS SOBRE METRAJE
GLASS = []


def glass(c, x, y, w, h, r, a, fill=DEEP, fa=.62, stroke=CREAM, sa=.16):
    GLASS.append((x, y, w, h, r, a))
    rrect(c, x, y, w, h, r, fill=fill, fa=fa * a, stroke=stroke, sa=sa * a)


def watermark(c, t):
    a = 0.0
    for s in SEGMENTS:
        if s['kind'] == 'clip' and s['t0'] <= t < s['t1'] and not s.get('cctv'):
            a = 1.0
    if a == 0: return
    if V:
        gear(c, 92, 132, 54, (t * 2) % 360, .55)
    else:
        gear(c, 86, 80, 46, (t * 2) % 360, .55)


def scrim(c, a, side='left', amount=.55):
    if a <= 0: return
    p = skia.Paint()
    if V:
        p.setShader(skia.GradientShader.MakeLinear([(0, 0), (0, H * .62)], [CI((0, 0, 0), amount * a), CI((0, 0, 0), 0)]))
        c.drawRect(skia.Rect.MakeWH(W, H * .62), p)
    elif side == 'left':
        p.setShader(skia.GradientShader.MakeLinear([(0, 0), (W * .68, 0)], [CI((0, 0, 0), amount * a), CI((0, 0, 0), 0)]))
        c.drawRect(skia.Rect.MakeWH(W * .68, H), p)
    else:
        p.setShader(skia.GradientShader.MakeLinear([(W, 0), (W * .45, 0)], [CI((0, 0, 0), amount * a), CI((0, 0, 0), 0)]))
        c.drawRect(skia.Rect.MakeXYWH(W * .45, 0, W * .55, H), p)


SCRIMS = [(2.5, 5.55, 'left', .6), (N(15.48) - .3, 24.1, 'left', .5), (44.8, 56.5, 'left', .62), (56.6, 64.6, 'left', .55),
          (67.4, 77.9, 'left', .45), (N(104.91) - .4, 113.8, 'left', .5), (113.9, 121.4, 'left', .5),
          (121.6, 131.1, 'left', .4), (131.3, 138.2, 'left', .6)]


def ov_scrims(c, t):
    for (a0, a1, side, am) in SCRIMS:
        a, _ = vis(t, a0, a1, .6, .5)
        scrim(c, a, side, am)


def ov_titulo(c, t):
    a, p = vis(t, 2.75, 5.45, .8, .4)
    if a <= 0: return
    if V:
        x, y, fs, lh = 90, 360, 78, 88
        l1 = ['La inteligencia', 'artificial ya puede', 'ver lo que tu']
        l2 = ['empresa no ve.']
    else:
        x, y, fs, lh = 150, 280, 74, 84
        l1 = ['La inteligencia artificial', 'ya puede ver lo que']
        l2 = ['tu empresa no ve.']
    kicker(c, f'LO QUE ESTÁ CAMBIANDO  —  EP. {EPISODE}', x, y, a, shadow=10)
    for i, s in enumerate(l1):
        text(c, s, x, y + 100 + i * lh + (1 - p) * 20, HEAD(fs), CREAM, a, shadow=18)
    b = eo(prog(t, 3.5, .7)) * a
    for i, s in enumerate(l2):
        text(c, s, x, y + 100 + (len(l1) + i) * lh + (1 - b) * 16, HEAD(fs), GOLD, b, shadow=18)
    sa = eo(prog(t, 4.0, .6)) * a
    yy = y + 100 + (len(l1) + len(l2)) * lh + (12 if V else 6)
    for i, s in enumerate(wrap(MED(30 if V else 28), 'De las cámaras que graban a los sistemas que interpretan lo que ocurre.', 860 if V else 1100)):
        text(c, s, x, yy + i * 40, MED(30 if V else 28), CREAM, sa * .85, shadow=12)


def ov_cctv(c, t):
    a, _ = vis(t, 5.7, 10.55, .15, .1)
    if a <= 0: return
    m = 54 if V else 44
    pc = P(CREAM, .75 * a, stroke=2.2, cap=skia.Paint.kSquare_Cap)
    L = 46
    top = 240 if V else m
    bot = (H - 520) if V else (H - m)
    for (xx, yy, dx, dy) in [(m, top, 1, 1), (W - m, top, -1, 1), (m, bot, 1, -1), (W - m, bot, -1, -1)]:
        c.drawLine(xx, yy, xx + dx * L, yy, pc); c.drawLine(xx, yy, xx, yy + dy * L, pc)
    blink = 1 if int(t * 1.6) % 2 == 0 else .35
    f = SEMI(22 if V else 19)
    c.drawCircle(m + 30, top + 40, 8, P((214, 74, 58), a * blink))
    text(c, 'REC   CAM 03', m + 48, top + 47, f, CREAM, a * .9, tracking=2)
    secs = 41 * 60 + 7 + int(t - 5.7)
    ts = f'30/11/2026   09:{secs // 60:02d}:{secs % 60:02d}'
    text(c, ts, W - m - 24, top + 47, f, CREAM, a * .9, align='r', tracking=1.5)
    an = eo(prog(t, N(6.84), .4)) * a
    if an > 0:
        text(c, 'ANALIZANDO ESCENA', m + 30, bot - 24, f, GOLD, an, tracking=2.5)


def ov_scan(c, t):
    for s in SEGMENTS:
        if s['kind'] == 'clip' and s.get('scan') and s['t0'] <= t < s['t1']:
            a = min(eo(prog(t, s['t0'], .4)), 1 - prog(t, s['t1'] - .3, .3))
            ph = ((t - s['t0']) / 2.4) % 1
            y = (H * (.12 + .76 * eio(ph))) if not V else (H * (.18 + .55 * eio(ph)))
            g = skia.Paint(AntiAlias=True)
            g.setShader(skia.GradientShader.MakeLinear([(0, y - 60), (0, y)], [CI(GOLD, 0), CI(GOLD, .10 * a)]))
            c.drawRect(skia.Rect.MakeXYWH(0, y - 60, W, 60), g)
            c.drawLine(0, y, W, y, P(GOLD, .55 * a, stroke=1.4))
            x0 = 150 if not V else 90
            y0 = 160 if not V else 250
            if not (43.3 <= t < 64.8):
                kicker(c, 'INSPECCIÓN VISUAL', x0, y0, a * .95, shadow=10)


def ov_capacidades(c, t):
    items = [('Identificar objetos', N(16.08)), ('Comparar patrones', N(17.63)),
             ('Detectar anomalías', N(18.99)), ('Entender situaciones', N(20.62))]
    tout = 24.05
    ka, _ = vis(t, items[0][1] - .3, tout)
    if ka <= 0: return
    x, y0, gap, fs = (90, 380, 84, 42) if V else (150, 300, 76, 40)
    kicker(c, 'LA IA EMPIEZA A INTERPRETAR', x, y0 - 50, ka, shadow=10)
    for i, (s, ti) in enumerate(items):
        a, p = vis(t, ti, tout, .45, .4)
        if a <= 0: continue
        y = y0 + 30 + i * gap
        f = HEAD(fs)
        w = tw(f, s) + 70
        glass(c, x - 4 + (1 - p) * 18, y - fs - 6, w, fs + 30, 12, a, fa=.62)
        c.drawCircle(x + 22 + (1 - p) * 18, y - fs * .36, 7, P(GOLD, a))
        text(c, s, x + 44 + (1 - p) * 18, y + 2, f, CREAM, a)


def case_panel(c, t, tin, tout, kick, title, lines, note):
    a, p = vis(t, tin, tout, .6, .45)
    if a <= 0: return
    x, y = (90, 330) if V else (150, 180)
    w = 900 if V else 860
    f = REG(29 if V else 26)
    rows = []
    for s, ti in lines:
        for k, ln in enumerate(wrap(f, s, w - 110)):
            rows.append((ln, ti, k == 0))
    shown = sum(eo(prog(t, ti - .2, .45)) for _, ti, _ in rows)
    h = 110 + shown * (42 if V else 38) + 20
    glass(c, x - 30, y - 64, w, h + 40, 20, a, fa=.7)
    kicker(c, kick, x, y, a)
    text(c, title, x, y + (66 if V else 60), HEAD(56 if V else 52), CREAM, a)
    yy = y + (122 if V else 112)
    for ln, ti, first in rows:
        la, lp = vis(t, ti, tout, .45, .45)
        if first and la > 0:
            c.drawCircle(x + 8, yy - 9, 5, P(GOLD, la))
        text(c, ln, x + 30 + (1 - lp) * 12, yy, f, CREAM, la * .92)
        yy += 42 if V else 38
    if note:
        na = eo(prog(t, tin + .8, .6)) * a
        text(c, note, x, y - 64 + h + 40 + (34 if V else 30), REG(20 if V else 18), CREAM, na * .7, shadow=8)


def ov_casos(c, t):
    case_panel(c, t, 45.0, 56.45, 'CASO REAL  ·  PRUEBA DE CONCEPTO', 'Hitachi',
               [('Fábrica de Omika (Japón)', N(46.96)),
                ('Con Google Cloud Visual Inspection AI', N(46.04) + .2),
                ('Revisión de los terminales crimpados de los cables de sus cuadros de control', N(49.2)),
                ('Modelo entrenado con unas 100 imágenes de muestra', N(53.84))],
               'Recreación con imágenes de archivo. No es material de Hitachi.')
    case_panel(c, t, 56.9, 64.55, 'EN PRODUCCIÓN', 'LG Electronics',
               [('Inspección visual con IA aplicada a sus líneas de producción', N(57.81)),
                ('Plataforma propia desplegada en fábricas de todo el mundo', N(59.63))],
               'Imágenes de archivo. No es material de LG.')


def ov_situaciones(c, t):
    ka, _ = vis(t, 67.7, 77.85, .5, .4)
    if ka <= 0: return
    x, y = (90, 330) if V else (150, 170)
    kicker(c, 'APLICACIONES POSIBLES', x, y, ka, shadow=10)
    text(c, 'Dependen del sistema, el entrenamiento y la integración', x, y + (40 if V else 36), REG(24 if V else 21), CREAM, ka * .8, shadow=10)
    items = [('01', 'Reconocer mercancía', 67.5, 70.3), ('02', 'Detectar embalajes dañados', 70.3, 74.3),
             ('03', 'Señalar situaciones que necesitan atención', 74.3, 77.9)]
    for n, s, a0, a1 in items:
        a, p = vis(t, a0 + .15, a1 - .15, .4, .3)
        if a <= 0: continue
        f = HEAD(44 if V else 42)
        lines = wrap(f, s, 860 if V else 1100)
        for i, ln in enumerate(lines):
            text(c, ln, x + (70 if V else 64), y + (120 if V else 110) + i * 54 + (1 - p) * 12, f, CREAM, a, shadow=16)
        text(c, n, x, y + (120 if V else 110) + (1 - p) * 12, SEMI(30), GOLD, a, shadow=12)


def ov_factores(c, t):
    items = [('Luz', N(105.07)), ('Ángulo', N(106.0)), ('Calidad de imagen', N(106.93)), ('Datos de entrenamiento', N(108.44))]
    tout = 113.7
    ka, _ = vis(t, items[0][1] - .3, tout)
    if ka <= 0: return
    x, y0 = (90, 360) if V else (150, 210)
    kicker(c, 'INFLUYEN EN EL RESULTADO', x, y0, ka, shadow=10)
    f = SEMI(32 if V else 28)
    for i, (s, ti) in enumerate(items):
        a, p = vis(t, ti, tout, .4, .4)
        if a <= 0: continue
        w = tw(f, s) + 60
        h = 64 if V else 56
        py = y0 + 36 + i * (h + 16)
        glass(c, x + (1 - p) * 16, py, w, h, h / 2, a, fa=.7)
        c.drawCircle(x + 28 + (1 - p) * 16, py + h / 2, 6, P(GOLD, a))
        text(c, s, x + 46 + (1 - p) * 16, py + h / 2 + 10, f, CREAM, a)


def ov_alerta(c, t):
    a, p = vis(t, 104.7, 108.85, .5, .35)
    if a <= 0: return
    w = 560 if not V else 820
    x = W - 140 - w if not V else 130
    y = 640 if not V else 1060
    glass(c, x, y + (1 - p) * 16, w, 150, 16, a, fa=.82, stroke=GOLD, sa=.7)
    ic_alert(c, x + 44, y + 52 + (1 - p) * 16, 34, GOLD, a)
    text(c, 'Alerta · posible embalaje dañado', x + 80, y + 62 + (1 - p) * 16, SEMI(24), CREAM, a)
    text(c, '¿Es correcta? Una persona lo comprueba', x + 80, y + 104 + (1 - p) * 16, REG(21), GOLD, a)


def ov_control(c, t):
    items = [('Validar el sistema', N(113.06)), ('Medir su fiabilidad', N(114.61)), ('Mantener la supervisión humana', N(116.3))]
    tout = 121.4
    ka, _ = vis(t, items[0][1] - .4, tout)
    if ka <= 0: return
    x, y0, gap = (90, 380, 86) if V else (150, 240, 80)
    kicker(c, 'ANTES DE CONFIAR EN UNA DECISIÓN', x, y0 - 30, ka, shadow=10)
    for i, (s, ti) in enumerate(items):
        a, p = vis(t, ti, tout, .4, .4)
        if a <= 0: continue
        y = y0 + 40 + i * gap
        f = HEAD(44 if V else 42)
        c.drawCircle(x + 20, y - 15, 18, P(GOLD, a))
        ic_check(c, x + 20, y - 15, 20, DEEP, a, eo(prog(t, ti + .15, .3)), sw=3)
        text(c, s, x + 56 + (1 - p) * 14, y, f, CREAM, a, shadow=16)


def ov_registrar(c, t):
    for (a0, a1, s, gold) in [(121.8, 126.8, 'ANTES · CÁMARAS QUE REGISTRAN', False), (N(124.87), 131.0, 'AHORA · SISTEMAS QUE INTERPRETAN', True)]:
        a, p = vis(t, a0, a1, .5, .35)
        if a <= 0: continue
        x, y = (90, 250) if V else (150, 210)
        kicker(c, s, x + (1 - p) * 16, y, a, rgb=GOLD if gold else CREAM, shadow=10)


def ov_pregunta(c, t):
    a, p = vis(t, 131.5, 138.1, .7, .45)
    if a <= 0: return
    if V:
        x, y, fs, lines = 90, 380, 72, ['¿Cuántas cosas pasan', 'cada día en tu empresa', 'que todavía nadie', 'está viendo?']
    else:
        x, y, fs, lines = 150, 270, 70, ['¿Cuántas cosas pasan cada día', 'en tu empresa que todavía', 'nadie está viendo?']
    kicker(c, 'LA PREGUNTA', x, y, a, shadow=10)
    for i, s in enumerate(lines):
        la = eo(prog(t, 131.5 + i * .25, .6)) * a
        text(c, s, x, y + 100 + i * (fs + 10) + (1 - la) * 14, HEAD(fs), GOLD if i == len(lines) - 1 else CREAM, la, shadow=20)


OVERLAYS = [ov_scrims, ov_titulo, ov_cctv, ov_scan, ov_detections, ov_capacidades, ov_casos, ov_situaciones,
            ov_factores, ov_alerta, ov_control, ov_registrar, ov_pregunta]


# ================================================================ SUBTÍTULOS
WORDS = load_words()


def norm(s):
    return ''.join(ch for ch in s.lower() if ch.isalnum())


def gold_set():
    toks = [norm(w['text']) for w in WORDS]
    out = set()
    for phrase, after in GOLD_WORDS:
        ph = [norm(x) for x in phrase.split()]
        for i in range(len(toks) - len(ph) + 1):
            if toks[i:i + len(ph)] == ph and WORDS[i]['start'] >= N(after):
                out.update(range(i, i + len(ph)))
                break
    return out


GOLDW = gold_set()


from make_srt import build_cue_idx, NOBREAK


CUES = build_cue_idx()


def sub_lines(idx, font, maxw):
    toks = []
    for j in idx:
        s = WORDS[j]['text']
        toks.append((s, j in GOLDW))
    # quitar punto final para un acabado editorial
    if toks and toks[-1][0].endswith('.') and not toks[-1][0].endswith('..'):
        toks[-1] = (toks[-1][0][:-1], toks[-1][1])
    full = font.measureText(' '.join(s for s, _ in toks))
    if full <= maxw and len(toks) < 8:
        return [toks]
    best, bi = 1e9, 1
    for k in range(1, len(toks)):
        a = font.measureText(' '.join(s for s, _ in toks[:k])); b = font.measureText(' '.join(s for s, _ in toks[k:]))
        sc = max(a, b) + (0 if a <= b * 1.15 else 8) + (0 if toks[k - 1][0].lower().strip(',.…:') not in NOBREAK else 90)
        if sc < best and max(a, b) <= maxw * 1.02:
            best, bi = sc, k
    return [toks[:bi], toks[bi:]]


def draw_subs(c, t):
    fs = 50 if V else 44
    f = SEMI(fs)
    maxw = 880 if V else 1400
    base = (1440 if V else 985)
    lh = fs * 1.28
    for cue in CUES:
        if cue['start'] <= t <= cue['end']:
            a = min(eo(prog(t, cue['start'], .12)), 1 - prog(t, cue['end'] - .1, .1))
            lines = sub_lines(cue['idx'], f, maxw)
            y = base - (len(lines) - 1) * lh
            bw = max(f.measureText(' '.join(s for s, _ in ln)) for ln in lines)
            pv = skia.Paint(AntiAlias=True); pv.setColor(CI((0, 0, 0), .34 * a))
            pv.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 28))
            c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(W / 2 - bw / 2 - 30, y - fs - 14, bw + 60, lh * len(lines) + 22), 30, 30), pv)
            for ln in lines:
                total = f.measureText(' '.join(s for s, _ in ln))
                x = W / 2 - total / 2
                for s, g in ln:
                    text(c, s, x, y, f, GOLD if g else CREAM, a, shadow=14)
                    x += f.measureText(s + ' ')
                y += lh


# ================================================================ METRAJE
GRADE = ('eq=contrast=1.045:saturation=0.9:gamma=0.985,'
         'colorbalance=rs=0.018:bs=-0.028:rm=0.012:bm=-0.018:rh=0.02:bh=-0.03,format=rgb24')
PW, PH = int(W * 1.08) // 2 * 2, int(H * 1.08) // 2 * 2


class ClipReader:
    def __init__(self, seg, t_start):
        self.seg = seg
        sp = seg.get('speed', 1.0)
        self.t_begin = seg['t0'] - seg.get('xf', 0)
        nxt_xf = seg.get('_tail', 0)
        self.t_end = seg['t1'] + nxt_xf
        skip = max(0.0, t_start - seg['t0'])
        src_in = seg['src_in'] + skip * sp
        dur = (self.t_end - max(t_start, seg['t0'])) + 0.5
        fx, fy = seg.get('fx', .5), seg.get('fy', .5)
        vf = (f"setpts=(PTS-STARTPTS)/{sp},fps={FPS},scale={PW}:{PH}:force_original_aspect_ratio=increase:flags=lanczos,"
              f"crop={PW}:{PH}:(iw-{PW})*{fx}:(ih-{PH})*{fy},{GRADE}")
        # el fundido de entrada usa fotogramas anteriores al corte: arrancamos antes si hay xf
        pre = min(seg.get('xf', 0), max(0.0, t_start - self.t_begin)) if t_start < seg['t0'] else 0
        self.local0 = max(t_start, self.t_begin)
        src_in = max(0.0, seg['src_in'] + (self.local0 - seg['t0']) * sp)
        cmd = ['ffmpeg', '-v', 'error', '-ss', f'{src_in:.3f}', '-i', clip_path(seg['id']), '-an', '-vf', vf,
               '-t', f'{dur + 1:.3f}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']
        self.p = subprocess.Popen(cmd, stdout=subprocess.PIPE, bufsize=PW * PH * 3 * 2)
        self.last = None
        self.n = 0

    def frame(self):
        buf = self.p.stdout.read(PW * PH * 3)
        if len(buf) == PW * PH * 3:
            self.last = np.frombuffer(buf, np.uint8).reshape(PH, PW, 3)
        elif self.last is None:
            self.last = np.zeros((PH, PW, 3), np.uint8)
        self.n += 1
        return self.last

    def close(self):
        try:
            self.p.stdout.close(); self.p.kill(); self.p.wait()
        except Exception:
            pass


def kb_params(seg, t):
    span = (seg['t1'] + seg.get('_tail', 0)) - (seg['t0'] - seg.get('xf', 0))
    p = clamp((t - (seg['t0'] - seg.get('xf', 0))) / span)
    mv = seg.get('move', 'in')
    cx, cy = PW / 2, PH / 2
    if mv == 'in':
        z = 1.0 + .07 * p
    elif mv == 'out':
        z = 1.07 - .07 * p
    elif mv == 'static':
        z = 1.0
    else:
        z = 1.055
    vw = PW / z; vh = vw * H / W
    if mv in ('left', 'right'):
        rng_ = (PW - vw) / 2 * .9
        d = (1 - 2 * p) if mv == 'left' else (2 * p - 1)
        cx += rng_ * d
    s = W / vw
    return s, cx - vw / 2, cy - vh / 2


def kenburns(img, seg, t):
    s, x0, y0 = kb_params(seg, t)
    M = np.float32([[s, 0, -x0 * s], [0, s, -y0 * s]])
    return cv2.warpAffine(img, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)


def make_vignette():
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    d = np.sqrt(((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2) / math.sqrt(2)
    v = 1 - .32 * np.clip((d - .45) / .55, 0, 1) ** 1.6
    return np.dstack([(v * 255).astype(np.uint8)] * 3)


VIG = make_vignette()
rng = np.random.default_rng(7)
GRAIN = []
for _ in range(6):
    g = rng.normal(0, 2.2, (H // 2, W // 2)).astype(np.float32)
    g = cv2.resize(g, (W, H), interpolation=cv2.INTER_LINEAR)
    pos = np.clip(g, 0, 255).astype(np.uint8); neg = np.clip(-g, 0, 255).astype(np.uint8)
    GRAIN.append((np.dstack([pos] * 3), np.dstack([neg] * 3)))


def sub_gradient(c):
    p = skia.Paint()
    y0 = H * (.62 if V else .66)
    p.setShader(skia.GradientShader.MakeLinear([(0, y0), (0, H)], [CI((0, 0, 0), 0), CI((0, 0, 0), .64)]))
    c.drawRect(skia.Rect.MakeXYWH(0, y0, W, H - y0), p)


# ================================================================ BUCLE PRINCIPAL
def prepare_segments():
    for i, s in enumerate(SEGMENTS):
        s['_tail'] = SEGMENTS[i + 1].get('xf', 0) if i + 1 < len(SEGMENTS) else 0


def active_segments(t):
    out = []
    for s in SEGMENTS:
        b = s['t0'] - s.get('xf', 0); e = s['t1'] + s.get('_tail', 0)
        if b <= t < e:
            # peso: fundido de entrada en [t0-xf, t0]
            w = 1.0
            if s.get('xf', 0) > 0 and t < s['t0']:
                w = eio((t - b) / s['xf'])
            out.append((s, w))
    return out


def blur_glass(footage):
    for (x, y, w, h, r, a) in GLASS:
        if a <= .02: continue
        x0, y0 = int(max(0, x)), int(max(0, y)); x1, y1 = int(min(W, x + w)), int(min(H, y + h))
        if x1 - x0 < 8 or y1 - y0 < 8: continue
        reg = footage[y0:y1, x0:x1]
        sm = cv2.resize(reg, ((x1 - x0) // 6 + 1, (y1 - y0) // 6 + 1), interpolation=cv2.INTER_AREA)
        sm = cv2.GaussianBlur(sm, (0, 0), 3)
        bl = cv2.resize(sm, (x1 - x0, y1 - y0), interpolation=cv2.INTER_LINEAR)
        mask = np.zeros((y1 - y0, x1 - x0), np.uint8)
        rr = int(min(r, (x1 - x0) / 2, (y1 - y0) / 2))
        cv2.rectangle(mask, (rr, 0), (x1 - x0 - rr, y1 - y0), 255, -1)
        cv2.rectangle(mask, (0, rr), (x1 - x0, y1 - y0 - rr), 255, -1)
        for (cx_, cy_) in [(rr, rr), (x1 - x0 - rr - 1, rr), (rr, y1 - y0 - rr - 1), (x1 - x0 - rr - 1, y1 - y0 - rr - 1)]:
            cv2.circle(mask, (cx_, cy_), rr, 255, -1, cv2.LINE_AA)
        m = (mask.astype(np.float32) * (a / 255.0))[..., None]
        footage[y0:y1, x0:x1] = (bl * m + reg * (1 - m)).astype(np.uint8)


def main():
    prepare_segments()
    t_from, t_to = A.t_from, A.t_to
    n0, n1 = int(round(t_from * FPS)), int(round(t_to * FPS))
    out = A.out or os.path.join(ROOT, 'VIDEO_FINAL', f'_video_{A.fmt}.mp4')
    stills = [float(x) for x in A.stills.split(',')] if A.stills else None
    enc = None
    if not stills and not A.layeronly:
        enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                                '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
                                '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-profile:v', 'high', '-tune', 'film',
                                '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
                                '-movflags', '+faststart', out], stdin=subprocess.PIPE)
    lay = None
    if A.layer:
        lay = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                                '-c:v', 'qtrle', '-pix_fmt', 'argb', A.layer], stdin=subprocess.PIPE)
    readers = {}
    frames = [int(round(s * FPS)) for s in stills] if stills else range(n0, n1)
    final = np.zeros((H, W, 4), np.uint8)
    layer = np.zeros((H, W, 4), np.uint8)
    fsurf = skia.Surface(final); fc = fsurf.getCanvas()
    lsurf = skia.Surface(layer, colorType=skia.kRGBA_8888_ColorType, alphaType=skia.kPremul_AlphaType); lc = lsurf.getCanvas()
    for fi in frames:
        t = fi / FPS
        GLASS.clear()
        act = active_segments(t)
        # --- metraje
        footage = None
        for s, w in act:
            if s['kind'] != 'clip' or A.layeronly: continue
            key = id(s)
            if key not in readers or stills:
                if key in readers: readers[key].close()
                readers[key] = ClipReader(s, t)
            img = kenburns(readers[key].frame(), s, t)
            if footage is None or w >= 1.0:
                footage = img if footage is None else cv2.addWeighted(footage, 1 - w, img, w, 0) if w < 1 else img
            else:
                footage = cv2.addWeighted(footage, 1 - w, img, w, 0)
        # cerrar lectores que ya no se usan
        for k in list(readers.keys()):
            if all(id(s) != k for s, _ in act):
                readers[k].close(); del readers[k]
        if footage is None:
            footage = np.zeros((H, W, 3), np.uint8)
        else:
            footage = cv2.multiply(footage, VIG, scale=1 / 255)
        # --- capa de grafismo (premultiplicada)
        layer[:] = 0
        for s, w in act:
            if s['kind'] != 'gfx': continue
            clip_under = any(o['kind'] == 'clip' for o, _ in act)
            ga = w if clip_under else 1.0
            if t >= s['t1']:  # cola: el segmento siguiente entra en fundido por encima
                nxt = [ww for o, ww in act if o is not s and o['t0'] >= s['t1'] - 1e-6]
                if nxt and clip_under:
                    ga = min(ga, 1 - nxt[0])
            if ga <= 0.002:
                continue
            if ga < 1:
                lc.saveLayerAlpha(None, int(ga * 255))
            # movimiento de cámara lento y continuo en todo el grafismo
            pz = clamp((t - s['t0']) / max(.1, s['t1'] - s['t0']))
            z = 1.0 + .035 * pz
            lc.save(); lc.translate(W / 2, H / 2); lc.scale(z, z); lc.translate(-W / 2, -H / 2)
            SCENES[s['fn']](lc, t, t - s['t0'], s)
            lc.restore()
            if ga < 1:
                lc.restore()
        watermark(lc, t)
        for ov in OVERLAYS:
            ov(lc, t)
        if lay:
            a = layer[..., 3:4].astype(np.float32)
            un = np.where(a > 0, layer[..., :3].astype(np.float32) * 255 / np.maximum(a, 1), 0).astype(np.uint8)
            lay.stdin.write(np.dstack([un, layer[..., 3]]).tobytes())
        if A.layeronly:
            if fi % 150 == 0: print(f'layer {A.fmt} t={t:6.1f}s', flush=True)
            continue
        blur_glass(footage)
        inv = 255 - layer[..., 3]
        comp = cv2.add(layer[..., :3], cv2.multiply(footage, np.dstack([inv] * 3), scale=1 / 255))
        final[..., :3] = comp; final[..., 3] = 255
        if not A.nosubs:
            sub_gradient(fc)
            draw_subs(fc, t)
        gp, gn = GRAIN[fi % len(GRAIN)]
        rgb = final[..., :3]
        rgb = cv2.subtract(cv2.add(rgb, gp), gn)
        final[..., :3] = rgb
        if stills:
            os.makedirs(os.path.dirname(out) or '.', exist_ok=True)
            cv2.imwrite(out.replace('.mp4', '') + f'_{t:07.2f}.jpg', cv2.cvtColor(final[..., :3], cv2.COLOR_RGB2BGR), [cv2.IMWRITE_JPEG_QUALITY, 90])
        else:
            enc.stdin.write(final.tobytes())
        if fi % 150 == 0:
            print(f'{A.fmt} t={t:6.1f}s', flush=True)
    for r in readers.values(): r.close()
    if enc:
        enc.stdin.close(); enc.wait()
    if lay:
        lay.stdin.close(); lay.wait()


if __name__ == '__main__':
    main()
