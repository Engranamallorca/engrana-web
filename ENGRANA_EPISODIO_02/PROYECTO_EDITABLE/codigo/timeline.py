"""ENGRANA | LO QUE ESTÁ CAMBIANDO — Episodio 02
«La inteligencia artificial ya puede ver lo que tu empresa no ve.»
Línea de tiempo maestra. Tiempos en segundos de la línea final; N(t) convierte un tiempo de la locución
(editada: pausas largas acortadas y tempo x1.05) al tiempo final.
"""
import json, os

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
FPS = 30
NARR_OFFSET = 2.0
DURATION = 146.5
EPISODE = '02'

CLIPS4K = os.path.join(ROOT, 'VIDEO_CLIPS', '4K')
RUNWAY = os.path.join(ROOT, 'VIDEO_CLIPS', 'RUNWAY')
RUNWAY_FILES = {'RW_CAJA': 'runway_kling3pro_caja_deteriorada.mp4', 'RW_PIEZA': 'runway_kling3pro_pieza_defecto_linea.mp4'}


def clip_path(cid):
    if cid in RUNWAY_FILES:
        return os.path.join(RUNWAY, RUNWAY_FILES[cid])
    return os.path.join(CLIPS4K, f'AdobeStock_{cid}_4K.mov')


def load_words():
    with open(os.path.join(ROOT, 'SUBTITULOS', 'words_timing.json')) as f:
        d = json.load(f)
    ws = [w for w in d['words'] if w.get('type', 'word') == 'word']
    for w in ws:
        w['start'] += NARR_OFFSET
        w['end'] += NARR_OFFSET
    return ws


def N(t):
    return t + NARR_OFFSET


SEGMENTS = [
    dict(kind='gfx', t0=0.0, t1=2.3, fn='intro'),
    # 1 — UNA CÁMARA OBSERVA
    dict(kind='clip', t0=2.3, t1=5.7, id='912603311', src_in=0.5, move='in', fx=0.62, xf=0.45),
    dict(kind='clip', t0=5.7, t1=10.6, id='417427286', src_in=6.0, move='static', fx=0.55, cctv=True),
    # 2 — LAS MÁQUINAS EMPIEZAN A INTERPRETAR
    dict(kind='clip', t0=10.6, t1=15.3, id='144598186', src_in=2.0, move='in', fx=0.5),
    dict(kind='clip', t0=15.3, t1=19.0, id='1581359338', src_in=4.0, move='left', fx=0.55),
    dict(kind='clip', t0=19.0, t1=24.3, id='1945118149', src_in=3.0, move='in', fx=0.5, scan=True),
    # 3 — EL PROBLEMA INDUSTRIAL
    dict(kind='clip', t0=24.3, t1=27.5, id='615764059', src_in=0.5, move='in', fx=0.5, scan=True, xf=0.3),
    dict(kind='clip', t0=27.5, t1=33.4, id='RW_PIEZA', src_in=0.0, move='static', fx=0.5, speed=0.85),
    dict(kind='clip', t0=33.4, t1=37.4, id='386086558', src_in=1.0, move='in', fx=0.5),
    dict(kind='clip', t0=37.4, t1=43.3, id='1924718144', src_in=2.0, move='right', fx=0.5, scan=True),
    # 4 — UN EJEMPLO REAL (recreación con imágenes de archivo)
    dict(kind='clip', t0=43.3, t1=50.5, id='1562911201', src_in=1.5, move='in', fx=0.5, speed=0.9, xf=0.3),
    dict(kind='clip', t0=50.5, t1=56.7, id='1945118149', src_in=12.0, move='in', fx=0.55),
    dict(kind='clip', t0=56.7, t1=61.0, id='386086558', src_in=6.0, move='right', fx=0.45),
    dict(kind='clip', t0=61.0, t1=64.8, id='615764059', src_in=4.5, move='in', fx=0.5, scan=True),
    # 5 — IMAGINA ESTO EN UN ALMACÉN
    dict(kind='clip', t0=64.8, t1=67.5, id='470509822', src_in=0.0, move='in', fx=0.5, xf=0.4),
    dict(kind='clip', t0=67.5, t1=70.3, id='144598186', src_in=14.0, move='in', fx=0.6),
    dict(kind='clip', t0=70.3, t1=74.3, id='RW_CAJA', src_in=0.5, move='static', fx=0.45),
    dict(kind='clip', t0=74.3, t1=78.0, id='432073587', src_in=1.0, move='in', fx=0.62),
    dict(kind='gfx', t0=78.0, t1=86.3, fn='combinar', xf=0.45),
    # 6 — DE VER UNA IMAGEN A GENERAR UNA ACCIÓN
    dict(kind='gfx', t0=86.3, t1=104.3, fn='flujo', xf=0.35),
    # 7 — LOS LÍMITES Y EL CONTROL HUMANO
    dict(kind='clip', t0=104.3, t1=109.0, id='698454797', src_in=1.0, move='in', fx=0.45, xf=0.45),
    dict(kind='clip', t0=109.0, t1=113.9, id='432073587', src_in=6.0, move='right', fx=0.62),
    dict(kind='clip', t0=113.9, t1=121.6, id='1924718144', src_in=8.0, move='in', fx=0.5, speed=0.7),
    # 8 — CIERRE EDITORIAL
    dict(kind='clip', t0=121.6, t1=126.9, id='912603311', src_in=5.0, move='out', fx=0.62, xf=0.4),
    dict(kind='clip', t0=126.9, t1=131.2, id='144598186', src_in=22.0, move='in', fx=0.5),
    dict(kind='clip', t0=131.2, t1=138.3, id='470509822', src_in=4.0, move='in', fx=0.5),
    dict(kind='gfx', t0=138.3, t1=DURATION, fn='cierre', xf=0.7),
]

