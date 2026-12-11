PARTE 2 DE 3 del encargo «Web principal». No respondas todavía: espera a recibir las 3 partes y la palabra «fin».

## ANEXO D — Archivos completos de la web principal

> Para consulta: textos actuales en los 3 idiomas, estilos y comportamiento. **No los reescribas enteros**: entrega solo lo que cambies, como dice el punto 5.
### `web/content/site.mjs` (completo)
```javascript
// =====================================================================
// ENGRANA · configuración global del sitio, rutas y textos de interfaz
// Para añadir una página: añade su clave a ROUTES con la ruta en cada idioma.
// =====================================================================

export const SITE = {
  url: 'https://www.engrana-mallorca.com',
  name: 'Engrana',
  email: 'info@engrana-mallorca.com',
  founder: 'Jaume Moranta',
  locality: 'Muro',
  region: 'Mallorca, Illes Balears',
  country: 'ES',
  googleAds: 'AW-18540834573', // se carga solo tras aceptar cookies
  ga4: '',                     // opcional: G-XXXXXXX
};

export const LANGS = ['es', 'en', 'de'];
export const DEFAULT_LANG = 'es';
export const LOCALE = { es: 'es_ES', en: 'en_GB', de: 'de_DE' };
export const LANG_NAME = { es: 'Español', en: 'English', de: 'Deutsch' };

// Ruta (sin el prefijo de idioma) de cada página en cada idioma
export const ROUTES = {
  home: { es: '', en: '', de: '' },
  solutions: { es: 'soluciones', en: 'solutions', de: 'loesungen' },
  'svc-automation': { es: 'soluciones/automatizacion-empresarial', en: 'solutions/business-automation', de: 'loesungen/prozessautomatisierung' },
  'svc-crm': { es: 'soluciones/sistemas-comerciales-crm', en: 'solutions/sales-systems-crm', de: 'loesungen/vertriebssysteme-crm' },
  'svc-ai': { es: 'soluciones/inteligencia-artificial', en: 'solutions/applied-ai', de: 'loesungen/angewandte-ki' },
  'svc-web': { es: 'soluciones/desarrollo-web-aplicaciones', en: 'solutions/web-and-app-development', de: 'loesungen/web-und-app-entwicklung' },
  'svc-marketing': { es: 'soluciones/marketing-digital', en: 'solutions/digital-marketing', de: 'loesungen/digitales-marketing' },
  projects: { es: 'proyectos', en: 'projects', de: 'projekte' },
  'prj-inox': { es: 'proyectos/inox-brico', en: 'projects/inox-brico', de: 'projekte/inox-brico' },
  'prj-gaspar': { es: 'proyectos/gaspar-pico', en: 'projects/gaspar-pico', de: 'projekte/gaspar-pico' },
  'prj-taxi': { es: 'proyectos/taxi-25-muro', en: 'projects/taxi-25-muro', de: 'projekte/taxi-25-muro' },
  changing: { es: 'lo-que-esta-cambiando', en: 'what-is-changing', de: 'was-sich-veraendert' },
  'ep-01': { es: 'lo-que-esta-cambiando/la-ia-empieza-a-trabajar', en: 'what-is-changing/ai-starts-to-work', de: 'was-sich-veraendert/ki-beginnt-zu-arbeiten' },
  'ep-02': { es: 'lo-que-esta-cambiando/la-ia-ya-puede-ver', en: 'what-is-changing/ai-can-now-see', de: 'was-sich-veraendert/ki-kann-jetzt-sehen' },
  about: { es: 'sobre-engrana', en: 'about', de: 'ueber-engrana' },
  blog: { es: 'blog', en: 'blog', de: 'blog' },
  'post-senales': { es: 'blog/senales-web-pierde-clientes', en: 'blog/signs-your-website-loses-customers', de: 'blog/anzeichen-website-verliert-kunden' },
  diagnostic: { es: 'diagnostico', en: 'assessment', de: 'analyse' },
  contact: { es: 'contacto', en: 'contact', de: 'kontakt' },
  thanks: { es: 'gracias', en: 'thank-you', de: 'danke' },
  privacy: { es: 'privacidad', en: 'privacy', de: 'datenschutz' },
};

export function path(key, lang) {
  const r = ROUTES[key];
  if (!r) throw new Error('Ruta desconocida: ' + key);
  return `/${lang}/` + (r[lang] ? r[lang] + '/' : '');
}

export const UI = {
  es: {
    skip: 'Saltar al contenido', menu: 'Menú', close: 'Cerrar', home: 'Inicio',
    nav: { solutions: 'Soluciones', projects: 'Proyectos', changing: 'Lo que está cambiando', about: 'Sobre Engrana', contact: 'Contacto', blog: 'Blog' },
    cta: 'Diagnóstico gratuito', allSolutions: 'Ver todas las soluciones', langLabel: 'Idioma',
    tagline: 'Tecnología aplicada · Mallorca · España',
    footer: {
      claim: 'Ingeniería digital para empresas que quieren trabajar mejor.',
      solutions: 'Soluciones', company: 'Empresa', contact: 'Contacto',
      where: 'Muro, Mallorca · y a distancia', response: 'Respuesta en menos de 48 horas',
      privacy: 'Privacidad y cookies', cookies: 'Configurar cookies', rights: 'Todos los derechos reservados.',
    },
    breadcrumb: 'Ruta de navegación', readMore: 'Leer más', viewProject: 'Ver el proyecto', viewEpisode: 'Ver el episodio',
    learnMore: 'Conocer la solución', status: 'Estado', sector: 'Sector', location: 'Ubicación', format: 'Formato', clients: 'Clientes',
    minutes: 'min', episode: 'Episodio', duration: 'Duración', published: 'Publicado', sources: 'Fuentes', transcript: 'Transcripción',
    play: 'Reproducir', pause: 'Pausar vídeo', playBg: 'Reproducir vídeo', related: 'Sigue explorando',
    cookies: {
      text: 'Usamos cookies de medición de Google solo si las aceptas. Sin ellas, la web funciona igual.',
      accept: 'Aceptar', reject: 'Rechazar', more: 'Política de cookies',
    },
    form: {
      name: 'Nombre', company: 'Empresa', email: 'Correo electrónico', phone: 'Teléfono (opcional)', sector: 'Sector',
      message: 'Cuéntanos cómo trabajáis y qué os gustaría mejorar', send: 'Enviar', sending: 'Enviando…',
      privacy: 'He leído la <a href="{privacy}">política de privacidad</a> y acepto que Engrana use estos datos para responder a mi solicitud.',
      required: 'Este campo es necesario.', invalidEmail: 'Revisa el correo, por ejemplo nombre@empresa.com.',
      tooShort: 'Cuéntanos un poco más, por favor.', invalidPhone: 'Revisa el número de teléfono.', accept: 'Necesitamos tu aceptación para responderte.',
      error: 'No se ha podido enviar. Inténtalo de nuevo o escríbenos a',
      sectors: ['Distribución y mayoristas', 'Industria y fabricación', 'Construcción y servicios técnicos', 'Comercio', 'Transporte y logística', 'Inmobiliaria', 'Asesoría y servicios profesionales', 'Otro'],
      choose: 'Elige una opción',
    },
    notFound: { title: 'Esta página no existe', text: 'Puede que la dirección haya cambiado. Estas son las secciones principales:', back: 'Volver al inicio' },
  },
  en: {
    skip: 'Skip to content', menu: 'Menu', close: 'Close', home: 'Home',
    nav: { solutions: 'Solutions', projects: 'Projects', changing: 'What is changing', about: 'About Engrana', contact: 'Contact', blog: 'Blog' },
    cta: 'Free assessment', allSolutions: 'See all solutions', langLabel: 'Language',
    tagline: 'Applied technology · Mallorca · Spain',
    footer: {
      claim: 'Digital engineering for companies that want to work better.',
      solutions: 'Solutions', company: 'Company', contact: 'Contact',
      where: 'Muro, Mallorca · and remotely', response: 'We reply within 48 hours',
      privacy: 'Privacy and cookies', cookies: 'Cookie settings', rights: 'All rights reserved.',
    },
    breadcrumb: 'Breadcrumb', readMore: 'Read more', viewProject: 'View the project', viewEpisode: 'Watch the episode',
    learnMore: 'Explore the solution', status: 'Status', sector: 'Sector', location: 'Location', format: 'Format', clients: 'Customers',
    minutes: 'min', episode: 'Episode', duration: 'Duration', published: 'Published', sources: 'Sources', transcript: 'Transcript',
    play: 'Play', pause: 'Pause video', playBg: 'Play video', related: 'Keep exploring',
    cookies: {
      text: 'We only use Google measurement cookies if you accept them. The site works the same without them.',
      accept: 'Accept', reject: 'Decline', more: 'Cookie policy',
    },
    form: {
      name: 'Name', company: 'Company', email: 'Email', phone: 'Phone (optional)', sector: 'Industry',
      message: 'Tell us how you work today and what you would like to improve', send: 'Send', sending: 'Sending…',
      privacy: 'I have read the <a href="{privacy}">privacy policy</a> and agree that Engrana may use this information to reply to my request.',
      required: 'This field is required.', invalidEmail: 'Please check the email address, e.g. name@company.com.',
      tooShort: 'Please tell us a little more.', invalidPhone: 'Please check the phone number.', accept: 'We need your consent to reply.',
      error: 'The message could not be sent. Please try again or email us at',
      sectors: ['Distribution and wholesale', 'Industry and manufacturing', 'Construction and technical services', 'Retail', 'Transport and logistics', 'Real estate', 'Professional services', 'Other'],
      choose: 'Choose an option',
    },
    notFound: { title: 'This page does not exist', text: 'The address may have changed. These are the main sections:', back: 'Back to home' },
  },
  de: {
    skip: 'Zum Inhalt springen', menu: 'Menü', close: 'Schließen', home: 'Start',
    nav: { solutions: 'Lösungen', projects: 'Projekte', changing: 'Was sich verändert', about: 'Über Engrana', contact: 'Kontakt', blog: 'Blog' },
    cta: 'Kostenlose Analyse', allSolutions: 'Alle Lösungen ansehen', langLabel: 'Sprache',
    tagline: 'Angewandte Technologie · Mallorca · Spanien',
    footer: {
      claim: 'Digitales Engineering für Unternehmen, die besser arbeiten wollen.',
      solutions: 'Lösungen', company: 'Unternehmen', contact: 'Kontakt',
      where: 'Muro, Mallorca · und remote', response: 'Antwort innerhalb von 48 Stunden',
      privacy: 'Datenschutz und Cookies', cookies: 'Cookie-Einstellungen', rights: 'Alle Rechte vorbehalten.',
    },
    breadcrumb: 'Brotkrumennavigation', readMore: 'Weiterlesen', viewProject: 'Zum Projekt', viewEpisode: 'Folge ansehen',
    learnMore: 'Zur Lösung', status: 'Status', sector: 'Branche', location: 'Standort', format: 'Format', clients: 'Kunden',
    minutes: 'Min.', episode: 'Folge', duration: 'Dauer', published: 'Veröffentlicht', sources: 'Quellen', transcript: 'Transkript',
    play: 'Abspielen', pause: 'Video pausieren', playBg: 'Video abspielen', related: 'Weiter entdecken',
    cookies: {
      text: 'Messcookies von Google setzen wir nur mit Ihrer Zustimmung. Die Website funktioniert auch ohne sie.',
      accept: 'Akzeptieren', reject: 'Ablehnen', more: 'Cookie-Richtlinie',
    },
    form: {
      name: 'Name', company: 'Unternehmen', email: 'E-Mail', phone: 'Telefon (optional)', sector: 'Branche',
      message: 'Beschreiben Sie kurz, wie Sie heute arbeiten und was Sie verbessern möchten', send: 'Senden', sending: 'Wird gesendet …',
      privacy: 'Ich habe die <a href="{privacy}">Datenschutzerklärung</a> gelesen und bin einverstanden, dass Engrana diese Daten zur Beantwortung meiner Anfrage verwendet.',
      required: 'Dieses Feld ist erforderlich.', invalidEmail: 'Bitte prüfen Sie die E-Mail-Adresse, z. B. name@firma.de.',
      tooShort: 'Bitte schreiben Sie uns etwas mehr.', invalidPhone: 'Bitte prüfen Sie die Telefonnummer.', accept: 'Ohne Ihre Zustimmung können wir nicht antworten.',
      error: 'Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an',
      sectors: ['Großhandel und Distribution', 'Industrie und Fertigung', 'Bau und technische Dienstleistungen', 'Einzelhandel', 'Transport und Logistik', 'Immobilien', 'Beratung und Dienstleistungen', 'Sonstiges'],
      choose: 'Bitte auswählen',
    },
    notFound: { title: 'Diese Seite gibt es nicht', text: 'Möglicherweise hat sich die Adresse geändert. Das sind die wichtigsten Bereiche:', back: 'Zur Startseite' },
  },
};
```

