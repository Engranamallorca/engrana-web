"""Mezcla de audio — ENGRANA · Captar y reactivar clientes.
Locución (siempre por encima) + música Adobe Stock con ducking por palabras + diseño sonoro sintetizado (propio).
Salida: AUDIO/mezcla_final_48k.wav (-14 LUFS integrados, pico real -1 dBTP) y stems para Premiere.
"""
import os, sys, subprocess, json
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from timeline import ROOT, DURATION, NARR_OFFSET, WORDS, C, S as SEGS

SR = 48000
AUD = os.path.join(ROOT, 'AUDIO')
STEMS = os.path.join(AUD, 'stems'); os.makedirs(STEMS, exist_ok=True)
NS = int(DURATION * SR)


def load(path, filters=None):
    cmd = ['ffmpeg', '-v', 'error', '-i', path]
    if filters: cmd += ['-af', filters]
    cmd += ['-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()


def save(path, x):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_s24le', path],
                   input=x.astype(np.float32).tobytes(), check=True)


def place(buf, x, t, gain=1.0, src0=0.0):
    i = int(t * SR); j = int(src0 * SR)
    if i < 0: j -= i; i = 0
    x = x[j:]
    n = min(len(x), len(buf) - i)
    if n > 0: buf[i:i + n] += x[:n] * gain


def db(x): return 10 ** (x / 20)


# ---------------------------------------------------------------- locución
voice = load(os.path.join(AUD, 'locucion_editada_48k.wav'),
             'highpass=f=80,equalizer=f=250:t=q:w=1.2:g=-1.2,equalizer=f=3500:t=q:w=1.4:g=1.5,'
             'acompressor=threshold=-21dB:ratio=2.4:attack=6:release=110:makeup=1.5,loudnorm=I=-16:TP=-2:LRA=6')
V = np.zeros((NS, 2), np.float32); place(V, voice, NARR_OFFSET)

# ---------------------------------------------------------------- música: intriga → crece con la solución → cierre
mus_dir = os.path.join(AUD, 'musica')
main = load(os.path.join(mus_dir, 'AdobeStock_511567171_Ambient-Minimal-Corporate.wav'))
pulse = load(os.path.join(mus_dir, 'AdobeStock_526738101_Aura-Pulses.wav'))
M = np.zeros((NS, 2), np.float32)
OFF = C['en_engrana'] - 17.0        # el crecimiento de la pista (s 17 de la fuente) cae en «En Engrana hemos desarrollado…»
mn = np.zeros((NS, 2), np.float32); place(mn, main, OFF)
pu = np.zeros((NS, 2), np.float32); place(pu, pulse, 0.0, src0=2.0)
tt = np.arange(NS) / SR
xpu = np.clip((OFF + 2.5 - tt) / 2.5, 0, 1)        # pulsos de intriga al principio, se funden con la pista principal
xmn = np.clip((tt - OFF) / 1.5, 0, 1)
M = pu * (xpu * db(-4))[:, None] + mn * xmn[:, None]

# ducking por palabras (la voz siempre por encima)
speech = np.zeros(int(DURATION * 100) + 1, bool)
for w in WORDS:
    speech[max(0, int((w['start'] - .12) * 100)):int((w['end'] + .25) * 100)] = True
idx = np.where(speech)[0]
for a, b in zip(idx[:-1], idx[1:]):
    if 1 < b - a < 70: speech[a:b] = True
target = np.where(speech, -22.5, -15.5)
t100 = np.arange(len(target)) / 100
target[(t100 > C['en_engrana']) & speech] = -21.0     # la música sube un punto con la solución
target[t100 > C['fin_voz'] + .1] = -13.5              # cierre musical
g = np.empty_like(target); g[0] = target[0]
for i in range(1, len(target)):
    k = .05 if target[i] < g[i - 1] else .012
    g[i] = g[i - 1] + (target[i] - g[i - 1]) * k
fade_out = np.clip((DURATION - .15 - t100) / 2.2, 0, 1)
env = np.interp(tt, t100, db(g) * fade_out).astype(np.float32)
M *= env[:, None]

# ---------------------------------------------------------------- diseño sonoro (sintetizado aquí, libre de derechos)
rng = np.random.default_rng(7)
SFX = np.zeros((NS, 2), np.float32)


def stereo(s, pan=0.0):
    return np.stack([s * (1 - pan), s * (1 + pan)], 1).astype(np.float32)


