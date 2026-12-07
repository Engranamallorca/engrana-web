"""ENGRANA · Captar y reactivar clientes — línea de tiempo maestra (segundos de la línea final, 30 fps).
Todo se ancla a las palabras de la locución editada (SUBTITULOS/words_timing.json) + NARR_OFFSET."""
import json, os

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
FPS = 30
NARR_OFFSET = 0.5
CLIPS = os.path.join(ROOT, 'VIDEO_CLIPS', '4K')
BUILD = os.path.join(ROOT, 'PROYECTO_EDITABLE', 'build')
os.makedirs(BUILD, exist_ok=True)


def clip_path(cid):
    return os.path.join(CLIPS, f'AdobeStock_{cid}_4K.mov')


def load_words():
    ws = [w for w in json.load(open(os.path.join(ROOT, 'SUBTITULOS', 'words_timing.json')))['words'] if w['type'] == 'word']
    for w in ws:
        w['start'] = round(w['start'] + NARR_OFFSET, 3); w['end'] = round(w['end'] + NARR_OFFSET, 3)
    return ws


WORDS = load_words()


def cue(text, nth=1):
    """Inicio de la n-ésima aparición de una palabra (sin signos) en la locución."""
    k = 0
    for w in WORDS:
        if w['text'].strip('¿?.,…') == text:
            k += 1
            if k == nth: return w['start']
    raise KeyError(text)


C = dict(
    piensa=cue('Piensa'), clientes=cue('Clientes'), empresas=cue('Empresas'), presupuesto=cue('presupuesto'),
    contactos=cue('contactos'), interes=cue('interés'), pero=cue('pero'), con_el_tiempo=cue('Con'),
    olvidados=cue('olvidados'), en_engrana=cue('En'), sistema=cue('sistema'), inteligencia=cue('inteligencia'),
    analiza=cue('Analiza'), historial=cue('historial'), identifica=cue('identifica'), contacto=cue('contacto'),
    estudia=cue('estudia'), ocurrio=cue('ocurrió'), despues=cue('Después'), prepara=cue('prepara'),
    personalizados=cue('personalizados'), conversaciones=cue('conversaciones'), consultas=cue('consultas'),
    oportunidades=cue('oportunidades'), deja=cue('deja'), comercial=cue('comercial', 2),
    revise=cue('revise'), decida=cue('decida'), enviarlos=cue('enviarlos'), asi=cue('Así'), recuperar=cue('recuperar'),
    olvidado=cue('olvidado'), porque=cue('Porque'), proximas=cue('próximas'), fuera=cue('fuera'), nuevos=cue('nuevos'),
    estan=cue('Están'), propia=cue('propia'), engrana=cue('Engrana', 2), captar=cue('Captar'), fin_voz=WORDS[-1]['end'],
    sin=cue('sin'), no_estan=cue('no', 2),
)
DURATION = round(C['fin_voz'] + 2.2, 1)   # cierre con logotipo ~2 s tras la última palabra

# Segmentos. kind: clip | screen (clip con pantalla en croma + interfaz) | gfx (interfaz a pantalla completa)
# Para clips: id (vertical) / idh (horizontal, si cambia), src (inicio en la fuente), speed, move, fx/fy (centro del encuadre vertical)
S = []
def seg(**k): S.append(k)

