// =====================================================================
// Blog. Cada artículo: clave (con su ruta en site.mjs), fecha, imagen y cuerpo por idioma.
// El cuerpo admite bloques: ['p', texto] · ['h2', texto] · ['quote', texto] · ['ul', [items]]
// =====================================================================

export const POSTS = [
  {
    key: 'post-senales', date: '2026-10-27', image: 'st-teclado', minutes: 3, service: 'svc-web',
    es: {
      title: '5 señales de que tu web te está haciendo perder clientes',
      meta: 'Si tu web tiene alguna de estas cinco cosas, hay clientes que se van sin llamarte. Y casi todas se arreglan rápido.',
      category: 'Webs',
      body: [
        ['p', 'Tu web trabaja las 24 horas, también cuando tú no estás. El problema es que, si está anticuada, también trabaja en tu contra las 24 horas. Estas son las cinco señales más habituales que vemos en negocios de Mallorca.'],
        ['h2', '1. En el móvil se ve mal'], ['p', 'La mayoría de la gente te busca desde el teléfono. Si tienen que hacer zoom para leer o los botones no se pueden pulsar, se van a la siguiente opción de Google.'],
        ['h2', '2. No está claro qué haces ni dónde estás'], ['p', 'En los primeros segundos el cliente tiene que entender a qué te dedicas, en qué zona trabajas y cómo contactarte. Si tiene que buscarlo, no lo busca.'],
        ['h2', '3. Contactarte cuesta'], ['p', 'Un teléfono escondido al final de la página o un formulario que nadie contesta hacen perder muchos clientes. Un botón de WhatsApp o un formulario con respuesta automática lo cambian todo.'],
        ['quote', 'Si un cliente tiene que esforzarse para contactarte, contactará con tu competencia.'],
        ['h2', '4. La información está desactualizada'], ['p', 'Horarios antiguos, fotos de hace diez años o servicios que ya no ofreces dan sensación de negocio abandonado, aunque estés más activo que nunca.'],
        ['h2', '5. Tarda en cargar'], ['p', 'Si la página tarda más de unos segundos en aparecer, mucha gente cierra antes de verla. Imágenes demasiado pesadas y plantillas viejas son las causas más comunes.'],
        ['h2', '¿Y ahora qué?'], ['p', 'Casi todo esto se arregla rápido y sin rehacer el negocio desde cero. En Engrana diseñamos y renovamos webs para empresas y revisamos la tuya gratis para decirte qué cambiar primero.'],
      ],
    },
    en: {
      title: '5 signs your website is losing you customers',
      meta: 'If your website shows any of these five signs, customers are leaving without calling you. Most of them are quick to fix.',
      category: 'Websites',
      body: [
        ['p', 'Your website works around the clock, even when you are not there. The problem is that, if it is outdated, it also works against you around the clock. These are the five signs we see most often in businesses in Mallorca.'],
        ['h2', '1. It looks bad on mobile'], ['p', 'Most people search for you on their phone. If they have to zoom to read or cannot tap the buttons, they move on to the next result on Google.'],
        ['h2', '2. It is unclear what you do and where you are'], ['p', 'Within seconds, a visitor should understand what you do, where you work and how to contact you. If they have to look for it, they will not.'],
        ['h2', '3. Getting in touch is hard'], ['p', 'A phone number hidden at the bottom of the page or a form nobody answers loses a lot of customers. A WhatsApp button or a form with an automatic reply changes everything.'],
        ['quote', 'If a customer has to make an effort to contact you, they will contact your competitor.'],
        ['h2', '4. The information is out of date'], ['p', 'Old opening hours, ten-year-old photos or services you no longer offer make a business look abandoned, even when you are busier than ever.'],
        ['h2', '5. It loads slowly'], ['p', 'If the page takes more than a few seconds to appear, many people leave before they see it. Oversized images and old templates are the most common causes.'],
        ['h2', 'So what now?'], ['p', 'Almost all of this can be fixed quickly, without rebuilding your business from scratch. At Engrana we design and renew company websites, and we will review yours for free and tell you what to change first.'],
      ],
    },
    de: {
      title: '5 Anzeichen, dass Ihre Website Sie Kunden kostet',
      meta: 'Wenn Ihre Website eines dieser fünf Merkmale zeigt, gehen Kunden, ohne anzurufen. Das meiste lässt sich schnell beheben.',
      category: 'Websites',
      body: [
        ['p', 'Ihre Website arbeitet rund um die Uhr, auch wenn Sie nicht da sind. Das Problem: Ist sie veraltet, arbeitet sie auch rund um die Uhr gegen Sie. Das sind die fünf Anzeichen, die wir bei Unternehmen auf Mallorca am häufigsten sehen.'],
        ['h2', '1. Auf dem Smartphone sieht sie schlecht aus'], ['p', 'Die meisten Menschen suchen Sie über das Smartphone. Wenn sie zoomen müssen oder Schaltflächen nicht treffen, wechseln sie zum nächsten Treffer bei Google.'],
        ['h2', '2. Unklar, was Sie tun und wo Sie sind'], ['p', 'In wenigen Sekunden muss ein Besucher verstehen, was Sie anbieten, wo Sie tätig sind und wie er Sie erreicht. Muss er danach suchen, tut er es nicht.'],
        ['h2', '3. Der Kontakt ist mühsam'], ['p', 'Eine versteckte Telefonnummer am Seitenende oder ein Formular, auf das niemand antwortet, kostet viele Kunden. Ein WhatsApp-Button oder ein Formular mit automatischer Antwort ändert alles.'],
        ['quote', 'Wenn sich ein Kunde anstrengen muss, um Sie zu erreichen, meldet er sich bei der Konkurrenz.'],
        ['h2', '4. Die Informationen sind veraltet'], ['p', 'Alte Öffnungszeiten, zehn Jahre alte Fotos oder Leistungen, die Sie nicht mehr anbieten, lassen ein Unternehmen verlassen wirken, auch wenn Sie aktiver sind denn je.'],
        ['h2', '5. Sie lädt langsam'], ['p', 'Braucht die Seite mehr als ein paar Sekunden, schließen viele sie, bevor sie sie sehen. Zu große Bilder und alte Vorlagen sind die häufigsten Ursachen.'],
        ['h2', 'Und jetzt?'], ['p', 'Fast alles davon lässt sich schnell beheben, ohne das Unternehmen neu zu erfinden. Bei Engrana gestalten und erneuern wir Unternehmenswebsites und prüfen Ihre kostenlos, um Ihnen zu sagen, was Sie zuerst ändern sollten.'],
      ],
    },
  },
];