def tick(level=-34, f=2300):
    n = int(.06 * SR); t = np.arange(n) / SR
    s = (np.sin(2 * np.pi * f * t) * np.exp(-t * 90) + .4 * rng.normal(0, 1, n) * np.exp(-t * 300)) * db(level)
    return stereo(s)


def key(level=-40):
    n = int(.035 * SR); t = np.arange(n) / SR
    s = rng.normal(0, 1, n) * np.exp(-t * 260)
    s = np.convolve(s, np.ones(4) / 4, 'same') * db(level)
    return stereo(s, rng.uniform(-.2, .2))


def whoosh(dur=.8, level=-31):
    n = int(dur * SR); t = np.arange(n) / SR
    noise = rng.normal(0, 1, n); out = np.zeros(n)
    for i, k in enumerate([40, 18, 6, 18]):
        a, b = i * n // 4, (i + 1) * n // 4
        out[a:b] = np.convolve(noise, np.ones(k) / k, 'same')[a:b]
    out = np.convolve(out, np.ones(200) / 200, 'same') * 0 + out
    s = out * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 2
    s = s / (np.abs(s).max() + 1e-9) * db(level)
    pan = np.linspace(-.35, .35, n)
    return np.stack([s * (1 - pan), s * (1 + pan)], 1).astype(np.float32)


def blip(level=-32, f=1600):
    n = int(.14 * SR); t = np.arange(n) / SR
    s = (np.sin(2 * np.pi * f * t) + .45 * np.sin(2 * np.pi * f * 2.0 * t)) * np.exp(-t * 38) * (1 - np.exp(-t * 900))
    return stereo(s * db(level) / 1.45)


def connect(level=-31):
    """«conexión»: dos notas ascendentes limpias"""
    out = np.zeros((int(.6 * SR), 2), np.float32)
    for f, dt in [(880.0, 0), (1318.5, .11)]:
        n = int(.4 * SR); t = np.arange(n) / SR
        s = np.sin(2 * np.pi * f * t) * np.exp(-t * 9) * (1 - np.exp(-t * 500)) * db(level)
        i = int(dt * SR); out[i:i + n] += stereo(s)
    return out


def notify(level=-28):
    out = np.zeros((int(.9 * SR), 2), np.float32)
    for f, dt in [(1046.5, 0), (1568.0, .13)]:
        n = int(.6 * SR); t = np.arange(n) / SR
        s = (np.sin(2 * np.pi * f * t) + .2 * np.sin(2 * np.pi * f * 3 * t)) * np.exp(-t * 6) * (1 - np.exp(-t * 400)) * db(level)
        i = int(dt * SR); out[i:i + n] += stereo(s)
    return out


def click(level=-24):
    n = int(.03 * SR); t = np.arange(n) / SR
    s = rng.normal(0, 1, n) * np.exp(-t * 400) + .7 * np.sin(2 * np.pi * 2600 * t) * np.exp(-t * 300)
    return stereo(s * db(level))


def gear(level=-27):
    out = np.zeros((int(.4 * SR), 2), np.float32)
    for k, dt in enumerate([0, .06, .14]):
        n = int(.03 * SR); t = np.arange(n) / SR
        s = rng.normal(0, 1, n) * np.exp(-t * 180) + .6 * np.sin(2 * np.pi * 900 * t) * np.exp(-t * 120)
        s = np.convolve(s, np.ones(3) / 3, 'same') * db(level - k * 3)
        i = int(dt * SR); out[i:i + n] += stereo(s)
    return out


def chime(level=-22, dur=6.0):
    n = int(dur * SR); t = np.arange(n) / SR
    s = np.zeros(n)
    for f, a in [(293.66, 1), (369.99, .6), (440.0, .7), (587.33, .45), (739.99, .25), (880.0, .2)]:
        s += a * np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) * (1 - np.exp(-t * 16)) * np.exp(-t * .7)
    s = s / np.abs(s).max() * db(level)
    d = int(.014 * SR)
    return np.stack([s, np.concatenate([np.zeros(d), s[:-d]])], 1).astype(np.float32)


def hit(level=-20):
    """golpe grave de impacto para el primer fotograma"""
    n = int(1.6 * SR); t = np.arange(n) / SR
    f = 55 * np.exp(-t * 1.2) + 38
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.6) * (1 - np.exp(-t * 300))
    s += .25 * rng.normal(0, 1, n) * np.exp(-t * 30)
    return stereo(s / np.abs(s).max() * db(level))


