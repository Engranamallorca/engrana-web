"""Genera los recursos multimedia optimizados de la web en web/assets/.

    python3 web/tools/media.py            # todo
    python3 web/tools/media.py img        # solo imágenes
    python3 web/tools/media.py hero       # solo vídeo de portada
    python3 web/tools/media.py episodes   # solo episodios

Para sustituir el material provisional por grabaciones propias, cambia las rutas de
HERO_SHOTS / STILLS y vuelve a ejecutarlo. Ver web/README.md.
"""
import os, sys, json, subprocess
from PIL import Image, ImageOps, ImageEnhance

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'web', 'assets')
IMG = os.path.join(OUT, 'img')
VID = os.path.join(OUT, 'video')
EP1 = os.path.join(ROOT, 'ENGRANA_EPISODIO_01')
EP2 = os.path.join(ROOT, 'ENGRANA_EPISODIO_02')
os.makedirs(IMG, exist_ok=True); os.makedirs(VID, exist_ok=True)
MANIFEST = os.path.join(OUT, 'media.json')


def clip(ep, cid):
    base = EP1 if ep == 1 else EP2
    p4 = os.path.join(base, 'VIDEO_CLIPS', '4K', f'AdobeStock_{cid}_4K.mov')
    return p4 if os.path.exists(p4) else os.path.join(base, 'VIDEO_CLIPS', f'AdobeStock_{cid}.mov')


# ----------------------------------------------------------------- imágenes
# Fotografías y capturas reales de Engrana y sus clientes (ya anonimizadas en el repositorio)
REAL = {
    'almacen-fertilizantes': ('img/almacen-fertilizantes-baleares.jpg', 'real'),
    'muro-aerea': ('img/muro-aerea.jpg', 'real'),
    'muro-vista': ('img/muro-vista.jpg', 'real'),
    'inox-pipeline': ('img/inox-pipeline-comercial.jpg', 'captura'),
    'inox-panel': ('img/inox-panel-comercial.jpg', 'captura'),
    'taxi25-admin': ('img/taxi25-administracion.jpg', 'captura'),
    'taxi25-acceso': ('img/taxi25-acceso.jpg', 'captura'),
    'ep01-portada': ('ENGRANA_EPISODIO_01/PORTADAS/portada_EP01_horizontal_1920x1080.jpg', 'propio'),
    'ep02-portada': ('ENGRANA_EPISODIO_02/PORTADAS/portada_EP02_horizontal_1920x1080.jpg', 'propio'),
}
# Fotogramas de metraje documental con licencia (Adobe Stock). PROVISIONALES hasta grabar material propio.
STILLS = {
    'st-telefono': (1, '178896307', 9.0),
    'st-papeles': (1, '473123851', 3.0),
    'st-hoja-calculo': (1, '960578125', 6.0),
    'st-teclado': (1, '600233465', 4.0),
    'st-preparacion': (1, '520299893', 12.0),
    'st-escaneo': (2, '1581359338', 6.0),
    'st-equipo': (1, '298166757', 5.0),
    'st-revision': (1, '425001289', 4.0),
    'st-inspeccion': (2, '386086558', 4.0),
    'st-terminales': (2, '1945118149', 14.0),
    'st-nave': (2, '470509822', 6.0),
    'st-responsable': (2, '698454797', 5.0),
    'st-pasillo': (2, '144598186', 4.5),
    'st-crimpado': (2, '1562911201', 3.0),
}
WIDTHS = [640, 1280, 1920]


def grade(im):
    im = ImageEnhance.Color(im).enhance(.86)
    im = ImageEnhance.Contrast(im).enhance(1.04)
    r, g, b = im.split()
    r = r.point(lambda v: min(255, int(v * 1.015))); b = b.point(lambda v: int(v * .975))
    return Image.merge('RGB', (r, g, b))


