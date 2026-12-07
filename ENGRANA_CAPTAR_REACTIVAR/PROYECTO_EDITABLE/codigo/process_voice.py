"""Edición de la locución (toma v2, generada ya a velocidad 1,1 en ElevenLabs): solo acorta las pausas largas.
Sin estiramiento de tiempo: la versión 1 usaba rubberband y degradaba la voz. Reasigna los tiempos palabra a palabra."""
import os, json, subprocess
import numpy as np

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SR = 48000
TEMPO = 1.0
GAP_DEFAULT = 0.26       # pausa máxima normal entre palabras (en la toma original)
# pausas que se respetan más largas (índice de la palabra tras la pausa -> pausa máxima)
KEEP = {'Piensa': 0.45, 'Con': 0.32, 'En': 0.40, 'Así': 0.30, 'Porque': 0.34,
        'Están': 0.42, 'Engrana.': 0.40, 'Captar': 0.42, 'sin': 0.16, 'pero': 0.36, 'y': 0.30, 'Analiza': 0.42, 'Después,': 0.36}

src = os.path.join(ROOT, 'AUDIO', 'locucion_original_jaime_elevenlabs.mp3')
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                     capture_output=True, check=True).stdout
a = np.frombuffer(raw, np.float32).copy()
words = [w for w in json.load(open(os.path.join(ROOT, 'SUBTITULOS', 'words_timing_original.json')))['words']
         if w['type'] == 'word']

cuts = []
for w0, w1 in zip(words[:-1], words[1:]):
    g = w1['start'] - w0['end']
    keep = KEEP.get(w1['text'], GAP_DEFAULT)
    # las pausas cortas entre palabras dentro de una frase no se tocan
    if g > keep and g > 0.12:
        r = g - keep
        mid = w0['end'] + 0.06 + (g - 0.12) / 2  # centro de la pausa, con margen sobre las colas
        cuts.append((mid - r / 2, mid + r / 2))
# silencio final: deja 0,3 s
end_keep = words[-1]['end'] + 0.3

out, last = [], 0
fade = int(.010 * SR)
for c0, c1 in cuts:
    seg = a[last:int(c0 * SR)].copy()
    seg[-fade:] *= np.linspace(1, 0, fade)
    if last:
        seg[:fade] *= np.linspace(0, 1, fade)
    out.append(seg)
    last = int(c1 * SR)
tail = a[last:int(end_keep * SR)].copy(); tail[:fade] *= np.linspace(0, 1, fade); out.append(tail)
b = np.concatenate(out)


def remap(t):
    rem = sum(min(max(t - c0, 0), c1 - c0) for c0, c1 in cuts)
    return (t - rem) / TEMPO


tmp = '/tmp/claude-0/captar_voice_cut.wav'
os.makedirs(os.path.dirname(tmp), exist_ok=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', tmp],
               input=b.tobytes(), check=True)
dst = os.path.join(ROOT, 'AUDIO', 'locucion_editada_48k.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-af', 'highpass=f=60',
                '-ar', str(SR), '-c:a', 'pcm_s24le', dst], check=True)
for w in words:
    w['start'] = round(remap(w['start']), 3); w['end'] = round(remap(w['end']), 3)
json.dump({'words': words, 'nota': 'tiempos tras acortar pausas largas (sin cambio de tempo)'},
          open(os.path.join(ROOT, 'SUBTITULOS', 'words_timing.json'), 'w'), ensure_ascii=False, indent=0)
d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', dst],
                         capture_output=True, text=True).stdout)
print(f'cortes: {len(cuts)}, eliminado {sum(c1 - c0 for c0, c1 in cuts):.2f}s; duración {d:.2f}s; última palabra {words[-1]["end"]:.2f}s')