### `web/content/pages.mjs` (completo)
```javascript
// =====================================================================
// Textos de la portada y de las páginas de empresa, índices, contacto y legal.
// En los titulares, *palabra* se muestra en cursiva editorial.
// =====================================================================

export const HOME = {
  es: {
    seoTitle: 'Engrana · Automatización, CRM e IA para empresas en Mallorca',
    meta: 'Diseñamos automatizaciones, sistemas comerciales e inteligencia artificial para que las empresas trabajen con más orden, control y tiempo. Desde Muro, Mallorca.',
    hero: {
      h1: 'Tu empresa no necesita trabajar más. Necesita que todo *funcione mejor*.',
      text: 'Diseñamos automatizaciones, sistemas comerciales e inteligencia artificial para que las empresas trabajen con más orden, control y tiempo.',
      cta1: 'Descubrir qué podemos mejorar', cta2: 'Ver proyectos reales',
    },
    problem: {
      eyebrow: 'El punto de partida',
      title: 'Tu empresa ha cambiado. Sus procesos *no siempre*.',
      text: 'Cada vez más pedidos, más canales y más clientes. Y la misma forma de organizarse que funcionaba hace diez años. Si te reconoces en tres o más de estas situaciones, hay margen de mejora.',
      items: [
        ['Pedidos que llegan por WhatsApp', 'Mezclados con audios, fotos y mensajes personales, y copiados a mano después.'],
        ['Presupuestos que se preparan a mano', 'Precios copiados de una tarifa, revisados y enviados uno a uno.'],
        ['Información repartida en Excel', 'Varias hojas, varias versiones y ninguna del todo al día.'],
        ['Correos que quedan sin responder', 'Una bandeja compartida en la que nadie sabe quién contesta qué.'],
        ['Clientes que necesitan seguimiento', 'Ofertas enviadas que se enfrían porque nadie vuelve a llamar.'],
        ['Procesos que dependen de que alguien se acuerde', 'Y que fallan cuando esa persona está de vacaciones.'],
      ],
      captions: ['La oficina sostiene el día a día.', 'Datos que se copian de un sitio a otro.'],
    },
    connect: {
      eyebrow: 'La transformación',
      title: 'Conectamos lo que hoy *trabaja por separado*.',
      text: 'No se trata de añadir otra herramienta. Se trata de que las que ya tenéis se pasen la información entre sí, para que nadie tenga que hacer de puente.',
      center: 'Registro común', nodes: ['Correo', 'WhatsApp', 'Excel', 'CRM', 'Presupuestos', 'Pedidos', 'Comerciales'],
      steps: [
        ['Capturar', 'Lo que entra por cualquier canal queda registrado una sola vez, con su cliente y su estado.'],
        ['Conectar', 'Cada herramienta recibe los datos que necesita: el presupuesto, el pedido, la ficha del cliente.'],
        ['Actuar', 'Avisos y tareas cuando toca, para la persona que corresponde. Las decisiones siguen siendo vuestras.'],
      ],
    },
    solutions: { eyebrow: 'Soluciones', title: 'Cinco especialidades. Un mismo objetivo: *que todo funcione*.', problemLabel: 'Resuelve', examplesLabel: 'Ejemplos' },
    projects: { eyebrow: 'Proyectos reales', title: 'Tecnología que ya está trabajando en *empresas reales*.', text: 'Sin métricas infladas ni testimonios de catálogo: lo que está en uso, lo que está en desarrollo y lo que está previsto.', all: 'Ver todos los proyectos' },
    changing: { eyebrow: 'Lo que está cambiando', title: 'La tecnología está cambiando *las reglas*.', text: 'Ideas, descubrimientos y aplicaciones reales que están transformando las empresas. Documentales breves, con fuentes.', all: 'Ver todos los episodios' },
    about: {
      eyebrow: 'Sobre Engrana', title: 'Tecnología con los *pies en el suelo*.',
      text: 'Engrana nace en Muro, en el Pla de Mallorca, del trabajo comercial entre empresas y de conocer desde dentro un negocio familiar de distribución. No vendemos tecnología por venderla: buscamos que cada empresa trabaje mejor.',
      principles: [['Cercanía', 'Vamos a tu empresa y hablamos claro.'], ['Capacidad técnica', 'Desarrollamos nuestras propias herramientas.'], ['Conocimiento comercial', 'Venimos de vender, no solo de programar.'], ['A medida', 'Con vuestras fases y vuestro vocabulario.'], ['Trato directo', 'Hablas con quien lo construye.'], ['Acompañamiento', 'Nos quedamos cerca cuando ya funciona.']],
      cta: 'Conocer Engrana',
    },
    process: {
      eyebrow: 'Cómo trabajamos', title: 'Primero entendemos. *Después construimos.*',
      steps: [
        ['Nos conocemos', 'Nos cuentas a qué se dedica tu empresa y qué te gustaría mejorar, en persona, por videollamada o por correo.'],
        ['Analizamos los procesos', 'Vemos por dónde entra el trabajo, quién lo toca, qué se copia a mano y dónde se pierde información.'],
        ['Diseñamos y demostramos', 'Te enseñamos la solución funcionando con datos de ejemplo antes de conectarla, con alcance y precio cerrados.'],
        ['Implementamos y acompañamos', 'La ponemos en marcha por fases, formamos al equipo y ajustamos con el uso real.'],
      ],
    },
    diag: {
      eyebrow: 'Diagnóstico gratuito', title: '¿Y si tu empresa pudiera *funcionar mejor*?',
      text: 'Cuéntanos cómo trabajáis y descubramos qué procesos podrían mejorarse. En unos minutos tendrás una primera estimación orientativa, sin dar tus datos.',
      cta: 'Analizar mi empresa', points: ['Unos 4 minutos', 'Resultado al momento', 'Sin registro previo'],
    },
    closing: { title: 'Cada empresa tiene una forma *mejor de funcionar*.', cta: 'Hablemos', alt: 'o empieza por el diagnóstico gratuito' },
  },
  en: {
    seoTitle: 'Engrana · Automation, sales systems and AI for companies in Mallorca',
    meta: 'We design automation, sales systems and artificial intelligence so companies can work with more order, control and time. Based in Muro, Mallorca.',
    hero: {
      h1: 'Your company does not need to work harder. It needs everything to *work better*.',
      text: 'We design automation, sales systems and artificial intelligence so companies can work with more order, control and time.',
      cta1: 'Find out what we can improve', cta2: 'See real projects',
    },
    problem: {
      eyebrow: 'Where it starts',
      title: 'Your company has changed. Its processes *not always*.',
      text: 'More orders, more channels, more customers. And the same way of organising things that worked ten years ago. If three or more of these sound familiar, there is room to improve.',
      items: [
        ['Orders arriving via WhatsApp', 'Mixed with voice notes, photos and personal messages, then retyped by hand.'],
        ['Quotes prepared by hand', 'Prices copied from a price list, checked and sent one by one.'],
        ['Information spread across spreadsheets', 'Several sheets, several versions, none fully up to date.'],
        ['Emails left unanswered', 'A shared inbox where nobody knows who answers what.'],
        ['Customers who need follow-up', 'Quotes that go cold because nobody calls back.'],
        ['Processes that depend on someone remembering', 'And fail when that person is on holiday.'],
      ],
      captions: ['The office keeps the day running.', 'Data copied from one place to another.'],
    },
    connect: {
      eyebrow: 'The transformation',
      title: 'We connect what *works in isolation* today.',
      text: 'It is not about adding another tool. It is about making the ones you already have pass information to each other, so nobody has to act as the bridge.',
      center: 'Shared register', nodes: ['Email', 'WhatsApp', 'Excel', 'CRM', 'Quotes', 'Orders', 'Sales team'],
      steps: [
        ['Capture', 'Whatever arrives through any channel is recorded once, with its customer and status.'],
        ['Connect', 'Each tool receives the data it needs: the quote, the order, the customer record.'],
        ['Act', 'Alerts and tasks when they are due, for the right person. Decisions stay with you.'],
      ],
    },
    solutions: { eyebrow: 'Solutions', title: 'Five specialities. One goal: *making things work*.', problemLabel: 'Solves', examplesLabel: 'Examples' },
    projects: { eyebrow: 'Real projects', title: 'Technology already at work in *real companies*.', text: 'No inflated metrics or stock testimonials: what is in use, what is in development and what is planned.', all: 'See all projects' },
    changing: { eyebrow: 'What is changing', title: 'Technology is changing *the rules*.', text: 'Ideas, discoveries and real applications that are transforming companies. Short documentaries, with sources.', all: 'See all episodes' },
    about: {
      eyebrow: 'About Engrana', title: 'Technology with its *feet on the ground*.',
      text: 'Engrana was born in Muro, in the Pla de Mallorca, out of B2B sales work and first-hand knowledge of a family distribution business. We do not sell technology for its own sake: we help each company work better.',
      principles: [['Close by', 'We visit your company and speak plainly.'], ['Technical capability', 'We build our own tools.'], ['Sales know-how', 'We come from selling, not just coding.'], ['Tailor-made', 'With your stages and your vocabulary.'], ['Direct contact', 'You talk to the person who builds it.'], ['Ongoing support', 'We stay close once it is running.']],
      cta: 'About Engrana',
    },
    process: {
      eyebrow: 'How we work', title: 'First we understand. *Then we build.*',
      steps: [
        ['We get to know you', 'You tell us what your company does and what you would like to improve, in person, by video call or by email.'],
        ['We analyse the processes', 'We see where work comes in, who handles it, what is retyped and where information gets lost.'],
        ['We design and demonstrate', 'We show you the solution running with sample data before connecting it, with fixed scope and price.'],
        ['We implement and support', 'We roll it out in phases, train the team and fine-tune it with real use.'],
      ],
    },
    diag: {
      eyebrow: 'Free assessment', title: 'What if your company could *work better*?',
      text: 'Tell us how you work and let’s find out which processes could be improved. In a few minutes you will have a first, indicative estimate, without sharing your details.',
      cta: 'Assess my company', points: ['About 4 minutes', 'Instant result', 'No sign-up'],
    },
    closing: { title: 'Every company has a *better way to work*.', cta: 'Let’s talk', alt: 'or start with the free assessment' },
  },
  de: {
    seoTitle: 'Engrana · Automatisierung, CRM und KI für Firmen auf Mallorca',
    meta: 'Wir entwickeln Automatisierungen, Vertriebssysteme und künstliche Intelligenz, damit Unternehmen mit mehr Ordnung, Kontrolle und Zeit arbeiten. Aus Muro, Mallorca.',
    hero: {
      h1: 'Ihr Unternehmen muss nicht mehr arbeiten. Es muss *besser funktionieren*.',
      text: 'Wir entwickeln Automatisierungen, Vertriebssysteme und künstliche Intelligenz, damit Unternehmen mit mehr Ordnung, Kontrolle und Zeit arbeiten.',
      cta1: 'Verbesserungspotenzial entdecken', cta2: 'Echte Projekte ansehen',
    },
    problem: {
      eyebrow: 'Die Ausgangslage',
      title: 'Ihr Unternehmen hat sich verändert. Seine Prozesse *nicht immer*.',
      text: 'Mehr Bestellungen, mehr Kanäle, mehr Kunden. Und dieselbe Organisation wie vor zehn Jahren. Wenn Sie sich in drei oder mehr dieser Situationen wiedererkennen, gibt es Potenzial.',
      items: [
        ['Bestellungen per WhatsApp', 'Vermischt mit Sprachnachrichten, Fotos und Privatem, später von Hand abgetippt.'],
        ['Angebote in Handarbeit', 'Preise aus der Preisliste kopiert, geprüft und einzeln verschickt.'],
        ['Informationen verteilt auf Excel-Tabellen', 'Mehrere Tabellen, mehrere Versionen, keine ganz aktuell.'],
        ['Unbeantwortete E-Mails', 'Ein Sammelpostfach, in dem niemand weiß, wer was beantwortet.'],
        ['Kunden, die Nachbetreuung brauchen', 'Angebote kühlen ab, weil niemand nachfasst.'],
        ['Prozesse, die vom Gedächtnis abhängen', 'Und scheitern, sobald diese Person im Urlaub ist.'],
      ],
      captions: ['Das Büro hält den Alltag am Laufen.', 'Daten, die von Ort zu Ort kopiert werden.'],
    },
    connect: {
      eyebrow: 'Die Veränderung',
      title: 'Wir verbinden, was heute *getrennt arbeitet*.',
      text: 'Es geht nicht darum, ein weiteres Werkzeug einzuführen. Es geht darum, dass Ihre bestehenden Werkzeuge Informationen austauschen, damit niemand die Brücke spielen muss.',
      center: 'Gemeinsames Register', nodes: ['E-Mail', 'WhatsApp', 'Excel', 'CRM', 'Angebote', 'Aufträge', 'Vertrieb'],
      steps: [
        ['Erfassen', 'Was über einen beliebigen Kanal eingeht, wird einmal erfasst, mit Kunde und Status.'],
        ['Verbinden', 'Jedes Werkzeug erhält die Daten, die es braucht: Angebot, Auftrag, Kundendatensatz.'],
        ['Handeln', 'Hinweise und Aufgaben zur richtigen Zeit für die richtige Person. Die Entscheidungen bleiben bei Ihnen.'],
      ],
    },
    solutions: { eyebrow: 'Lösungen', title: 'Fünf Schwerpunkte. Ein Ziel: *dass alles funktioniert*.', problemLabel: 'Löst', examplesLabel: 'Beispiele' },
    projects: { eyebrow: 'Echte Projekte', title: 'Technologie, die bereits in *echten Unternehmen* arbeitet.', text: 'Keine geschönten Kennzahlen, keine Katalog-Testimonials: was im Einsatz ist, was entwickelt wird und was geplant ist.', all: 'Alle Projekte ansehen' },
    changing: { eyebrow: 'Was sich verändert', title: 'Technologie verändert *die Spielregeln*.', text: 'Ideen, Entdeckungen und echte Anwendungen, die Unternehmen verändern. Kurze Dokumentationen, mit Quellen.', all: 'Alle Folgen ansehen' },
    about: {
      eyebrow: 'Über Engrana', title: 'Technologie mit *Bodenhaftung*.',
      text: 'Engrana ist in Muro im Pla de Mallorca entstanden, aus der Vertriebsarbeit zwischen Unternehmen und der Kenntnis eines familiengeführten Großhandels von innen. Wir verkaufen Technologie nicht um ihrer selbst willen: Wir sorgen dafür, dass Unternehmen besser arbeiten.',
      principles: [['Nähe', 'Wir kommen zu Ihnen und sprechen Klartext.'], ['Technisches Können', 'Wir entwickeln unsere eigenen Werkzeuge.'], ['Vertriebserfahrung', 'Wir kommen aus dem Verkauf, nicht nur aus der IT.'], ['Maßgeschneidert', 'Mit Ihren Phasen und Ihren Begriffen.'], ['Direkter Draht', 'Sie sprechen mit dem, der es baut.'], ['Begleitung', 'Wir bleiben in der Nähe, wenn es läuft.']],
      cta: 'Engrana kennenlernen',
    },
    process: {
      eyebrow: 'Wie wir arbeiten', title: 'Erst verstehen. *Dann bauen.*',
      steps: [
        ['Wir lernen uns kennen', 'Sie erzählen uns, was Ihr Unternehmen macht und was Sie verbessern möchten, persönlich, per Videocall oder per E-Mail.'],
        ['Wir analysieren die Prozesse', 'Wir sehen uns an, wo Arbeit hereinkommt, wer sie bearbeitet, was abgetippt wird und wo Informationen verloren gehen.'],
        ['Wir entwerfen und zeigen', 'Sie sehen die Lösung mit Beispieldaten laufen, bevor sie angebunden wird, mit festem Umfang und Festpreis.'],
        ['Wir setzen um und begleiten', 'Wir führen sie in Phasen ein, schulen das Team und justieren anhand der echten Nutzung nach.'],
      ],
    },
    diag: {
      eyebrow: 'Kostenlose Analyse', title: 'Was, wenn Ihr Unternehmen *besser funktionieren* könnte?',
      text: 'Beschreiben Sie, wie Sie arbeiten, und finden wir heraus, welche Prozesse sich verbessern lassen. In wenigen Minuten erhalten Sie eine erste, unverbindliche Schätzung, ohne Ihre Daten anzugeben.',
      cta: 'Mein Unternehmen analysieren', points: ['Etwa 4 Minuten', 'Sofortiges Ergebnis', 'Ohne Registrierung'],
    },
    closing: { title: 'Jedes Unternehmen kann *besser funktionieren*.', cta: 'Sprechen wir', alt: 'oder starten Sie mit der kostenlosen Analyse' },
  },
};

export const PAGES = {
  solutions: {
    es: { seoTitle: 'Soluciones: automatización, CRM, IA, aplicaciones y marketing', meta: 'Automatización empresarial, sistemas comerciales y CRM, inteligencia artificial aplicada, desarrollo de aplicaciones y webs, y marketing digital. Engrana, Mallorca.', h1: 'Soluciones para que la empresa *funcione mejor*.', intro: 'No vendemos paquetes cerrados. Combinamos cinco especialidades según cómo trabaja cada empresa, empezando por lo que más se nota.' },
    en: { seoTitle: 'Solutions: automation, CRM, AI, apps and marketing', meta: 'Business automation, sales systems and CRM, applied AI, app and web development, and digital marketing. Engrana, Mallorca.', h1: 'Solutions so your company *works better*.', intro: 'We do not sell fixed packages. We combine five specialities according to how each company works, starting with what makes the biggest difference.' },
    de: { seoTitle: 'Lösungen: Automatisierung, CRM, KI, Apps und Marketing', meta: 'Prozessautomatisierung, Vertriebssysteme und CRM, angewandte KI, App- und Webentwicklung sowie digitales Marketing. Engrana, Mallorca.', h1: 'Lösungen, damit Ihr Unternehmen *besser funktioniert*.', intro: 'Wir verkaufen keine starren Pakete. Wir kombinieren fünf Schwerpunkte je nach Arbeitsweise des Unternehmens und beginnen mit dem, was am meisten bewirkt.' },
  },
  projects: {
    es: { seoTitle: 'Proyectos reales de automatización, CRM y aplicaciones', meta: 'Casos reales de Engrana: sistema comercial de INOX-BRICO, digitalización de pedidos de Gaspar Picó SL y aplicación de Taxi 25 Muro. Qué está en uso y qué está previsto.', h1: 'Proyectos reales, *contados con honestidad*.', intro: 'Cada caso explica de dónde partía la empresa, qué hemos construido y en qué estado está cada funcionalidad. Sin porcentajes que no podamos demostrar.' },
    en: { seoTitle: 'Real automation, CRM and app projects', meta: 'Real Engrana cases: the INOX-BRICO sales system, order digitisation at Gaspar Picó SL and the Taxi 25 Muro app. What is in use and what is planned.', h1: 'Real projects, *told honestly*.', intro: 'Each case explains where the company started, what we built and the status of every feature. No percentages we cannot prove.' },
    de: { seoTitle: 'Echte Projekte: Automatisierung, CRM und Apps', meta: 'Echte Engrana-Projekte: das Vertriebssystem von INOX-BRICO, die Digitalisierung von Bestellungen bei Gaspar Picó SL und die App von Taxi 25 Muro. Was im Einsatz und was geplant ist.', h1: 'Echte Projekte, *ehrlich erzählt*.', intro: 'Jedes Projekt zeigt, wo das Unternehmen stand, was wir gebaut haben und welchen Status jede Funktion hat. Ohne Prozentzahlen, die wir nicht belegen können.' },
  },
  changing: {
    es: { seoTitle: 'Lo que está cambiando: documentales sobre IA y empresa', meta: 'Serie audiovisual de Engrana sobre inteligencia artificial, automatización y transformación empresarial. Episodios breves, con fuentes y transcripción.', h1: 'Lo que está *cambiando*.', intro: 'Ideas, descubrimientos y aplicaciones reales que están transformando las empresas. Una serie de documentales breves, con fuentes verificadas y transcripción completa.' },
    en: { seoTitle: 'What is changing: documentaries on AI and business', meta: 'Engrana’s video series on artificial intelligence, automation and business transformation. Short episodes with sources and transcripts.', h1: 'What is *changing*.', intro: 'Ideas, discoveries and real applications that are transforming companies. A series of short documentaries with verified sources and full transcripts.' },
    de: { seoTitle: 'Was sich verändert: Dokumentationen zu KI und Unternehmen', meta: 'Die Videoreihe von Engrana über künstliche Intelligenz, Automatisierung und den Wandel von Unternehmen. Kurze Folgen mit Quellen und Transkript.', h1: 'Was sich *verändert*.', intro: 'Ideen, Entdeckungen und echte Anwendungen, die Unternehmen verändern. Eine Reihe kurzer Dokumentationen mit geprüften Quellen und vollständigem Transkript.' },
  },
  blog: {
    es: { seoTitle: 'Blog: tecnología práctica para empresas', meta: 'Artículos breves y prácticos sobre webs, automatización, sistemas comerciales e inteligencia artificial para empresas.', h1: 'Blog', intro: 'Ideas prácticas, sin tecnicismos, para empresas que quieren trabajar mejor.' },
    en: { seoTitle: 'Blog: practical technology for business', meta: 'Short, practical articles on websites, automation, sales systems and AI for companies.', h1: 'Blog', intro: 'Practical ideas, without jargon, for companies that want to work better.' },
    de: { seoTitle: 'Blog: praktische Technologie für Unternehmen', meta: 'Kurze, praxisnahe Artikel über Websites, Automatisierung, Vertriebssysteme und KI für Unternehmen.', h1: 'Blog', intro: 'Praktische Ideen ohne Fachjargon für Unternehmen, die besser arbeiten wollen.' },
  },
  about: {
    es: {
      seoTitle: 'Sobre Engrana: tecnología aplicada desde Muro, Mallorca', meta: 'Engrana es una empresa de ingeniería digital de Muro, Mallorca, fundada por Jaume Moranta. Automatización, sistemas comerciales e IA para empresas reales.',
      h1: 'Tecnología con los *pies en el suelo*.',
      intro: 'Engrana es una empresa de ingeniería digital de Muro, en el Pla de Mallorca. Ayudamos a empresas tradicionales a trabajar con más orden, control y tiempo.',
      story: {
        title: 'Un engranaje no hace ruido: hace que todo gire.',
        paras: [
          'Vemos cada día distribuidoras, talleres, comercios y empresas familiares que hacen un trabajo excelente pero pierden horas con papeles, llamadas y hojas de cálculo que nadie actualiza. La tecnología para arreglarlo existe y no es solo para las grandes empresas.',
          'Engrana no nace en una agencia: nace del trabajo comercial entre empresas en una distribuidora de suministro industrial y de conocer desde dentro un negocio familiar de distribución en Mallorca. Llamadas de prospección, solicitudes de precio, ofertas que dependen de un proveedor, seguimientos que se olvidan. De ese día a día salieron los primeros sistemas que hoy enseñamos como casos reales.',
          'Por eso no instalamos herramientas sin más. Entendemos cómo trabajáis, elegimos lo que de verdad os sirve, lo desarrollamos a medida, os enseñamos a usarlo y nos quedamos cerca por si algo falla.',
        ],
        philosophy: 'No se trata de incorporar tecnología por incorporarla. Se trata de conseguir que las empresas trabajen mejor.',
      },
      founder: { title: 'Quién está detrás', name: 'Jaume Moranta', role: 'Fundador de Engrana', text: 'Jaume fundó Engrana para llevar a las empresas de Mallorca herramientas hechas a su medida, explicadas en su idioma y a su ritmo. Cuando trabajas con Engrana, hablas directamente con quien diseña y construye la solución.' },
      local: {
        title: 'Som d’aquí. *Parlam clar.*', text: 'Somos de aquí y hablamos claro. Trabajamos desde Muro y vamos a ver a cada empresa a su sitio, en cualquier punto de Mallorca. También trabajamos a distancia.',
        items: [['Venim a veure’t', 'Vamos a tu empresa y lo hablamos en persona.'], ['Sense paraules rares', 'Te lo explicamos en mallorquín, castellano, inglés o alemán, sin tecnicismos.'], ['Sense sorpreses', 'Te decimos qué haremos y cuánto cuesta antes de empezar.'], ['Sempre a prop', 'Si algo falla, nos escribes y lo arreglamos.']],
        caption: 'Muro, en el Pla de Mallorca. Fotografía real.',
      },
      ideas: { title: 'Una idea a la semana', text: 'Frases breves sobre cómo entendemos el trabajo y la tecnología.' },
    },
    en: {
      seoTitle: 'About Engrana: applied technology from Muro, Mallorca', meta: 'Engrana is a digital engineering company from Muro, Mallorca, founded by Jaume Moranta. Automation, sales systems and AI for real companies.',
      h1: 'Technology with its *feet on the ground*.',
      intro: 'Engrana is a digital engineering company based in Muro, in the Pla de Mallorca. We help traditional companies work with more order, control and time.',
      story: {
        title: 'A gear makes no noise: it keeps everything turning.',
        paras: [
          'Every day we see distributors, workshops, shops and family businesses doing excellent work but losing hours to paperwork, phone calls and spreadsheets nobody updates. The technology to fix this exists, and it is not only for large companies.',
          'Engrana was not born in an agency. It grew out of B2B sales work at an industrial supply distributor and first-hand knowledge of a family distribution business in Mallorca: prospecting calls, price requests, quotes that depend on a supplier, follow-ups that get forgotten. The first systems we now show as real cases came out of that daily work.',
          'That is why we do not just install tools. We understand how you work, choose what really helps, build it to measure, teach you to use it and stay close in case anything goes wrong.',
        ],
        philosophy: 'It is not about adopting technology for its own sake. It is about helping companies work better.',
      },
      founder: { title: 'Who is behind it', name: 'Jaume Moranta', role: 'Founder of Engrana', text: 'Jaume founded Engrana to bring Mallorca’s companies tools built for them, explained in their language and at their pace. When you work with Engrana, you talk directly to the person who designs and builds the solution.' },
      local: {
        title: 'Som d’aquí. *Parlam clar.*', text: '“We are from here and we speak plainly.” We work from Muro and visit each company on site anywhere in Mallorca. We also work remotely.',
        items: [['Venim a veure’t', 'We come to your company and talk in person.'], ['Sense paraules rares', 'No jargon: we explain it in Mallorcan, Spanish, English or German.'], ['Sense sorpreses', 'You know what we will do and what it costs before we start.'], ['Sempre a prop', 'If something fails, write to us and we fix it.']],
        caption: 'Muro, in the Pla de Mallorca. Real photograph.',
      },
      ideas: { title: 'One idea a week', text: 'Short thoughts on how we see work and technology.' },
    },
    de: {
      seoTitle: 'Über Engrana: angewandte Technologie aus Muro, Mallorca', meta: 'Engrana ist ein Unternehmen für digitales Engineering aus Muro, Mallorca, gegründet von Jaume Moranta. Automatisierung, Vertriebssysteme und KI für echte Unternehmen.',
      h1: 'Technologie mit *Bodenhaftung*.',
      intro: 'Engrana ist ein Unternehmen für digitales Engineering aus Muro im Pla de Mallorca. Wir helfen traditionellen Unternehmen, mit mehr Ordnung, Kontrolle und Zeit zu arbeiten.',
      story: {
        title: 'Ein Zahnrad macht keinen Lärm: Es hält alles in Bewegung.',
        paras: [
          'Täglich sehen wir Großhändler, Werkstätten, Geschäfte und Familienbetriebe, die hervorragende Arbeit leisten, aber Stunden mit Papierkram, Telefonaten und Tabellen verlieren, die niemand pflegt. Die Technologie, um das zu ändern, gibt es, und sie ist nicht nur etwas für große Unternehmen.',
          'Engrana ist nicht in einer Agentur entstanden, sondern aus der Vertriebsarbeit bei einem technischen Großhändler und der Kenntnis eines familiengeführten Großhandels auf Mallorca von innen: Akquiseanrufe, Preisanfragen, Angebote, die von Lieferanten abhängen, vergessenes Nachfassen. Aus diesem Alltag sind die ersten Systeme entstanden, die wir heute als echte Projekte zeigen.',
          'Darum installieren wir nicht einfach Werkzeuge. Wir verstehen, wie Sie arbeiten, wählen, was wirklich hilft, entwickeln es maßgeschneidert, zeigen Ihnen die Nutzung und bleiben in der Nähe, falls etwas nicht funktioniert.',
        ],
        philosophy: 'Es geht nicht darum, Technologie um ihrer selbst willen einzuführen. Es geht darum, dass Unternehmen besser arbeiten.',
      },
      founder: { title: 'Wer dahintersteht', name: 'Jaume Moranta', role: 'Gründer von Engrana', text: 'Jaume hat Engrana gegründet, um Unternehmen auf Mallorca Werkzeuge zu bieten, die für sie gebaut sind, in ihrer Sprache erklärt und in ihrem Tempo eingeführt. Bei Engrana sprechen Sie direkt mit dem, der die Lösung entwirft und baut.' },
      local: {
        title: 'Som d’aquí. *Parlam clar.*', text: '„Wir sind von hier und sprechen Klartext.“ Wir arbeiten von Muro aus und besuchen jedes Unternehmen vor Ort, überall auf Mallorca. Wir arbeiten auch remote.',
        items: [['Venim a veure’t', 'Wir kommen zu Ihnen und sprechen persönlich.'], ['Sense paraules rares', 'Kein Fachjargon: auf Mallorquinisch, Spanisch, Englisch oder Deutsch.'], ['Sense sorpreses', 'Sie wissen vor Beginn, was wir tun und was es kostet.'], ['Sempre a prop', 'Wenn etwas nicht läuft, schreiben Sie uns, und wir beheben es.']],
        caption: 'Muro im Pla de Mallorca. Echtes Foto.',
      },
      ideas: { title: 'Eine Idee pro Woche', text: 'Kurze Gedanken dazu, wie wir Arbeit und Technologie verstehen.' },
    },
  },
  contact: {
    es: { seoTitle: 'Contacto: hablemos de tu empresa', meta: 'Escríbenos y cuéntanos cómo trabajáis. Respondemos en menos de 48 horas. Engrana, Muro, Mallorca.', h1: 'Hablemos de *tu empresa*.', intro: 'Cuéntanos a qué os dedicáis y qué os gustaría mejorar. Te respondemos en menos de 48 horas, sin compromiso.', altTitle: '¿Prefieres empezar por los números?', altText: 'El diagnóstico gratuito te da una primera estimación en unos minutos.', emailLabel: 'Correo', whereLabel: 'Dónde', responseLabel: 'Respuesta' },
    en: { seoTitle: 'Contact: let’s talk about your company', meta: 'Write to us and tell us how you work. We reply within 48 hours. Engrana, Muro, Mallorca.', h1: 'Let’s talk about *your company*.', intro: 'Tell us what you do and what you would like to improve. We will reply within 48 hours, with no obligation.', altTitle: 'Prefer to start with numbers?', altText: 'The free assessment gives you a first estimate in a few minutes.', emailLabel: 'Email', whereLabel: 'Where', responseLabel: 'Response' },
    de: { seoTitle: 'Kontakt: Sprechen wir über Ihr Unternehmen', meta: 'Schreiben Sie uns, wie Sie arbeiten. Wir antworten innerhalb von 48 Stunden. Engrana, Muro, Mallorca.', h1: 'Sprechen wir über *Ihr Unternehmen*.', intro: 'Erzählen Sie uns, was Sie machen und was Sie verbessern möchten. Wir antworten innerhalb von 48 Stunden, unverbindlich.', altTitle: 'Lieber zuerst mit Zahlen beginnen?', altText: 'Die kostenlose Analyse liefert in wenigen Minuten eine erste Einschätzung.', emailLabel: 'E-Mail', whereLabel: 'Wo', responseLabel: 'Antwort' },
  },
  thanks: {
    es: { seoTitle: 'Mensaje recibido', meta: 'Hemos recibido tu mensaje. Te responderemos en menos de 48 horas desde Engrana, en Muro (Mallorca).', h1: 'Gracias. *Mensaje recibido.*', intro: 'Te responderemos en menos de 48 horas. Mientras tanto, puedes ver cómo trabajamos en empresas reales.' },
    en: { seoTitle: 'Message received', meta: 'We have received your message. Engrana will reply within 48 hours from Muro, Mallorca.', h1: 'Thank you. *Message received.*', intro: 'We will reply within 48 hours. In the meantime, see how we work with real companies.' },
    de: { seoTitle: 'Nachricht erhalten', meta: 'Wir haben Ihre Nachricht erhalten. Engrana antwortet innerhalb von 48 Stunden aus Muro, Mallorca.', h1: 'Danke. *Nachricht erhalten.*', intro: 'Wir antworten innerhalb von 48 Stunden. Sehen Sie sich in der Zwischenzeit an, wie wir mit echten Unternehmen arbeiten.' },
  },
};

// Ideas de la semana (antigua sección Filosofía). Añade la más nueva arriba.
export const IDEAS = [
  { num: '02', date: '2026-11-09', image: 'idea-02', en: 'Repetitive for the machines.', es: 'Lo repetitivo, para las máquinas.', de: 'Das Repetitive den Maschinen.', meaning: { es: 'Tu talento no está en copiar datos, sino en lo que solo tú sabes hacer.', en: 'Your talent is not in copying data, but in what only you can do.', de: 'Ihr Talent liegt nicht im Abtippen, sondern in dem, was nur Sie können.' } },
  { num: '01', date: '2026-11-04', image: 'idea-01', en: 'Your time is worth more than copy-paste.', es: 'Tu tiempo vale más que copiar y pegar.', de: 'Ihre Zeit ist mehr wert als Kopieren und Einfügen.', meaning: { es: 'No se trata de ir más rápido, sino de dejar de hacer lo que ya no necesitas hacer.', en: 'It is not about going faster, but about no longer doing what you no longer need to do.', de: 'Es geht nicht darum, schneller zu sein, sondern darum, nicht mehr zu tun, was nicht mehr nötig ist.' } },
];
```

