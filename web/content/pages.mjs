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
    products: {
      eyebrow: 'Productos listos',
      title: 'Tres herramientas *ya hechas* para empresas de Mallorca.',
      text: 'No son desarrollos a medida: tienen precio cerrado, demo interactiva sin registro y se activan en días. El precio piloto (−50 % para los 3 primeros de cada uno) existe porque son productos nuevos: todavía no tienen clientes. A cambio de 6 meses al 50 %, pedimos opinión mensual y permiso para contarlo como caso real si les parece bien.',
      cards: [
        {
          sector: 'Alojamiento y bodas',
          name: 'Concierge de WhatsApp para alojamientos',
          slug: 'concierge',
          hook: 'Tu huésped te escribe a las 23 h en alemán: «¿Dónde compramos pan sin gluten?», «Taxi al aeropuerto a las 5». Tú duermes. La recepción está cerrada.',
          price: '450 € puesta en marcha + 60 €/mes',
        },
        {
          sector: 'Bodas y fincas',
          name: 'Simulador de presupuesto de boda',
          slug: 'simulador',
          hook: 'Parejas internacionales piden presupuesto a 10 fincas. Reciben PDFs genéricos, no entienden qué incluye cada euro, y dejan de responder.',
          price: '600 € puesta en marcha + 50 €/mes',
        },
        {
          sector: 'Hoteles bike-friendly y alquiler',
          name: 'Rutas ciclistas para hoteles',
          slug: 'rutas',
          hook: 'Ciclistas alemanes y británicos preguntan en recepción por una ruta de 80 km, 1.000 m de desnivel, buen café y poco tráfico. Recepción imprime un PDF genérico.',
          price: '75 €/mes, sin puesta en marcha',
        },
      ],
      pilotNote: 'Precio piloto para los 3 primeros de cada producto, durante 6 meses. Después: 900 € + 120 €/mes, 1.200 € + 100 €/mes y 150 €/mes.',
      cta: 'Ver los 3 productos',
    },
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
    products: {
      eyebrow: 'Ready-to-use products',
      title: 'Three *ready-made* tools for Mallorca businesses.',
      text: 'Not custom development: fixed price, interactive demo without sign-up, live in days. The pilot price (−50 % for the first 3 of each) exists because these are new products: no clients yet. In exchange for 6 months at 50 %, we ask for monthly feedback and permission to share as a real case if they agree.',
      cards: [
        {
          sector: 'Lodging & weddings',
          name: 'WhatsApp Concierge for Lodging',
          slug: 'concierge',
          hook: 'Your guest messages at 11 PM in German: “Where to buy gluten-free bread?”, “Taxi to airport at 5”. You’re asleep. Reception closed.',
          price: '€450 setup + €60/month',
        },
        {
          sector: 'Weddings & venues',
          name: 'Wedding Budget Calculator',
          slug: 'wedding-calculator',
          hook: 'International couples request quotes from 10 venues. They get generic PDFs, don’t understand what each euro includes, and stop replying.',
          price: '€600 setup + €50/month',
        },
        {
          sector: 'Bike-friendly hotels & rental',
          name: 'Cycling Routes for Hotels',
          slug: 'cycling-routes',
          hook: 'German and British cyclists ask at reception for an 80 km, 1,000 m elevation route with good coffee and low traffic. Reception prints a generic PDF.',
          price: '€75/month, no setup fee',
        },
      ],
      pilotNote: 'Pilot price for the first 3 of each product, for 6 months. Then: €900 + €120/month, €1,200 + €100/month and €150/month.',
      cta: 'See the 3 products',
    },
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
    products: {
      eyebrow: 'Fertige Produkte',
      title: 'Drei *fertige* Tools für Unternehmen auf Mallorca.',
      text: 'Keine Individualentwicklung: fester Preis, interaktive Demo ohne Registrierung, in Tagen startklar. Der Pilotpreis (−50 % für die ersten 3 je Produkt) existiert, weil die Produkte neu sind: noch keine Kunden. Gegen 6 Monate zum halben Preis bitten wir um monatliches Feedback und Erlaubnis, es als echten Fall zu zeigen, wenn sie einverstanden sind.',
      cards: [
        {
          sector: 'Beherbergung & Hochzeiten',
          name: 'WhatsApp Concierge für Beherbergung',
          slug: 'concierge',
          hook: 'Ihr Gast schreibt um 23 Uhr auf Deutsch: „Wo gibt’s glutenfreies Brot?“, „Taxi zum Flughafen um 5“. Sie schlafen. Rezeption geschlossen.',
          price: '450 € Einrichtung + 60 €/Monat',
        },
        {
          sector: 'Hochzeiten & Locations',
          name: 'Hochzeitsbudget-Rechner',
          slug: 'hochzeits-rechner',
          hook: 'Internationale Paare fragen 10 Locations an. Sie erhalten generische PDFs, verstehen nicht, was jeder Euro beinhaltet, und melden sich nicht mehr.',
          price: '600 € Einrichtung + 50 €/Monat',
        },
        {
          sector: 'Fahrradfreundliche Hotels & Verleih',
          name: 'Fahrradrouten für Hotels',
          slug: 'fahrradrouten',
          hook: 'Radfahrer aus Deutschland und Großbritannien fragen an der Rezeption: „80 km, 1.000 Hm, gutes Café, wenig Verkehr“. Rezeption druckt ein Standard-PDF.',
          price: '75 €/Monat, ohne Einrichtungsgebühr',
        },
      ],
      pilotNote: 'Pilotpreis für die ersten 3 je Produkt, für 6 Monate. Danach: 900 € + 120 €/Monat, 1.200 € + 100 €/Monat und 150 €/Monat.',
      cta: 'Die 3 Produkte ansehen',
    },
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
    es: { seoTitle: 'Contacto: hablemos de tu empresa', meta: 'Escríbenos y cuéntanos cómo trabajáis. Respondemos en menos de 48 horas. Engrana, Muro, Mallorca.', h1: 'Hablemos de *tu empresa*.', intro: 'Cuéntanos a qué os dedicáis y qué os gustaría mejorar. Te respondemos en menos de 48 horas, sin compromiso.', altTitle: '¿Prefieres empezar por los números?', altText: 'El diagnóstico gratuito te da una primera estimación en unos minutos.', emailLabel: 'Correo', whatsappLabel: 'WhatsApp', whatsappText: 'Hola, os escribo desde la web de Engrana.', whereLabel: 'Dónde', responseLabel: 'Respuesta' },
    en: { seoTitle: 'Contact: let’s talk about your company', meta: 'Write to us and tell us how you work. We reply within 48 hours. Engrana, Muro, Mallorca.', h1: 'Let’s talk about *your company*.', intro: 'Tell us what you do and what you would like to improve. We will reply within 48 hours, with no obligation.', altTitle: 'Prefer to start with numbers?', altText: 'The free assessment gives you a first estimate in a few minutes.', emailLabel: 'Email', whatsappLabel: 'WhatsApp', whatsappText: 'Hello, I’m writing from the Engrana website.', whereLabel: 'Where', responseLabel: 'Response' },
    de: { seoTitle: 'Kontakt: Sprechen wir über Ihr Unternehmen', meta: 'Schreiben Sie uns, wie Sie arbeiten. Wir antworten innerhalb von 48 Stunden. Engrana, Muro, Mallorca.', h1: 'Sprechen wir über *Ihr Unternehmen*.', intro: 'Erzählen Sie uns, was Sie machen und was Sie verbessern möchten. Wir antworten innerhalb von 48 Stunden, unverbindlich.', altTitle: 'Lieber zuerst mit Zahlen beginnen?', altText: 'Die kostenlose Analyse liefert in wenigen Minuten eine erste Einschätzung.', emailLabel: 'E-Mail', whatsappLabel: 'WhatsApp', whatsappText: 'Hallo, ich schreibe Ihnen über die Engrana-Website.', whereLabel: 'Wo', responseLabel: 'Antwort' },
  },
  thanks: {
    es: { seoTitle: 'Mensaje recibido', meta: 'Hemos recibido tu mensaje. Te responderemos en menos de 48 horas desde Engrana, en Muro (Mallorca).', h1: 'Gracias. *Mensaje recibido.*', intro: 'Te responderemos en menos de 48 horas. Mientras tanto, puedes ver cómo trabajamos en empresas reales.' },
    en: { seoTitle: 'Message received', meta: 'We have received your message. Engrana will reply within 48 hours from Muro, Mallorca.', h1: 'Thank you. *Message received.*', intro: 'We will reply within 48 hours. In the meantime, see how we work with real companies.' },
    de: { seoTitle: 'Nachricht erhalten', meta: 'Wir haben Ihre Nachricht erhalten. Engrana antwortet innerhalb von 48 Stunden aus Muro, Mallorca.', h1: 'Danke. *Nachricht erhalten.*', intro: 'Wir antworten innerhalb von 48 Stunden. Sehen Sie sich in der Zwischenzeit an, wie wir mit echten Unternehmen arbeiten.' },
  },
};

