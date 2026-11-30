"""Mezcla de audio — ENGRANA Ep. 02.
Locución (pista principal) + música Adobe Stock con ducking por palabras + diseño sonoro sintetizado.
Salida: AUDIO/mezcla_final_48k.wav (-14 LUFS, TP -1 dBTP) y stems para Premiere.
"""
import os, sys, subprocess, json, math
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from timeline import *

SR = 48000
AUD = os.path.join(ROOT, 'AUDIO')
STEMS = os.path.join(AUD, 'stems'); os.makedirs(STEMS, exist_ok=True)
NS = int(DURATION * SR)
MUSIC_START = 0.4


def load(path, filters=None):
    cmd = ['ffmpeg', '-v', 'error', '-i', path]
    if filters: cmd += ['-af', filters]
    cmd += ['-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']
    raw = subprocess.run(cmd, capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()


def save(path, x):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-',
                    '-c:a', 'pcm_s24le', path], input=x.astype(np.float32).tobytes(), check=True)


def place(buf, x, t, gain=1.0):
    i = int(t * SR)
    n = min(len(x), len(buf) - i)
    if n > 0: buf[i:i + n] += x[:n] * gain


def db(x): return 10 ** (x / 20)


# ---------------------------------------------------------------- locución
voice_src = os.path.join(AUD, 'locucion_editada_48k.wav')
voice = load(voice_src, 'highpass=f=85,equalizer=f=260:t=q:w=1.2:g=-1.0,equalizer=f=3600:t=q:w=1.4:g=1.0,'
                        'acompressor=threshold=-22dB:ratio=2.2:attack=8:release=120:makeup=1.5,'
                        'loudnorm=I=-16:TP=-2:LRA=7')
V = np.zeros((NS, 2), np.float32)
place(V, voice, NARR_OFFSET)

# ---------------------------------------------------------------- música + ducking por palabras
music = load(os.path.join(AUD, 'musica', 'AdobeStock_511567171_Ambient-Minimal-Corporate.wav'))
M = np.zeros((NS, 2), np.float32)
place(M, music, MUSIC_START)
words = load_words()
speech = np.zeros(int(DURATION * 100) + 1, bool)  # resolución 10 ms
for w in words:
    speech[int((w['start'] - .12) * 100):int((w['end'] + .25) * 100)] = True
# rellenar huecos cortos (< 0.7 s) para que la música no "bombee"
idx = np.where(speech)[0]
for a, b in zip(idx[:-1], idx[1:]):
    if 1 < b - a < 70: speech[a:b] = True
target = np.where(speech, -24.0, -16.5)
t100 = np.arange(len(target)) / 100
target[t100 < NARR_OFFSET - .2] = -13.0           # entrada
target[t100 > 138.2] = -12.0                      # cierre
# suavizado asimétrico (ataque 0.25 s, liberación 0.8 s)
g = np.empty_like(target); g[0] = target[0]
for i in range(1, len(target)):
    k = .04 if target[i] < g[i - 1] else .0125
    g[i] = g[i - 1] + (target[i] - g[i - 1]) * k
fade_in = np.clip((t100 - MUSIC_START) / 1.2, 0, 1)
fade_out = np.clip((DURATION - .3 - t100) / 3.0, 0, 1)
lin = db(g) * fade_in * fade_out
env = np.interp(np.arange(NS) / SR, t100, lin).astype(np.float32)
M *= env[:, None]

# ---------------------------------------------------------------- diseño sonoro (sintetizado, libre de derechos)
rng = np.random.default_rng(3)


def tick(f=2100, dur=.09, level=-30):
    n = int(dur * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 60) + .35 * np.sin(2 * np.pi * f * 1.5 * t) * np.exp(-t * 90)
    s *= db(level)
    return np.stack([s, s], 1).astype(np.float32)