### `web/content/legal.mjs` (completo)
```javascript
// =====================================================================
// Privacidad y cookies. Los datos marcados como PENDIENTE debe completarlos
// Engrana antes de publicar (titular, NIF, domicilio). No se inventan.
// =====================================================================

export const LEGAL = {
  es: {
    seoTitle: 'Privacidad y cookies', meta: 'Cómo trata Engrana los datos personales que recibe a través de esta web y qué cookies utiliza.',
    h1: 'Privacidad y cookies', updated: 'Última actualización: 1 de diciembre de 2026',
    pending: 'Dato pendiente de completar por Engrana antes de publicar',
    sections: [
      ['Responsable', ['Titular: <mark>[PENDIENTE: nombre o razón social]</mark> («Engrana»).', 'NIF: <mark>[PENDIENTE]</mark>. Domicilio: <mark>[PENDIENTE]</mark>, Muro (Mallorca, Illes Balears).', 'Contacto: <a href="mailto:info@engrana-mallorca.com">info@engrana-mallorca.com</a>.']],
      ['Qué datos tratamos y para qué', ['Los que nos envías en los formularios de contacto y de diagnóstico: nombre, empresa, correo, teléfono (opcional), sector, mensaje y, si pides el informe, las respuestas y el resultado del diagnóstico.', 'Los usamos únicamente para responder a tu solicitud y, si lo pides, preparar el informe o una propuesta. No los usamos para enviar publicidad ni los cedemos a terceros.', 'El cálculo del diagnóstico se hace en tu navegador: si no pides el informe, tus respuestas no se envían a ningún sitio.']],
      ['Base legal', ['Tu consentimiento al enviar el formulario y la aplicación de medidas precontractuales a petición tuya (art. 6.1.a y 6.1.b del RGPD).']],
      ['Quién nos ayuda a tratarlos', ['Netlify, Inc. aloja la web y recibe los formularios (Netlify Forms). Es un proveedor de Estados Unidos que ofrece cláusulas contractuales tipo de la Comisión Europea.', 'El correo de respuesta se gestiona con nuestro proveedor de correo profesional. <mark>[PENDIENTE: confirmar proveedor y garantías]</mark>']],
      ['Cuánto tiempo los guardamos', ['Mientras dure la relación o la conversación y, después, el tiempo necesario para atender posibles responsabilidades. <mark>[PENDIENTE: plazo concreto]</mark>']],
      ['Tus derechos', ['Puedes pedir acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a info@engrana-mallorca.com. Si crees que no hemos atendido bien tu solicitud, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).']],
      ['Cookies', ['Sin tu permiso solo usamos lo imprescindible para que la web funcione y para recordar tu elección sobre cookies (almacenamiento local del navegador).', 'Si aceptas, cargamos la etiqueta de Google (Google Ads) para medir qué campañas traen visitas y solicitudes. Puedes cambiar tu elección en cualquier momento con el enlace «Configurar cookies» del pie de página.', 'Los vídeos de esta web se sirven desde nuestro propio alojamiento: no cargan YouTube ni otros reproductores externos.']],
    ],
  },
  en: {
    seoTitle: 'Privacy and cookies', meta: 'How Engrana processes the personal data it receives through this website and which cookies it uses.',
    h1: 'Privacy and cookies', updated: 'Last updated: 1 December 2026',
    pending: 'Detail pending completion by Engrana before publication',
    sections: [
      ['Controller', ['Owner: <mark>[PENDING: name or company name]</mark> (“Engrana”).', 'Tax ID: <mark>[PENDING]</mark>. Address: <mark>[PENDING]</mark>, Muro (Mallorca, Balearic Islands, Spain).', 'Contact: <a href="mailto:info@engrana-mallorca.com">info@engrana-mallorca.com</a>.']],
      ['What data we process and why', ['The data you send us through the contact and assessment forms: name, company, email, phone (optional), sector, message and, if you request the report, the assessment answers and result.', 'We use it only to reply to your request and, if you ask, to prepare the report or a proposal. We do not use it for advertising and we do not share it with third parties.', 'The assessment is calculated in your browser: if you do not request the report, your answers are not sent anywhere.']],
      ['Legal basis', ['Your consent when you submit the form and steps taken at your request prior to entering into a contract (Art. 6(1)(a) and 6(1)(b) GDPR).']],
      ['Processors', ['Netlify, Inc. hosts the website and receives the forms (Netlify Forms). It is a US provider that offers the European Commission’s standard contractual clauses.', 'Replies are handled through our business email provider. <mark>[PENDING: confirm provider and safeguards]</mark>']],
      ['How long we keep it', ['For as long as the relationship or conversation lasts and, afterwards, for the time needed to deal with any possible liabilities. <mark>[PENDING: specific period]</mark>']],
      ['Your rights', ['You can request access, rectification, erasure, objection, restriction and portability by writing to info@engrana-mallorca.com. You may also lodge a complaint with the Spanish Data Protection Agency (aepd.es).']],
      ['Cookies', ['Without your permission we only use what is strictly necessary for the site to work and to remember your cookie choice (browser local storage).', 'If you accept, we load the Google tag (Google Ads) to measure which campaigns bring visits and requests. You can change your choice at any time using the “Cookie settings” link in the footer.', 'The videos on this site are served from our own hosting: they do not load YouTube or other external players.']],
    ],
  },
  de: {
    seoTitle: 'Datenschutz und Cookies', meta: 'Wie Engrana personenbezogene Daten verarbeitet, die über diese Website eingehen, und welche Cookies verwendet werden.',
    h1: 'Datenschutz und Cookies', updated: 'Stand: 1. Dezember 2026',
    pending: 'Angabe wird von Engrana vor der Veröffentlichung ergänzt',
    sections: [
      ['Verantwortlicher', ['Inhaber: <mark>[AUSSTEHEND: Name oder Firma]</mark> („Engrana“).', 'Steuernummer: <mark>[AUSSTEHEND]</mark>. Anschrift: <mark>[AUSSTEHEND]</mark>, Muro (Mallorca, Balearen, Spanien).', 'Kontakt: <a href="mailto:info@engrana-mallorca.com">info@engrana-mallorca.com</a>.']],
      ['Welche Daten wir verarbeiten und wozu', ['Die Daten, die Sie über das Kontakt- und das Analyseformular senden: Name, Unternehmen, E-Mail, Telefon (optional), Branche, Nachricht und, wenn Sie den Bericht anfordern, die Antworten und das Ergebnis der Analyse.', 'Wir verwenden sie ausschließlich, um Ihre Anfrage zu beantworten und auf Wunsch den Bericht oder ein Angebot zu erstellen. Keine Werbung, keine Weitergabe an Dritte.', 'Die Analyse wird in Ihrem Browser berechnet: Ohne Berichtsanforderung werden Ihre Antworten nirgendwohin gesendet.']],
      ['Rechtsgrundlage', ['Ihre Einwilligung beim Absenden des Formulars und vorvertragliche Maßnahmen auf Ihre Anfrage (Art. 6 Abs. 1 lit. a und b DSGVO).']],
      ['Auftragsverarbeiter', ['Netlify, Inc. hostet die Website und empfängt die Formulare (Netlify Forms). Der US-Anbieter stellt die Standardvertragsklauseln der Europäischen Kommission bereit.', 'Antworten erfolgen über unseren geschäftlichen E-Mail-Anbieter. <mark>[AUSSTEHEND: Anbieter und Garantien bestätigen]</mark>']],
      ['Speicherdauer', ['Für die Dauer der Geschäftsbeziehung oder des Gesprächs und anschließend so lange, wie es zur Abwehr möglicher Ansprüche nötig ist. <mark>[AUSSTEHEND: konkrete Frist]</mark>']],
      ['Ihre Rechte', ['Sie können Auskunft, Berichtigung, Löschung, Widerspruch, Einschränkung und Datenübertragbarkeit per E-Mail an info@engrana-mallorca.com verlangen. Zudem können Sie sich bei der spanischen Datenschutzbehörde (aepd.es) beschweren.']],
      ['Cookies', ['Ohne Ihre Zustimmung nutzen wir nur, was für den Betrieb der Website nötig ist, und speichern Ihre Cookie-Entscheidung (lokaler Browserspeicher).', 'Wenn Sie zustimmen, laden wir das Google-Tag (Google Ads), um zu messen, welche Kampagnen Besuche und Anfragen bringen. Ihre Wahl können Sie jederzeit über „Cookie-Einstellungen“ in der Fußzeile ändern.', 'Die Videos dieser Website werden von unserem eigenen Hosting ausgeliefert: Es werden weder YouTube noch andere externe Player geladen.']],
    ],
  },
};
```