export const IDEAS = [
  { num: '02', date: '2026-11-09', image: 'idea-02', en: 'Repetitive for the machines.', es: 'Lo repetitivo, para las máquinas.', de: 'Das Repetitive den Maschinen.', meaning: { es: 'Tu talento no está en copiar datos, sino en lo que solo tú sabes hacer.', en: 'Your talent is not in copying data, but in what only you can do.', de: 'Ihr Talent liegt nicht im Abtippen, sondern in dem, was nur Sie können.' } },
  { num: '01', date: '2026-11-04', image: 'idea-01', en: 'Your time is worth more than copy-paste.', es: 'Tu tiempo vale más que copiar y pegar.', de: 'Ihre Zeit ist mehr wert als Kopieren und Einfügen.', meaning: { es: 'No se trata de ir más rápido, sino de dejar de hacer lo que ya no necesitas hacer.', en: 'It is not about going faster, but about no longer doing what you no longer need to do.', de: 'Es geht nicht darum, schneller zu sein, sondern darum, nicht mehr zu tun, was nicht mehr nötig ist.' } },
];

export const PRESS = [
  {
    medio: 'Baleares en Línea',
    titular: 'Engrana, tecnología aplicada a la automatización empresarial desde Muro, Mallorca',
    url: 'https://balearesenlinea.es/engrana-mallorca/',
    fecha: '2026-12-11',
  },
];