# ----------------------------------------------------------------- DETECCIONES (coordenadas normalizadas de la fuente)
# kind: obj (blanco), ok (verde/blanco con check), alert (dorado), warn (dorado discontinuo)
# keys: [(t_fuente, x0, y0, x1, y1), ...] interpoladas
DETECTIONS = [
    # Escena 1 — la cámara empieza a entender (aparecen en «entender»)
    dict(clip='417427286', seg_t0=5.7, t_in=N(6.84), t_out=10.45, label='CAJA', kind='alert', delay=0.0,
         keys=[(8.45, .45, .57, .60, .73), (10.9, .57, .77, .70, .97)]),
    dict(clip='417427286', seg_t0=5.7, t_in=N(6.84) + .25, t_out=10.45, label='PERSONA', kind='obj',
         keys=[(8.45, .45, .12, .68, .92), (10.9, .53, .16, .76, .92)]),
    dict(clip='417427286', seg_t0=5.7, t_in=N(6.84) + .45, t_out=10.45, label='PORTÁTIL', kind='obj',
         keys=[(6.0, .325, .745, .52, .965)]),
    dict(clip='417427286', seg_t0=5.7, t_in=N(6.84) + .6, t_out=10.45, label='MERCANCÍA', kind='obj',
         keys=[(6.0, .70, .14, .93, .74)]),
    # Escena 2 — identificar objetos
    dict(clip='144598186', seg_t0=10.6, t_in=11.2, t_out=15.15, label='PERSONA', kind='obj',
         keys=[(2.0, .0, .12, .17, .99), (4.35, .0, .12, .21, .99), (6.7, .0, .12, .23, .99)]),
    dict(clip='144598186', seg_t0=10.6, t_in=11.45, t_out=15.15, label='PERSONA', kind='obj',
         keys=[(2.0, .15, .20, .32, .99), (4.35, .26, .20, .40, .99), (6.7, .21, .20, .39, .99)]),
    dict(clip='144598186', seg_t0=10.6, t_in=11.8, t_out=15.15, label='CAJAS · ESTANTE', kind='obj',
         keys=[(2.0, .42, .10, .82, .40)]),
    dict(clip='144598186', seg_t0=10.6, t_in=12.1, t_out=15.15, label='MERCANCÍA', kind='obj',
         keys=[(2.0, .45, .58, .97, .96)]),
    dict(clip='1581359338', seg_t0=15.3, t_in=15.5, t_out=18.85, label='MONITOR', kind='obj',
         keys=[(4.0, .27, .38, .43, .66), (5.85, .29, .35, .46, .60), (7.7, .30, .34, .46, .60)]),
    dict(clip='1581359338', seg_t0=15.3, t_in=15.75, t_out=18.85, label='PAQUETES', kind='obj',
         keys=[(4.0, .22, .62, .37, .90), (5.85, .21, .60, .39, .86), (7.7, .21, .60, .39, .86)]),
    dict(clip='1581359338', seg_t0=15.3, t_in=16.0, t_out=18.85, label='PERSONA', kind='obj',
         keys=[(4.0, .58, .20, .95, .99), (5.85, .62, .22, .97, .99), (7.7, .62, .22, .97, .99)]),
    # Escena 3 — la pieza defectuosa (Runway)
    dict(clip='RW_PIEZA', seg_t0=27.5, t_in=N(29.67), t_out=33.3, label='ANOMALÍA · REVISAR', kind='alert',
         keys=[(3.0, .12, .38, .38, .60), (3.5, .27, .39, .53, .61), (4.0, .42, .41, .69, .65),
               (4.5, .58, .43, .86, .67), (5.0, .74, .44, 1.0, .67)]),
    # Escena 4 — recreación del caso Hitachi (terminal crimpado)
    dict(clip='1562911201', seg_t0=43.3, t_in=N(49.2), t_out=50.35, label='TERMINAL', kind='ok',
         keys=[(1.5, .24, .40, .40, .56), (4.75, .52, .37, .66, .53), (8.0, .70, .22, .92, .52)]),
    # Escena 5 — tres situaciones en un almacén
    dict(clip='144598186', seg_t0=67.5, t_in=N(66.73), t_out=70.15, label='REF. 4471 · OK', kind='ok',
         keys=[(14.0, .62, .06, .90, .38)]),
    dict(clip='144598186', seg_t0=67.5, t_in=N(67.33), t_out=70.15, label='NO COINCIDE CON LA REFERENCIA', kind='alert',
         keys=[(14.0, .63, .63, .97, .95)]),
    dict(clip='RW_CAJA', seg_t0=70.3, t_in=N(69.47), t_out=74.15, label='EMBALAJE DAÑADO', kind='alert', inside=True,
         keys=[(0.5, .26, .20, .65, .82), (2.75, .22, .20, .68, .95), (5.0, .16, .22, .73, 1.0)]),
    dict(clip='432073587', seg_t0=74.3, t_in=N(72.3) - .1, t_out=77.85, label='PALÉ FUERA DE ZONA · REVISAR', kind='warn',
         keys=[(1.0, .60, .82, .88, 1.0), (4.7, .62, .80, .90, 1.0)]),
    dict(clip='432073587', seg_t0=74.3, t_in=N(72.3) + .3, t_out=77.85, label='PERSONA', kind='obj',
         keys=[(1.0, .44, .44, .58, 1.0), (2.85, .44, .42, .59, 1.0), (4.7, .44, .40, .60, 1.0)]),
    # Escena 8 — sistemas que interpretan lo que ocurre
    dict(clip='144598186', seg_t0=126.9, t_in=N(127.28), t_out=131.05, label='PERSONA', kind='obj',
         keys=[(22.0, .0, .10, .19, .99), (24.15, .0, .10, .22, .99), (26.3, .0, .10, .24, .99)]),
    dict(clip='144598186', seg_t0=126.9, t_in=N(127.28) + .25, t_out=131.05, label='PERSONA', kind='obj',
         keys=[(22.0, .29, .25, .45, .99), (24.15, .30, .22, .47, .99), (26.3, .27, .22, .45, .99)]),
    dict(clip='144598186', seg_t0=126.9, t_in=N(127.28) + .5, t_out=131.05, label='MERCANCÍA', kind='obj',
         keys=[(22.0, .62, .06, .93, .40)]),
]

GOLD_WORDS = [
    ('entender lo que está viendo', 0), ('interpretar imágenes', 0), ('detectar anomalías', 0),
    ('pasar desapercibidas', 0), ('inspección humana', 0), ('Hitachi', 0), ('prueba de concepto', 0),
    ('cien imágenes', 0), ('LG', 0), ('embalajes dañados', 0), ('información útil', 0),
    ('desencadenar acciones', 0), ('se equivocan', 0), ('supervisión humana', 0),
    ('nadie está viendo', 0), ('Engrana', 0),
]