### `web/content/projects.mjs` (completo)
```javascript
// =====================================================================
// Proyectos reales. Solo datos verificables: sin métricas ni testimonios inventados.
// status por funcionalidad: 'live' (en uso / implementado), 'dev' (en desarrollo), 'planned' (previsto)
// =====================================================================

export const STATUS = {
  es: { live: 'En uso', dev: 'En desarrollo', planned: 'Previsto' },
  en: { live: 'In use', dev: 'In development', planned: 'Planned' },
  de: { live: 'Im Einsatz', dev: 'In Entwicklung', planned: 'Geplant' },
};

export const PROJECTS = [
  {
    key: 'prj-inox', name: 'INOX-BRICO', cover: 'inox-pipeline', gallery: ['inox-pipeline', 'inox-panel'], service: 'svc-crm', overall: 'live',
    url: 'https://www.inox-brico.com',
    es: {
      sector: 'Tornillería y fijaciones de acero inoxidable', location: 'Valencia', format: 'Herramientas web internas', statusText: 'En uso',
      title: 'Un equipo comercial que sabe qué toca.',
      summary: 'Pipeline de solicitudes, ofertas y pedidos y un panel diario para cada comercial, desarrollados a medida para una distribuidora de tornillería inoxidable.',
      meta: 'Caso real: pipeline comercial y panel diario a medida para INOX-BRICO, distribuidora de tornillería inoxidable. Funcionalidades en uso, sin métricas infladas.',
      company: 'Distribuidora con sede en Valencia dedicada a la tornillería y las fijaciones de acero inoxidable para empresas: calidades A2, A4, Duplex y Superduplex bajo normas DIN e ISO.',
      problem: 'La información estaba repartida entre bandejas de correo, la hoja de contactos de la empresa y las notas de cada comercial. Cada solicitud podía implicar consultar proveedores, preparar una oferta y hacer seguimiento hasta el pedido. La hoja de contactos tenía que seguir siendo la base: no se quería migrar a un programa nuevo.',
      solution: 'Dos herramientas internas a su medida, con sus fases, sus plazos y su vocabulario: un pipeline comercial en el que cada solicitud avanza por fases hasta la entrega, y un panel «Hoy» con la jornada de cada comercial.',
      captions: ['Pipeline comercial. Cada solicitud es una tarjeta que avanza por fases; en rojo, las que superan su plazo.', 'Panel «Hoy»: llamadas del día, correos por atender, agenda y siguientes llamadas.'],
      note: 'Capturas reales del sistema en uso. Nombres de clientes y personas, referencias, identificadores e indicadores sustituidos por valores de ejemplo.',
      features: [
        ['Pipeline comercial', 'Solicitudes, ofertas y pedidos por fases (pendiente, entrada, procesando, sondeo, ofertado, confirmado, enviado, entregado), con plazo por fase y avisos de vencimiento.', 'live'],
        ['Proveedores y tareas', 'Solicitudes que dependen de un proveedor, etiquetas de lo que toca hacer y filtro por comercial.', 'live'],
        ['Panel «Hoy»', 'Llamadas del día y de la semana, correos por atender, agenda y siguientes llamadas.', 'live'],
        ['Completar fichas', 'Cola de empresas a las que les falta web, teléfono o correo; se guarda en la hoja de contactos.', 'live'],
        ['Modo llamadas', 'Sirve la siguiente empresa a llamar con su ficha.', 'live'],
        ['Registro de correos', 'Correos y envíos anotados automáticamente en la hoja de contactos.', 'live'],
      ],
      results: 'Las seis funcionalidades descritas están en uso diario. No publicamos porcentajes de mejora porque no podemos acreditarlos con una medición formal.',
    },
    en: {
      sector: 'Stainless-steel fasteners', location: 'Valencia, Spain', format: 'Internal web tools', statusText: 'In use',
      title: 'A sales team that knows what comes next.',
      summary: 'A pipeline for requests, quotes and orders plus a daily dashboard for every sales rep, custom-built for a distributor of stainless-steel fasteners.',
      meta: 'Real case: custom sales pipeline and daily dashboard for INOX-BRICO, a stainless-steel fastener distributor. Features in use, no inflated metrics.',
      company: 'A Valencia-based distributor of stainless-steel screws and fasteners for businesses: A2, A4, Duplex and Super Duplex grades to DIN and ISO standards.',
      problem: 'Information was scattered across inboxes, the company’s contact sheet and each rep’s notes. A request could involve checking suppliers, preparing a quote and following up until the order. The contact sheet had to remain the foundation: the company did not want to migrate to new software.',
      solution: 'Two tailor-made internal tools with their own stages, deadlines and vocabulary: a sales pipeline in which every request moves through stages until delivery, and a “Today” dashboard with each rep’s working day.',
      captions: ['Sales pipeline. Each request is a card moving through stages; overdue items turn red.', '“Today” dashboard: today’s calls, emails to answer, agenda and next calls.'],
      note: 'Real screenshots of the system in use. Customer and personal names, references, IDs and figures replaced with sample values.',
      features: [
        ['Sales pipeline', 'Requests, quotes and orders by stage (pending, intake, processing, sourcing, quoted, confirmed, shipped, delivered), with a deadline per stage and overdue alerts.', 'live'],
        ['Suppliers and tasks', 'Requests waiting on a supplier, next-action tags and a filter by rep.', 'live'],
        ['“Today” dashboard', 'Calls for the day and week, emails to answer, agenda and next calls.', 'live'],
        ['Record completion', 'A queue of companies missing a website, phone or email; saved back to the contact sheet.', 'live'],
        ['Call mode', 'Serves the next company to call together with its record.', 'live'],
        ['Email log', 'Emails and mailings recorded automatically in the contact sheet.', 'live'],
      ],
      results: 'All six features described are in daily use. We do not publish improvement percentages because we cannot back them with a formal measurement.',
    },
    de: {
      sector: 'Edelstahl-Verbindungselemente', location: 'Valencia, Spanien', format: 'Interne Webwerkzeuge', statusText: 'Im Einsatz',
      title: 'Ein Vertriebsteam, das weiß, was ansteht.',
      summary: 'Eine Pipeline für Anfragen, Angebote und Aufträge und ein Tages-Dashboard für jeden Vertriebsmitarbeiter, maßgeschneidert für einen Großhändler für Edelstahlschrauben.',
      meta: 'Praxisbeispiel: maßgeschneiderte Vertriebspipeline und Tages-Dashboard für INOX-BRICO, Großhändler für Edelstahl-Verbindungselemente. Funktionen im Einsatz, keine geschönten Kennzahlen.',
      company: 'Ein Großhändler mit Sitz in Valencia für Schrauben und Verbindungselemente aus Edelstahl für Unternehmen: Güten A2, A4, Duplex und Superduplex nach DIN- und ISO-Normen.',
      problem: 'Die Informationen waren über Postfächer, die Kontakttabelle des Unternehmens und die Notizen der einzelnen Mitarbeiter verteilt. Eine Anfrage konnte bedeuten, Lieferanten anzufragen, ein Angebot zu erstellen und bis zum Auftrag nachzufassen. Die Kontakttabelle sollte die Grundlage bleiben: Ein Umstieg auf neue Software war nicht gewünscht.',
      solution: 'Zwei maßgeschneiderte interne Werkzeuge mit eigenen Phasen, Fristen und Begriffen: eine Vertriebspipeline, in der jede Anfrage bis zur Lieferung durch die Phasen wandert, und ein „Heute“-Dashboard mit dem Arbeitstag jedes Mitarbeiters.',
      captions: ['Vertriebspipeline. Jede Anfrage ist eine Karte, die durch die Phasen wandert; Überfälliges wird rot markiert.', '„Heute“-Dashboard: Anrufe des Tages, offene E-Mails, Termine und nächste Anrufe.'],
      note: 'Echte Screenshots des Systems im Einsatz. Kunden- und Personennamen, Referenzen, IDs und Kennzahlen durch Beispielwerte ersetzt.',
      features: [
        ['Vertriebspipeline', 'Anfragen, Angebote und Aufträge nach Phasen (ausstehend, Eingang, in Bearbeitung, Lieferantenanfrage, angeboten, bestätigt, versendet, geliefert), mit Frist je Phase und Überfälligkeitshinweisen.', 'live'],
        ['Lieferanten und Aufgaben', 'Anfragen, die auf Lieferanten warten, Hinweise auf den nächsten Schritt und Filter nach Mitarbeiter.', 'live'],
        ['„Heute“-Dashboard', 'Anrufe des Tages und der Woche, offene E-Mails, Termine und nächste Anrufe.', 'live'],
        ['Datensätze vervollständigen', 'Liste der Firmen ohne Website, Telefon oder E-Mail; Speicherung in der Kontakttabelle.', 'live'],
        ['Anrufmodus', 'Zeigt die nächste anzurufende Firma mit ihrem Datensatz.', 'live'],
        ['E-Mail-Protokoll', 'E-Mails und Versendungen werden automatisch in der Kontakttabelle vermerkt.', 'live'],
      ],
      results: 'Alle sechs beschriebenen Funktionen sind täglich im Einsatz. Prozentuale Verbesserungen veröffentlichen wir nicht, weil wir sie nicht durch eine formale Messung belegen können.',
    },
  },
  {
    key: 'prj-gaspar', name: 'Gaspar Picó SL', cover: 'muro-aerea', gallery: ['muro-aerea'], service: 'svc-automation', overall: 'dev',
    es: {
      sector: 'Distribución agrícola', location: 'Mallorca', format: 'Digitalización de pedidos y comunicaciones', statusText: 'Proyecto en curso',
      title: 'Pedidos ordenados en el campo.',
      summary: 'Distribuidora agrícola familiar de Mallorca. Estamos reuniendo los pedidos en un solo sitio, ordenando las comunicaciones y reduciendo el papel en la administración.',
      meta: 'Proyecto en curso con Gaspar Picó SL, distribuidora agrícola de Mallorca: registro único de pedidos y comunicaciones ordenadas. Qué está en desarrollo y qué está previsto.',
      company: 'Empresa familiar de Mallorca que distribuye fertilizantes y productos para el campo, con venta al por mayor y atención a clientes de la isla.',
      problem: 'Los pedidos llegan por teléfono, WhatsApp y correo y se anotan a mano antes de prepararlos. Con la información repartida entre canales y libretas es difícil ver qué pedidos hay pendientes, cuáles se han preparado y qué documentos corresponden a cada uno. En temporada alta todo depende de que nadie olvide nada.',
      solution: 'Un único registro de pedidos con su estado y su cliente, las comunicaciones ordenadas y menos papel, por fases.',
      captions: ['Parcelas de cultivo alrededor de Muro, en el Pla de Mallorca: el tipo de campo al que abastece una distribuidora agrícola de la isla. Fotografía de la zona; no muestra la empresa.'],
      note: 'Proyecto en curso: no mostramos capturas hasta que haya pantallas en uso.',
      features: [
        ['Registro único de pedidos', 'Pedidos de todos los canales en un solo sitio, con cliente, fecha y estado.', 'dev'],
        ['Comunicaciones ordenadas', 'Correo organizado por clientes, proveedores y administración.', 'dev'],
        ['Menos papel en administración', 'Documentos digitales asociados a cada pedido.', 'planned'],
        ['Avisos de pedidos pendientes', 'Recordatorio de pedidos sin preparar o sin entregar.', 'planned'],
      ],
      results: 'Proyecto en curso. Publicaremos resultados cuando las funcionalidades estén en uso y puedan comprobarse.',
    },
    en: {
      sector: 'Agricultural distribution', location: 'Mallorca', format: 'Digitising orders and communications', statusText: 'Ongoing project',
      title: 'Orders in order, out in the fields.',
      summary: 'A family-run agricultural distributor in Mallorca. We are bringing orders into one place, organising communications and reducing paperwork in the office.',
      meta: 'Ongoing project with Gaspar Picó SL, an agricultural distributor in Mallorca: one order register and organised communications. What is in development and what is planned.',
      company: 'A family business in Mallorca distributing fertilisers and farming supplies, selling wholesale and serving customers across the island.',
      problem: 'Orders arrive by phone, WhatsApp and email and are written down by hand before being prepared. With information spread across channels and notebooks, it is hard to see which orders are pending, which are ready and which documents belong to each. In peak season everything depends on nobody forgetting anything.',
      solution: 'A single order register with status and customer, organised communications and less paper, delivered in phases.',
      captions: ['Farmland around Muro, in the Pla de Mallorca: the kind of fields an island agricultural distributor supplies. Photo of the area; it does not show the company.'],
      note: 'Ongoing project: we will not show screenshots until screens are in use.',
      features: [
        ['Single order register', 'Orders from every channel in one place, with customer, date and status.', 'dev'],
        ['Organised communications', 'Email organised by customers, suppliers and administration.', 'dev'],
        ['Less paperwork', 'Digital documents linked to each order.', 'planned'],
        ['Pending-order alerts', 'Reminders for orders not yet prepared or delivered.', 'planned'],
      ],
      results: 'Ongoing project. We will publish results once the features are in use and can be verified.',
    },
    de: {
      sector: 'Landwirtschaftlicher Großhandel', location: 'Mallorca', format: 'Digitalisierung von Bestellungen und Kommunikation', statusText: 'Laufendes Projekt',
      title: 'Ordnung in den Bestellungen, draußen auf dem Feld.',
      summary: 'Ein familiengeführter Agrarhändler auf Mallorca. Wir führen die Bestellungen an einem Ort zusammen, ordnen die Kommunikation und reduzieren Papier in der Verwaltung.',
      meta: 'Laufendes Projekt mit Gaspar Picó SL, Agrarhändler auf Mallorca: ein zentrales Bestellregister und geordnete Kommunikation. Was in Entwicklung und was geplant ist.',
      company: 'Ein Familienunternehmen auf Mallorca, das Dünger und Agrarbedarf im Großhandel vertreibt und Kunden auf der ganzen Insel betreut.',
      problem: 'Bestellungen kommen per Telefon, WhatsApp und E-Mail und werden vor der Kommissionierung von Hand notiert. Wenn Informationen über Kanäle und Notizbücher verteilt sind, ist schwer zu erkennen, welche Bestellungen offen, welche vorbereitet sind und welche Unterlagen dazugehören. In der Hochsaison hängt alles davon ab, dass niemand etwas vergisst.',
      solution: 'Ein zentrales Bestellregister mit Status und Kunde, geordnete Kommunikation und weniger Papier, umgesetzt in Phasen.',
      captions: ['Felder rund um Muro im Pla de Mallorca: die Art von Landwirtschaft, die ein Agrarhändler der Insel beliefert. Foto der Gegend; es zeigt nicht das Unternehmen.'],
      note: 'Laufendes Projekt: Screenshots zeigen wir erst, wenn Masken im Einsatz sind.',
      features: [
        ['Zentrales Bestellregister', 'Bestellungen aus allen Kanälen an einem Ort, mit Kunde, Datum und Status.', 'dev'],
        ['Geordnete Kommunikation', 'E-Mails nach Kunden, Lieferanten und Verwaltung sortiert.', 'dev'],
        ['Weniger Papier', 'Digitale Dokumente, die jeder Bestellung zugeordnet sind.', 'planned'],
        ['Hinweise auf offene Bestellungen', 'Erinnerung an nicht vorbereitete oder nicht gelieferte Bestellungen.', 'planned'],
      ],
      results: 'Laufendes Projekt. Ergebnisse veröffentlichen wir, sobald die Funktionen im Einsatz und überprüfbar sind.',
    },
  },
  {
    key: 'prj-taxi', name: 'Taxi 25 Muro', cover: 'taxi25-admin', gallery: ['taxi25-acceso', 'taxi25-admin'], service: 'svc-web', overall: 'dev',
    es: {
      sector: 'Taxi', location: 'Muro, Mallorca', format: 'Aplicación web móvil', statusText: 'En desarrollo por fases',
      title: 'La gestión del día, en el móvil.',
      summary: 'Una aplicación web a medida para una empresa de taxi de Muro: acceso por usuario, lo facturado en el día y la actividad de cada taxista. El resto, por fases.',
      meta: 'Caso real: aplicación web móvil a medida para Taxi 25 Muro. Acceso por usuario y resumen diario implementados; reservas, caja y facturación previstas.',
      company: 'Empresa de taxi de Muro, en Mallorca, con varios taxistas trabajando en la calle.',
      problem: 'Los viajes, la caja y los gastos de cada día se apuntaban a mano, y la administración tenía que reunir después la información de cada taxista. Hacía falta una herramienta en el móvil, sencilla y rápida de consultar entre servicio y servicio.',
      solution: 'Una aplicación propia, diseñada y desarrollada desde cero con su identidad visual: acceso por usuario para cada taxista y la administración, y un resumen del día con lo facturado y los viajes por taxista.',
      captions: ['Pantalla de acceso con la identidad de Taxi 25 Muro. Captura real.', 'Administración: facturado hoy, viajes del día y resumen por taxista. Nombres e importes de ejemplo.'],
      note: 'Capturas reales. En la administración, nombres e importes son de ejemplo.',
      features: [
        ['Identidad visual propia', 'Pantallas con la marca de Taxi 25 Muro.', 'live'],
        ['Acceso por usuario', 'Cada taxista y la administración con su acceso; el móvil recuerda la sesión.', 'live'],
        ['Resumen de administración', 'Facturado hoy, viajes del día y resumen por taxista.', 'live'],
        ['Reservas y hojas de ruta', 'Registro de cada servicio y reserva.', 'planned'],
        ['Caja y gastos', 'Cierre de caja diario y gastos de cada vehículo.', 'planned'],
        ['Facturación', 'Facturas a clientes y empresas desde el móvil.', 'planned'],
      ],
      results: 'La base (identidad, accesos y resumen de administración) está implementada. Las siguientes fases se añaden cuando el uso real las justifica.',
    },
    en: {
      sector: 'Taxi', location: 'Muro, Mallorca', format: 'Mobile web application', statusText: 'Developed in phases',
      title: 'The day’s business, on the phone.',
      summary: 'A custom web app for a taxi company in Muro: user accounts, the day’s revenue and each driver’s activity. The rest follows in phases.',
      meta: 'Real case: custom mobile web app for Taxi 25 Muro. User accounts and daily summary implemented; bookings, cash and invoicing planned.',
      company: 'A taxi company in Muro, Mallorca, with several drivers working on the road.',
      problem: 'Trips, cash and daily expenses were written by hand, and the office then had to collect every driver’s information. The company needed a mobile tool that was simple and quick to check between jobs.',
      solution: 'A dedicated application, designed and built from scratch with its own visual identity: accounts for each driver and the office, and a daily summary with revenue and trips per driver.',
      captions: ['Login screen with the Taxi 25 Muro identity. Real screenshot.', 'Admin view: today’s revenue, trips and a summary per driver. Sample names and amounts.'],
      note: 'Real screenshots. In the admin view, names and amounts are sample values.',
      features: [
        ['Own visual identity', 'Screens branded for Taxi 25 Muro.', 'live'],
        ['User accounts', 'Each driver and the office have their own login; the phone remembers the session.', 'live'],
        ['Admin summary', 'Today’s revenue, trips and a summary per driver.', 'live'],
        ['Bookings and route sheets', 'A record of every job and booking.', 'planned'],
        ['Cash and expenses', 'Daily cash-up and expenses per vehicle.', 'planned'],
        ['Invoicing', 'Invoices to customers and companies from the phone.', 'planned'],
      ],
      results: 'The foundation (identity, accounts and admin summary) is implemented. Further phases are added when real use justifies them.',
    },
    de: {
      sector: 'Taxi', location: 'Muro, Mallorca', format: 'Mobile Webanwendung', statusText: 'Entwicklung in Phasen',
      title: 'Das Tagesgeschäft auf dem Smartphone.',
      summary: 'Eine individuelle Webanwendung für ein Taxiunternehmen in Muro: Benutzerzugänge, der Tagesumsatz und die Aktivität jedes Fahrers. Der Rest folgt in Phasen.',
      meta: 'Praxisbeispiel: individuelle mobile Webanwendung für Taxi 25 Muro. Benutzerzugänge und Tagesübersicht umgesetzt; Buchungen, Kasse und Rechnungen geplant.',
      company: 'Ein Taxiunternehmen in Muro auf Mallorca mit mehreren Fahrern im Einsatz.',
      problem: 'Fahrten, Kasse und tägliche Ausgaben wurden von Hand notiert, und die Verwaltung musste die Informationen jedes Fahrers anschließend zusammentragen. Gebraucht wurde ein mobiles Werkzeug, das zwischen zwei Fahrten schnell und einfach abrufbar ist.',
      solution: 'Eine eigene Anwendung, von Grund auf entworfen und entwickelt, mit eigenem Erscheinungsbild: Zugänge für jeden Fahrer und die Verwaltung sowie eine Tagesübersicht mit Umsatz und Fahrten je Fahrer.',
      captions: ['Anmeldemaske im Erscheinungsbild von Taxi 25 Muro. Echter Screenshot.', 'Verwaltung: Tagesumsatz, Fahrten und Übersicht je Fahrer. Namen und Beträge sind Beispielwerte.'],
      note: 'Echte Screenshots. In der Verwaltungsansicht sind Namen und Beträge Beispielwerte.',
      features: [
        ['Eigenes Erscheinungsbild', 'Masken im Design von Taxi 25 Muro.', 'live'],
        ['Benutzerzugänge', 'Eigener Zugang für jeden Fahrer und die Verwaltung; das Smartphone merkt sich die Anmeldung.', 'live'],
        ['Verwaltungsübersicht', 'Tagesumsatz, Fahrten und Übersicht je Fahrer.', 'live'],
        ['Buchungen und Fahrtenbuch', 'Erfassung jeder Fahrt und Buchung.', 'planned'],
        ['Kasse und Ausgaben', 'Täglicher Kassenabschluss und Ausgaben je Fahrzeug.', 'planned'],
        ['Rechnungen', 'Rechnungen an Privat- und Firmenkunden vom Smartphone aus.', 'planned'],
      ],
      results: 'Die Basis (Erscheinungsbild, Zugänge und Verwaltungsübersicht) ist umgesetzt. Weitere Phasen kommen hinzu, wenn die tatsächliche Nutzung sie rechtfertigt.',
    },
  },
];
```
