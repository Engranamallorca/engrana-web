"""Edición de la locución EP02: acorta pausas largas y acelera un 5 % (rubberband, tono intacto).
Reasigna los tiempos de cada palabra para que todo el montaje siga sincronizado."""
import os, json, subprocess
import numpy as np

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SR = 48000
TEMPO = 1.05
GAP_KEEP = 0.35      # pausas por encima de esto se acortan
GAP_CUT = 0.35       # porcentaje del exceso que se elimina

src = os.path.join(ROOT, 'AUDIO', 'locucion_original_francesca_dari.mp3')
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
a = np.frombuffer(raw, np.float32).copy()
words = [w for w in json.load(open(os.path.join(ROOT, 'SUBTITULOS', 'words_timing_original.json')))['words'] if w['type'] == 'word']

cuts = []  # (inicio, fin) en segundos a eliminar
for w0, w1 in zip(words[:-1], words[1:]):
    g = w1['start'] - w0['end']
    if g > GAP_KEEP:
        r = (g - GAP_KEEP) * GAP_CUT
        mid = (w0['end'] + w1['start']) / 2
        cuts.append((mid - r / 2, mid + r / 2))

out, last = [], 0
fade = int(.008 * SR)
for c0, c1 in cuts:
    seg = a[last:int(c0 * SR)].copy()
    if len(seg) > 2 * fade:
        seg[-fade:] *= np.linspace(1, 0, fade)
        seg[:fade] *= np.linspace(0, 1, fade) if last else 1
    out.append(seg)
    last = int(c1 * SR)
tail = a[last:].copy(); tail[:fade] *= np.linspace(0, 1, fade); out.append(tail)
b = np.concatenate(out)


def remap(t):
    rem = sum(min(max(t - c0, 0), c1 - c0) for c0, c1 in cuts)
    return (t - rem) / TEMPO


tmp = '/tmp/claude-0/ep2_voice_cut.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', tmp], input=b.tobytes(), check=True)
dst = os.path.join(ROOT, 'AUDIO', 'locucion_editada_48k.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-af', f'rubberband=tempo={TEMPO}:formant=preserved:pitchq=quality',
                '-ar', str(SR), '-c:a', 'pcm_s24le', dst], check=True)
for w in words:
    w['start'] = round(remap(w['start']), 3); w['end'] = round(remap(w['end']), 3)
json.dump({'words': words, 'nota': f'tiempos tras acortar pausas y tempo x{TEMPO}'},
          open(os.path.join(ROOT, 'SUBTITULOS', 'words_timing.json'), 'w'), ensure_ascii=False, indent=0)
d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', dst], capture_output=True, text=True).stdout)
print(f'cortes: {len(cuts)}, eliminado {sum(c1 - c0 for c0, c1 in cuts):.2f}s; duración final {d:.2f}s; última palabra {words[-1]["end"]:.2f}s')