def whoosh(dur=.75, level=-31, up=True):
    n = int(dur * SR); t = np.arange(n) / SR
    noise = rng.normal(0, 1, n)
    # filtro paso banda deslizante (aproximación por sumas móviles)
    out = np.zeros(n)
    k0, k1 = (60, 6) if up else (6, 60)
    for i, (a, b) in enumerate([(0, n // 3), (n // 3, 2 * n // 3), (2 * n // 3, n)]):
        k = int(k0 + (k1 - k0) * i / 2)
        seg = np.convolve(noise, np.ones(k) / k, 'same')[a:b]
        out[a:b] = seg
    env = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 2
    s = out * env
    s = s / (np.abs(s).max() + 1e-9) * db(level)
    pan = np.linspace(-.3, .3, n)
    return np.stack([s * (1 - pan), s * (1 + pan)], 1).astype(np.float32)


def gear_click(level=-27):
    out = np.zeros((int(.5 * SR), 2), np.float32)
    for k, dt in enumerate([0, .07, .16]):
        n = int(.03 * SR); t = np.arange(n) / SR
        s = rng.normal(0, 1, n) * np.exp(-t * 180) + .6 * np.sin(2 * np.pi * 900 * t) * np.exp(-t * 120)
        s = np.convolve(s, np.ones(3) / 3, 'same') * db(level - k * 3)
        i = int(dt * SR); out[i:i + n] += np.stack([s, s], 1)
    return out


def chime(level=-24, dur=5.0):
    n = int(dur * SR); t = np.arange(n) / SR
    s = np.zeros(n)
    for f, a in [(220.0, 1), (277.18, .6), (329.63, .7), (440.0, .45), (554.37, .25), (659.25, .2)]:
        s += a * np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) * (1 - np.exp(-t * 18)) * np.exp(-t * .75)
    s = s / np.abs(s).max() * db(level)
    d = int(.012 * SR)
    return np.stack([s, np.concatenate([np.zeros(d), s[:-d]])], 1).astype(np.float32)


S = np.zeros((NS, 2), np.float32)


def blip(level=-31, f=1750):
    """sonido de reconocimiento: dos parciales cortos y limpios"""
    n = int(.12 * SR); t = np.arange(n) / SR
    s = (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2.01 * t)) * np.exp(-t * 45) * (1 - np.exp(-t * 900))
    s *= db(level) / 1.5
    return np.stack([s, s], 1).astype(np.float32)


def alert_tone(level=-29):
    """alerta discreta: dos notas suaves descendentes"""
    out = np.zeros((int(.7 * SR), 2), np.float32)
    for k, (f, dt) in enumerate([(988.0, 0), (784.0, .16)]):
        n = int(.45 * SR); t = np.arange(n) / SR
        s = (np.sin(2 * np.pi * f * t) + .25 * np.sin(2 * np.pi * f * 3 * t)) * np.exp(-t * 7) * (1 - np.exp(-t * 300)) * db(level)
        i = int(dt * SR); out[i:i + n] += np.stack([s, s], 1)
    return out


place(S, gear_click(-26), .3)
place(S, whoosh(1.1, -33), 1.4)
for d in DETECTIONS:
    if d['kind'] in ('alert', 'warn'):
        place(S, alert_tone(-30), d['t_in'])
    else:
        place(S, blip(-34, 1700 + (hash(d['label']) % 4) * 120), d['t_in'])
rec = [N(16.08), N(17.63), N(18.99), N(20.62),                       # capacidades
       N(46.04) + .2, N(46.96), N(49.2), N(53.84), N(57.81), N(59.63),  # casos
       67.65, 70.45, 74.45,                                             # situaciones
       N(76.98), N(77.64), N(79.58), N(81.86),                          # combinar
       N(84.44), N(85.70), N(86.74), N(89.51), N(93.54), N(95.67),     # flujo
       N(105.07), N(106.0), N(106.93), N(108.44),                       # factores
       N(113.06), N(114.61), N(116.3)]                                  # control
for i, tt in enumerate(rec):
    place(S, blip(-35, 1500 + (i % 3) * 150), tt)
place(S, alert_tone(-29), N(92.37))
place(S, alert_tone(-31), 104.7)
for tt in [78.0, 86.3]:
    place(S, whoosh(.8, -32), tt - .45)
place(S, whoosh(1.3, -31), 138.3 - .5)
place(S, gear_click(-25), 138.6)
place(S, chime(-23, 7.0), 139.0)

# ---------------------------------------------------------------- ambientes industriales reales (Adobe Stock)
AMB = np.zeros((NS, 2), np.float32)
amb_dir = os.path.join(AUD, 'ambientes')


def bed(fname, t0, t1, level_db, fade=1.0):
    x = load(os.path.join(amb_dir, fname))
    n = int((t1 - t0) * SR)
    reps = int(np.ceil(n / len(x))) + 1
    y = np.concatenate([x] * reps)[:n]
    env = np.ones(n, np.float32); fn = int(fade * SR)
    env[:fn] = np.linspace(0, 1, fn); env[-fn:] = np.linspace(1, 0, fn)
    place(AMB, y * env[:, None], t0, db(level_db))


bed('AdobeStock_1925603457_Industrial-Fan-Roar.wav', 2.0, 24.3, -8)
bed('AdobeStock_601811305_Factory-Machinery.wav', 24.0, 64.9, -6)
bed('AdobeStock_1925601445_Empty-Industrial-Warehouse.wav', 64.6, 78.2, -6)
bed('AdobeStock_1925601445_Empty-Industrial-Warehouse.wav', 104.0, 138.6, -8, 1.5)
save(os.path.join(STEMS, 'A4_ambientes.wav'), AMB)
S = S + AMB

# ---------------------------------------------------------------- stems y mezcla
save(os.path.join(STEMS, 'A1_locucion_procesada.wav'), V)
save(os.path.join(STEMS, 'A2_musica_con_ducking.wav'), M)
save(os.path.join(STEMS, 'A3_diseno_sonoro_y_ambientes.wav'), S)
mix = V + M + S
pre = os.path.join(STEMS, '_premix.wav')
save(pre, mix)
# normalización final de dos pasadas
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', pre, '-af', 'loudnorm=I=-14:TP=-1.0:LRA=9:print_format=json', '-f', 'null', '-'],
                   capture_output=True, text=True).stderr
js = json.loads(r[r.rindex('{'):r.rindex('}') + 1])
af = (f"loudnorm=I=-14:TP=-1.0:LRA=9:measured_I={js['input_i']}:measured_TP={js['input_tp']}:measured_LRA={js['input_lra']}"
      f":measured_thresh={js['input_thresh']}:offset={js['target_offset']}:linear=true,aresample=48000")
out = os.path.join(AUD, 'mezcla_final_48k.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', pre, '-af', af, '-ar', '48000', '-c:a', 'pcm_s24le', out], check=True)
os.remove(pre)
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', out, '-af', 'loudnorm=print_format=summary', '-f', 'null', '-'],
                   capture_output=True, text=True).stderr
print(r[r.index('Input Integrated'):r.index('Input Threshold')])