place(SFX, hit(-19), 0.0)
place(SFX, whoosh(.9, -30), C['piensa'] - .55)
place(SFX, whoosh(.7, -33), C['pero'] - .45)
place(SFX, whoosh(.9, -30), C['en_engrana'] - .55)
place(SFX, whoosh(.8, -32), C['analiza'] - .5)
place(SFX, whoosh(.8, -32), C['deja'] - .8)
place(SFX, whoosh(1.1, -29), C['estan'] - .6)
# tarjetas del olvido y palabras
for k, tt_ in enumerate([C['piensa'] + d for d in (0, .35, .7, 1.05, 1.4)]): place(SFX, tick(-38, 2000 + k * 120), tt_)
for k, c in enumerate(['clientes', 'presupuesto', 'contactos', 'interes']): place(SFX, blip(-33, 1400 + k * 110), C[c] - .03 + (.25 if c == 'interes' else 0))
# panel: conexión CRM ↔ correo
t0p = C['inteligencia'] + .2
place(SFX, connect(-31), t0p + .55); place(SFX, connect(-33), t0p + .8)
# flujo: pasos, hallazgo, borradores
for k, c in enumerate(['analiza', 'historial', 'estudia']): place(SFX, blip(-31, 1500 + k * 140), C[c])
place(SFX, blip(-31, 1920), C['ocurrio'] + .3)
place(SFX, connect(-29), C['ocurrio'])                       # conversación anterior encontrada
place(SFX, blip(-31, 2050), C['prepara'])
for i in range(4): place(SFX, tick(-40, 2400), C['historial'] + 1.2 + i * .5)
# tecleo suave mientras se redactan los borradores
for a, b in [(C['prepara'] + .4, C['conversaciones']), (C['conversaciones'] + .6, C['oportunidades'] + .5)]:
    t_ = a
    while t_ < b:
        place(SFX, key(-43), t_); t_ += rng.uniform(.06, .13)
place(SFX, connect(-32), C['oportunidades'] + .6)            # guardado en borradores
# revisión y envío
place(SFX, click(-22), C['decida'] + .55)                    # clic real del plano del ratón
place(SFX, connect(-28), C['enviarlos'] + .8)                # enviado tras revisión
place(SFX, notify(-27), C['asi'] + .55 + .35)                # respuesta recibida
# oportunidades que se iluminan en la base de datos
for k in range(9): place(SFX, blip(-38, 1600 + (k % 3) * 160), C['porque'] + .5 + k * .42)
# cierre de marca
place(SFX, gear(-25), C['engrana'] - .1)
place(SFX, chime(-21, 6.5), C['engrana'])

# ---------------------------------------------------------------- stems y mezcla
save(os.path.join(STEMS, 'A1_locucion_procesada.wav'), V)
save(os.path.join(STEMS, 'A2_musica_con_ducking.wav'), M)
save(os.path.join(STEMS, 'A3_diseno_sonoro.wav'), SFX)
mix = V + M + SFX
pre = os.path.join(STEMS, '_premix.wav'); save(pre, mix)
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', pre, '-af', 'loudnorm=I=-14:TP=-1.0:LRA=8:print_format=json', '-f', 'null', '-'],
                   capture_output=True, text=True).stderr
js = json.loads(r[r.rindex('{'):r.rindex('}') + 1])
af = (f"loudnorm=I=-14:TP=-1.0:LRA=8:measured_I={js['input_i']}:measured_TP={js['input_tp']}:measured_LRA={js['input_lra']}"
      f":measured_thresh={js['input_thresh']}:offset={js['target_offset']}:linear=true")
out = os.path.join(AUD, 'mezcla_final_48k.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', pre, '-af', af, '-ar', str(SR), '-c:a', 'pcm_s24le', out], check=True)
os.remove(pre)
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', out, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
summ = r[r.rindex('Summary:'):]
print(' '.join(summ.split()))
# relación voz / música (en las zonas con voz)
vm = np.abs(V[:, 0]) > 1e-4
rms = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-12)
print(f'voz {rms(V[vm, 0]):.1f} dBFS · música bajo la voz {rms(M[vm, 0]):.1f} dBFS · diferencia {rms(V[vm, 0]) - rms(M[vm, 0]):.1f} dB')