def save_variants(name, im, kind, man):
    im = im.convert('RGB')
    w0, h0 = im.size
    sizes = [w for w in WIDTHS if w < w0] + [min(w0, 2400)]
    sizes = sorted(set(sizes))
    out = []
    for w in sizes:
        h = round(h0 * w / w0)
        r = im.resize((w, h), Image.LANCZOS)
        base = os.path.join(IMG, f'{name}-{w}')
        r.save(base + '.avif', quality=52, speed=6)
        r.save(base + '.webp', quality=78, method=6)
        r.save(base + '.jpg', quality=80, optimize=True, progressive=True)
        out.append(w)
    man[name] = dict(w=w0 if w0 <= 2400 else 2400, h=round(h0 * min(w0, 2400) / w0), widths=out, kind=kind)
    print('img', name, out)


def frame(path, t):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(t), '-i', path, '-frames:v', '1', '-vf', 'scale=2400:-2:flags=lanczos',
                          '-f', 'image2pipe', '-vcodec', 'png', '-'], capture_output=True, check=True).stdout
    from io import BytesIO
    return Image.open(BytesIO(raw)).convert('RGB')


def build_images():
    man = json.load(open(MANIFEST)) if os.path.exists(MANIFEST) else {}
    for name, (rel, kind) in REAL.items():
        save_variants(name, Image.open(os.path.join(ROOT, rel)), kind, man)
    for name, (ep, cid, t) in STILLS.items():
        save_variants(name, grade(frame(clip(ep, cid), t)), 'archivo-licenciado', man)
    # logotipos originales (sin redibujar): versión clara y oscura, sin alterar proporciones
    for src, dst in [('ENGRANA_EPISODIO_01/MOTION_GRAPHICS/logo_engrana_blanco_limpio.png', 'logo-engrana-claro'),
                     ('ENGRANA_EPISODIO_01/MOTION_GRAPHICS/logo_engrana_color_limpio.png', 'logo-engrana-oscuro')]:
        im = Image.open(os.path.join(ROOT, src)).convert('RGBA')
        bbox = im.getchannel('A').getbbox(); im = im.crop(bbox)
        for w in [240, 480]:
            r = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
            r.save(os.path.join(IMG, f'{dst}-{w}.png'), optimize=True)
            r.save(os.path.join(IMG, f'{dst}-{w}.webp'), quality=90, method=6, lossless=False)
        man[dst] = dict(w=im.width, h=im.height, ratio=round(im.width / im.height, 4), kind='logo')
    ico = Image.open(os.path.join(ROOT, 'icono.png')).convert('RGBA')
    for s in [32, 180, 192, 512]:
        ico.resize((s, s), Image.LANCZOS).save(os.path.join(IMG, f'icono-{s}.png'), optimize=True)
    json.dump(man, open(MANIFEST, 'w'), indent=1)


# ----------------------------------------------------------------- vídeo de portada
# (ep, clip, segundo de inicio). Planos reales de metraje documental con licencia + captura real
# del sistema comercial de INOX-BRICO. Sustituir por grabaciones propias cuando existan.
HERO_SHOTS = [
    ('clip', 2, '470509822', 1.0, 'nave industrial'),
    ('clip', 1, '520299893', 2.0, 'preparación de pedidos'),
    ('clip', 2, '1945118149', 3.0, 'primer plano de producto'),
    ('clip', 2, '1581359338', 4.5, 'persona trabajando en un ordenador'),
    ('shot', None, 'img/inox-pipeline-comercial.jpg', 0, 'interfaz real de un sistema comercial'),
    ('clip', 2, '144598186', 2.0, 'empresa funcionando'),
]
SEG = 3.6
XF = 0.6
GRADE = 'eq=contrast=1.05:saturation=0.82:gamma=0.97,colorbalance=rs=0.02:bs=-0.03:rm=0.01:bm=-0.02'