# Versión 2: solo metraje real, sin interfaces incrustadas en pantallas de ordenador
seg(kind='clip', t0=0.0, t1=C['sin'], id='178896307', src=2.6, speed=1.0, move='in', z0=1.0, z1=1.08, fx=0.3)
seg(kind='clip', t0=C['sin'], t1=C['piensa'], id='425001289', src=2.0, speed=1.0, move='in', z0=1.04, z1=1.1, fx=0.47, xf=0.2)
seg(kind='gfx', t0=C['piensa'], t1=C['pero'], scene='olvido', xf=0.35)
seg(kind='clip', t0=C['pero'], t1=C['con_el_tiempo'], id='692892068', src=0.2, speed=0.8, move='in', fx=0.5, xf=0.3)
seg(kind='clip', t0=C['con_el_tiempo'], t1=C['en_engrana'], id='942128864', src=1.5, speed=0.9, move='in', fx=0.5, xf=0.3)
seg(kind='clip', t0=C['en_engrana'], t1=C['inteligencia'] + 0.2, id='298166757', src=3.0, speed=1.0, move='in', z0=1.0, z1=1.08, fx=0.6, xf=0.3)
seg(kind='gfx', t0=C['inteligencia'] + 0.2, t1=C['analiza'], scene='panel', xf=0.3)
seg(kind='gfx', t0=C['analiza'], t1=C['deja'] - 0.35, scene='flujo', xf=0.3)
seg(kind='gfx', t0=C['deja'] - 0.35, t1=C['decida'] + 0.1, scene='revision', xf=0.3)
seg(kind='clip', t0=C['decida'] + 0.1, t1=C['enviarlos'] + 0.75, id='391423777', src=3.2, speed=1.0, move='in', fx=0.42, xf=0.0)
seg(kind='gfx', t0=C['enviarlos'] + 0.75, t1=C['asi'] + 0.55, scene='revision', xf=0.0)
seg(kind='clip', t0=C['asi'] + 0.55, t1=C['porque'], id='484631392', src=6.0, speed=1.0, move='in', fx=0.62, xf=0.3)
seg(kind='clip', t0=C['porque'], t1=C['no_estan'], id='1933231368', src=2.0, speed=1.0, move='in', z0=1.0, z1=1.07, fx=0.62, xf=0.35)
seg(kind='clip', t0=C['no_estan'], t1=C['estan'], id='383416021', src=3.0, speed=1.0, move='in', z0=1.0, z1=1.06, fx=0.5, xf=0.25)
seg(kind='gfx', t0=C['estan'], t1=DURATION, scene='cierre', xf=0.5)


def dump():
    json.dump({'C': C, 'DURATION': DURATION, 'FPS': FPS, 'segments': S}, open(os.path.join(BUILD, 'timeline.json'), 'w'),
              ensure_ascii=False, indent=1)



# ----------------------------------------------------------------- subtítulos (máx. 2 líneas). *palabra* = clave en dorado
SUB_LINES = """¿Sabes cuántos *clientes potenciales*
puede estar perdiendo tu empresa…
sin darse cuenta?
Piensa en todas esas empresas
con las que hablaste hace meses.
*Clientes* que compraron.
Empresas que pidieron *presupuesto.*
O *contactos* que mostraron interés…
pero con los que nunca volviste a hablar.
Con el tiempo, esos contactos
quedan *olvidados* en una *base de datos.*
En *Engrana* hemos desarrollado un sistema
que utiliza *inteligencia artificial* para cambiar esto.
Analiza tu *historial comercial,*
identifica empresas con las que hace tiempo
que no existe contacto,
y estudia qué ocurrió en cada caso.
Después, prepara *mensajes personalizados,*
teniendo en cuenta las conversaciones anteriores,
las consultas y las oportunidades pendientes.
Y los deja preparados
para que tu comercial los *revise…*
y *decida* cuándo enviarlos.
Así hemos conseguido *recuperar el contacto*
con muchas empresas que prácticamente
ya se habían olvidado de nosotros.
Porque muchas veces,
tus *próximas oportunidades* comerciales
no están fuera, buscando nuevos clientes.
Están dentro de tu *propia base de datos.*
*Engrana.* Captar y reactivar clientes.""".split('\n')


def subtitles():
    out, i = [], 0
    for k, line in enumerate(SUB_LINES):
        toks, key, ws = line.split(), False, []
        for tk in toks:
            st = tk.startswith('*'); en = tk.endswith('*'); clean = tk.strip('*')
            if st: key = True
            w = WORDS[i]; assert w['text'] == clean, (w['text'], clean); i += 1
            ws.append(dict(t=clean, k=key, s=w['start'], e=w['end']))
            if en: key = False
        out.append(ws)
    assert i == len(WORDS)
    subs = []
    for k, ws in enumerate(out):
        t0 = ws[0]['s'] - 0.06
        nxt = out[k + 1][0]['s'] - 0.06 if k + 1 < len(out) else ws[-1]['e'] + 0.6
        t1 = min(ws[-1]['e'] + 0.5, nxt)
        subs.append(dict(t0=round(t0, 3), t1=round(t1, 3), words=[dict(t=w['t'], k=w['k']) for w in ws]))
    return subs


SUBS = subtitles()


def dump():  # noqa: F811
    json.dump({'C': C, 'DURATION': DURATION, 'FPS': FPS, 'segments': S, 'subs': SUBS},
              open(os.path.join(BUILD, 'timeline.json'), 'w'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    dump()
    for s in S: print(f"{s['t0']:6.2f}-{s['t1']:6.2f} {s['kind']:6} {s.get('scene') or s.get('id')} {s.get('uimode','')}")
    print({k: round(v, 2) for k, v in C.items()})
