"""SRT (es-ES) a partir de los mismos bloques que se queman en el vídeo."""
import os, sys, json
sys.path.insert(0, os.path.dirname(__file__))
from timeline import ROOT, SUBS


def ts(t):
    ms = int(round(t * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f'{h:02d}:{m:02d}:{s:02d},{ms:03d}'


def wrap(txt, maxc=38):
    if len(txt) <= maxc: return txt
    ws = txt.split(); best = None
    for i in range(1, len(ws)):
        a, b = ' '.join(ws[:i]), ' '.join(ws[i:])
        sc = max(len(a), len(b))
        if best is None or sc < best[0]: best = (sc, a + '\n' + b)
    return best[1]


lines = []
for i, s in enumerate(SUBS, 1):
    txt = ' '.join(w['t'] for w in s['words'])
    lines += [str(i), f"{ts(s['t0'])} --> {ts(s['t1'])}", wrap(txt), '']
out = os.path.join(ROOT, 'SUBTITULOS', 'ENGRANA_Captar_Reactivar_es-ES.srt')
open(out, 'w', encoding='utf-8').write('\n'.join(lines))
print(out, len(SUBS), 'bloques')
