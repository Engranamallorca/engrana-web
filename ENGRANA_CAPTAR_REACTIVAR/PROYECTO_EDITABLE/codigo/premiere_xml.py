"""Secuencias editables para Adobe Premiere Pro (Final Cut Pro 7 XML, xmeml v4; Archivo > Importar).

Pistas de vídeo:
  V1  Metraje original de Adobe Stock con sus puntos de entrada/salida (desactivado: referencia para re-montar)
  V2  Imagen compuesta sin rótulos, cortada por planos (MOTION_GRAPHICS/_base_sin_rotulos_<fmt>.mp4)
  V3  Capa de rótulos y subtítulos con canal alfa (MOTION_GRAPHICS/capa_rotulos_<fmt>.mov, ProRes 4444)
Pistas de audio:  A1 locución procesada · A2 música con ducking · A3 diseño sonoro
Los subtítulos también van aparte: SUBTITULOS/ENGRANA_Captar_Reactivar_es-ES.srt
"""
import os, sys, subprocess, json
from xml.sax.saxutils import escape
sys.path.insert(0, os.path.dirname(__file__))
from timeline import ROOT, FPS, DURATION, S, clip_path

OUT = os.path.join(ROOT, 'PROYECTO_EDITABLE')
BASE = 'file://localhost/ENGRANA_CAPTAR_REACTIVAR/'   # Premiere pedirá «Vincular»: apunta a la carpeta y vincula el resto


def fr(t): return int(round(t * FPS))
def rate(): return f'<rate><timebase>{FPS}</timebase><ntsc>FALSE</ntsc></rate>'


def probe(path):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=codec_type,width,height:format=duration', '-of', 'json', path],
                       capture_output=True, text=True)
    return json.loads(r.stdout)


def file_el(fid, rel, dur_s, w=None, h=None, video=True, audio=False, defined=set()):
    if fid in defined: return f'<file id="{fid}"/>'
    defined.add(fid)
    media = ''
    if video: media += f'<video><samplecharacteristics>{rate()}<width>{w}</width><height>{h}</height></samplecharacteristics></video>'
    if audio: media += '<audio><samplecharacteristics><depth>24</depth><samplerate>48000</samplerate></samplecharacteristics><channelcount>2</channelcount></audio>'
    return (f'<file id="{fid}"><name>{escape(os.path.basename(rel))}</name><pathurl>{BASE}{escape(rel)}</pathurl>{rate()}'
            f'<duration>{fr(dur_s)}</duration><media>{media}</media></file>')


def item(cid, name, fileel, start, end, cin, cout, enabled=True, speed=None):
    sp = ''
    if speed and abs(speed - 1) > 1e-3:
        sp = ('<filter><effect><name>Time Remap</name><effectid>timeremap</effectid><effectcategory>motion</effectcategory>'
              '<effecttype>motion</effecttype><mediatype>video</mediatype><parameter><parameterid>speed</parameterid>'
              f'<name>speed</name><value>{speed * 100:.1f}</value></parameter></effect></filter>')
    return (f'<clipitem id="{cid}"><name>{escape(name)}</name><enabled>{"TRUE" if enabled else "FALSE"}</enabled>{rate()}'
            f'<start>{start}</start><end>{end}</end><in>{cin}</in><out>{cout}</out>{fileel}{sp}</clipitem>')


def build(fmt):
    W, H = (1080, 1920) if fmt == 'v' else (1920, 1080)
    defined = set()
    v1, v2 = [], []
    for i, s in enumerate(S):
        start, end = fr(s['t0']), fr(s['t1'])
        if s['kind'] in ('clip', 'screen'):
            cid = s.get('idh', s['id']) if fmt == 'h' else s['id']
            src = s.get('srch', s.get('src', 0)) if fmt == 'h' else s.get('src', 0)
            path = clip_path(cid); info = probe(path)
            vs = [x for x in info['streams'] if x['codec_type'] == 'video'][0]
            sp = s.get('speed', 1.0)
            cin = fr(src); cout = cin + int(round((end - start) * sp))
            fe = file_el(f'stock{cid}', os.path.relpath(path, ROOT), float(info['format']['duration']), vs['width'], vs['height'], defined=defined)
            v1.append(item(f'v1_{i}', f'AdobeStock_{cid}', fe, start, end, cin, cout, enabled=False, speed=sp))
        fe = file_el(f'base{fmt}', f'MOTION_GRAPHICS/_base_sin_rotulos_{fmt}.mp4', DURATION, W, H, defined=defined)
        name = s.get('scene') or (f"pantalla {s.get('ui')} · {s['id']}" if s['kind'] == 'screen' else f"plano {s['id']}")
        v2.append(item(f'v2_{i}', f'{i + 1:02d} {name}', fe, start, end, start, end))
    n = fr(DURATION)
    fe = file_el(f'ovl{fmt}', f'MOTION_GRAPHICS/capa_rotulos_{fmt}.mov', DURATION, W, H, defined=defined)
    v3 = [item('v3_0', 'Rótulos y subtítulos (alfa)', fe, 0, n, 0, n)]
    auds = []
    for k, (rel, nm) in enumerate([('AUDIO/stems/A1_locucion_procesada.wav', 'Locución'), ('AUDIO/stems/A2_musica_con_ducking.wav', 'Música'),
                                   ('AUDIO/stems/A3_diseno_sonoro.wav', 'Diseño sonoro')]):
        fe = file_el(f'aud{k}', rel, DURATION, video=False, audio=True, defined=defined)
        auds.append(f'<track>{item(f"a{k}", nm, fe, 0, n, 0, n)}</track>')
    fmt_el = (f'<format><samplecharacteristics>{rate()}<width>{W}</width><height>{H}</height>'
              '<pixelaspectratio>square</pixelaspectratio></samplecharacteristics></format>')
    xml = ('<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE xmeml>\n<xmeml version="4"><sequence>'
           f'<name>ENGRANA Captar y reactivar · {"vertical 1080x1920" if fmt == "v" else "horizontal 1920x1080"}</name>'
           f'<duration>{n}</duration>{rate()}<media><video>{fmt_el}'
           f'<track>{"".join(v1)}</track><track>{"".join(v2)}</track><track>{"".join(v3)}</track></video>'
           f'<audio>{"".join(auds)}</audio></media></sequence></xmeml>\n')
    out = os.path.join(OUT, f'ENGRANA_Captar_Reactivar_{"vertical" if fmt == "v" else "horizontal"}_PremierePro.xml')
    open(out, 'w', encoding='utf-8').write(xml)
    print(out)


if __name__ == '__main__':
    for f in 'vh': build(f)