def hero_variant(W, H, out, crf):
    inputs, chains = [], []
    for i, (kind, ep, src, t0, _) in enumerate(HERO_SHOTS):
        if kind == 'clip':
            inputs += ['-ss', str(t0), '-t', str(SEG + 0.2), '-i', clip(ep, src)]
            # recuadro ligeramente mayor que la salida para un travelling lateral lento
            bw, bh = int(W * 1.12) // 2 * 2, int(H * 1.12) // 2 * 2
            chains.append(f'[{i}:v]fps=24,scale={bw}:{bh}:force_original_aspect_ratio=increase:flags=lanczos,crop={bw}:{bh},'
                          f"crop={W}:{H}:x='({bw}-{W})*(0.15+0.7*t/{SEG})':y='({bh}-{H})/2',{GRADE},setsar=1,format=yuv420p[v{i}]")
        else:
            inputs += ['-loop', '1', '-t', str(SEG + 0.2), '-i', os.path.join(ROOT, src)]
            bw = int(W * 1.6) // 2 * 2
            chains.append(f"[{i}:v]fps=24,scale={bw}:-2:flags=lanczos,pad=iw:max(ih\\,{H}):0:(oh-ih)/2:color=0x0b1715,"
                          f"crop={W}:{H}:x='(iw-{W})*(0.05+0.5*t/{SEG})':y='(ih-{H})/2',setsar=1,format=yuv420p[v{i}]")
    n = len(HERO_SHOTS)
    last = 'v0'; off = SEG - XF
    for i in range(1, n):
        o = f'x{i}'
        chains.append(f'[{last}][v{i}]xfade=transition=fade:duration={XF}:offset={off:.2f}[{o}]')
        last = o; off += SEG - XF
    fc = ';'.join(chains)
    cmd = ['ffmpeg', '-v', 'error', '-y'] + inputs + ['-filter_complex', fc, '-map', f'[{last}]', '-an',
           '-c:v', 'libx264', '-preset', 'slow', '-crf', str(crf), '-profile:v', 'high', '-pix_fmt', 'yuv420p',
           '-movflags', '+faststart', os.path.join(VID, out)]
    subprocess.run(cmd, check=True)
    print('hero', out, os.path.getsize(os.path.join(VID, out)) // 1024, 'KB')


def build_hero():
    hero_variant(1600, 900, 'portada-escritorio.mp4', 30)
    hero_variant(720, 1280, 'portada-movil.mp4', 30)
    # póster: primer fotograma
    for f, n in [('portada-escritorio.mp4', 'portada-poster'), ('portada-movil.mp4', 'portada-poster-movil')]:
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', '0.8', '-i', os.path.join(VID, f), '-frames:v', '1', '-f', 'image2pipe',
                              '-vcodec', 'png', '-'], capture_output=True, check=True).stdout
        from io import BytesIO
        im = Image.open(BytesIO(raw)).convert('RGB')
        im.save(os.path.join(IMG, n + '.avif'), quality=50); im.save(os.path.join(IMG, n + '.webp'), quality=72)
        im.save(os.path.join(IMG, n + '.jpg'), quality=72, optimize=True, progressive=True)


def build_episodes():
    for ep, src in [(1, 'ENGRANA_EPISODIO_01/VIDEO_FINAL/REDES/ENGRANA_EP01_HORIZONTAL_1920x1080_redes.mp4'),
                    (2, 'ENGRANA_EPISODIO_02/VIDEO_FINAL/REDES/ENGRANA_EP02_HORIZONTAL_1920x1080_redes.mp4')]:
        out = os.path.join(VID, f'episodio-{ep:02d}-720p.mp4')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(ROOT, src), '-vf', 'scale=1280:720:flags=lanczos',
                        '-c:v', 'libx264', '-preset', 'slow', '-crf', '27', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', out], check=True)
        print('ep', ep, os.path.getsize(out) // 1024, 'KB')


if __name__ == '__main__':
    what = sys.argv[1:] or ['img', 'hero', 'episodes']
    if 'img' in what: build_images()
    if 'hero' in what: build_hero()
    if 'episodes' in what: build_episodes()
