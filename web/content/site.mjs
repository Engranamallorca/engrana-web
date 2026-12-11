
export const SITE = {
  url: 'https://www.engrana-mallorca.com',
  name: 'Engrana',
  email: 'info@engrana-mallorca.com',
  founder: 'Jaume Moranta',
  locality: 'Muro',
  region: 'Mallorca, Illes Balears',
  country: 'ES',
  googleAds: 'AW-18540834573',
  ga4: '',
  whatsapp: '34662358770', // NUEVO
};

export const LANGS = ['es', 'en', 'de'];
export const DEFAULT_LANG = 'es';
export const LOCALE = { es: 'es_ES', en: 'en_GB', de: 'de_DE' };
export const LANG_NAME = { es: 'Español', en: 'English', de: 'Deutsch' };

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
    nav: { solutions: 'Soluciones', products: 'Productos', projects: 'Proyectos', changing: 'Lo que está cambiando', about: 'Sobre Engrana', contact: 'Contacto', blog: 'Blog' },
    cta: 'Diagnóstico gratuito', allSolutions: 'Ver todas las soluciones', langLabel: 'Idioma',
    tagline: 'Tecnología aplicada · Mallorca · España',
    footer: {
      claim: 'Ingeniería digital para empresas que quieren trabajar mejor.',
      solutions: 'Soluciones', company: 'Empresa', contact: 'Contacto',
      where: 'Muro, Mallorca · y a distancia', response: 'Respuesta en menos de 48 horas',
      whatsapp: 'WhatsApp', // NUEVO
      privacy: 'Privacidad y cookies', cookies: 'Configurar cookies', rights: 'Todos los derechos reservados.',
    },
    breadcrumb: 'Ruta de navegación', readMore: 'Leer más', viewProject: 'Ver el proyecto', viewEpisode: 'Ver el episodio',
    learnMore: 'Conocer la solución', status: 'Estado', sector: 'Sector', location: 'Ubicación', format: 'Formato', clients: 'Clientes',
    minutes: 'min', episode: 'Episodio', duration: 'Duración', published: 'Publicado', sources: 'Fuentes', transcript: 'Transcripción',
    play: 'Reproducir', pause: 'Pausar vídeo', playBg: 'Reproducir vídeo', related: 'Sigue explorando',
    // NUEVOS para prensa y productos
    pressEyebrow: 'En los medios',
    pressType: 'Reportaje',
    pressRead: 'Leer el reportaje',
    pressLangNote: '',
    tryDemo: 'Probar la demo',
    vat: '+ IVA',
    allProducts: 'Ver todos los productos',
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
    nav: { solutions: 'Solutions', products: 'Products', projects: 'Projects', changing: 'What is changing', about: 'About Engrana', contact: 'Contact', blog: 'Blog' },
    cta: 'Free assessment', allSolutions: 'See all solutions', langLabel: 'Language',
    tagline: 'Applied technology · Mallorca · Spain',
    footer: {
      claim: 'Digital engineering for companies that want to work better.',
      solutions: 'Solutions', company: 'Company', contact: 'Contact',
      where: 'Muro, Mallorca · and remotely', response: 'We reply within 48 hours',
      whatsapp: 'WhatsApp',
      privacy: 'Privacy and cookies', cookies: 'Cookie settings', rights: 'All rights reserved.',
    },
    breadcrumb: 'Breadcrumb', readMore: 'Read more', viewProject: 'View the project', viewEpisode: 'Watch the episode',
    learnMore: 'Explore the solution', status: 'Status', sector: 'Sector', location: 'Location', format: 'Format', clients: 'Customers',
    minutes: 'min', episode: 'Episode', duration: 'Duration', published: 'Published', sources: 'Sources', transcript: 'Transcript',
    play: 'Play', pause: 'Pause video', playBg: 'Play video', related: 'Keep exploring',
    pressEyebrow: 'In the press',
    pressType: 'Feature',
    pressRead: 'Read the feature',
    pressLangNote: ' (article in Spanish)',
    tryDemo: 'Try the demo',
    vat: '+ VAT',
    allProducts: 'See all products',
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
    nav: { solutions: 'Lösungen', products: 'Produkte', projects: 'Projekte', changing: 'Was sich verändert', about: 'Über Engrana', contact: 'Kontakt', blog: 'Blog' },
    cta: 'Kostenlose Analyse', allSolutions: 'Alle Lösungen ansehen', langLabel: 'Sprache',
    tagline: 'Angewandte Technologie · Mallorca · Spanien',
    footer: {
      claim: 'Digitales Engineering für Unternehmen, die besser arbeiten wollen.',
      solutions: 'Lösungen', company: 'Unternehmen', contact: 'Kontakt',
      where: 'Muro, Mallorca · und remote', response: 'Antwort innerhalb von 48 Stunden',
      whatsapp: 'WhatsApp',
      privacy: 'Datenschutz und Cookies', cookies: 'Cookie-Einstellungen', rights: 'Alle Rechte vorbehalten.',
    },
    breadcrumb: 'Brotkrumennavigation', readMore: 'Weiterlesen', viewProject: 'Zum Projekt', viewEpisode: 'Folge ansehen',
    learnMore: 'Zur Lösung', status: 'Status', sector: 'Branche', location: 'Standort', format: 'Format', clients: 'Kunden',
    minutes: 'Min.', episode: 'Folge', duration: 'Dauer', published: 'Veröffentlicht', sources: 'Quellen', transcript: 'Transkript',
    play: 'Abspielen', pause: 'Video pausieren', playBg: 'Video abspielen', related: 'Weiter entdecken',
    pressEyebrow: 'In den Medien',
    pressType: 'Reportage',
    pressRead: 'Reportage lesen',
    pressLangNote: ' (Artikel auf Spanisch)',
    tryDemo: 'Demo testen',
    vat: '+ MwSt.',
    allProducts: 'Alle Produkte ansehen',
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
