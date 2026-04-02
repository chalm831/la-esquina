/*
  i18n.js — Bilingual support for La Esquina (English / Spanish)
  ──────────────────────────────────────────────────────────────
  How it works:
    • Elements with data-i18n="key"             → textContent is swapped
    • Elements with data-i18n-placeholder="key" → placeholder attr is swapped
    • Elements with data-i18n-html="key"        → innerHTML is swapped
      (use sparingly — only for content with embedded tags like <strong>)

  On language change, a custom 'languagechange' event fires on document.
  Page-specific scripts that render dynamic content (archive, events) listen
  for this event and re-render with the new language.

  Language is persisted in localStorage under 'la-esquina-lang'.
  Default: English.
*/

const translations = {

  /* ═══════════════════════════════════════════════════════════ */
  en: {

    /* ── Navigation ─────────────────────────────────────────── */
    'nav.home':    'Home',
    'nav.archive': 'Archive',
    'nav.map':     'Map',
    'nav.events':  'Events',
    'nav.share':   'Share',
    'nav.contact': 'Contact',

    /* ── Footer ─────────────────────────────────────────────── */
    'footer.tagline': 'La Esquina · Venezuelan Cultural Archive',
    'footer.sub':     'A community memory project',
    'footer.contact': 'Contact',

    /* ── Home page ──────────────────────────────────────────── */
    'home.eyebrow':  'A shared cultural archive',
    'home.title':    'La Esquina',
    'home.question': 'What makes you feel most Venezuelan?',
    'home.intro':    'La Esquina is a community memory platform, a digital space connected to physical installations modeled after Free Little Libraries. A place to preserve what connects us: flavors, phrases, memories, traditions, and everything we carry with us.',
    'home.btn.share':   'Share yours',
    'home.btn.archive': 'Browse the archive',
    'home.btn.map':     'View map',
    'home.preview.archive': 'From the archive',
    'home.preview.viewall': 'View all →',
    'home.preview.events':  'Upcoming events',
    'home.about.title': 'What is La Esquina?',
    'home.about.p1': 'La Esquina started with a simple question: what remains of a culture when its people are scattered across the world? The answer lives in small memories: Sunday arepas, the way people greet each other, the smell of rain on hot asphalt.',
    'home.about.p2': 'This project connects a digital platform with physical installations in Venezuelan neighborhoods around the world: small cultural exchange stations where people can leave and take books, recipes, letters, and photographs.',
    'home.about.p3': 'The archive grows with each contribution. There are no right answers. Only memories, objects, phrases, and the certainty that we are not alone.',

    /* ── Archive page ───────────────────────────────────────── */
    'archive.title': 'The community archive',
    'archive.intro': 'Everything that makes us feel Venezuelan, gathered in one place. Filter by category or browse everything.',
    'archive.all':   'All',
    'archive.empty': 'No entries in this category yet.',
    'archive.cta.text': "Don't see what makes you feel Venezuelan? Add it yourself.",
    'archive.cta.btn':  'Share yours',

    /* ── Submit page ────────────────────────────────────────── */
    'submit.title': 'Share your memory',
    'submit.intro': 'What makes you feel most Venezuelan? It can be a food, a phrase, a place, an object, a tradition, anything that connects you. Your response becomes part of the community archive.',
    'submit.success.html': '<strong>Thank you for sharing!</strong> Your entry has been received and will appear in the archive soon. La Esquina grows with every voice.',
    'submit.label.name':     'Name or alias',
    'submit.ph.name':        'Your name, a nickname, or "Anonymous"',
    'submit.note.name':      'You can use an alias to keep your privacy.',
    'submit.label.category': 'Category',
    'submit.ph.category':    'Select a category',
    'submit.cat.food':       'Food',
    'submit.cat.music':      'Music',
    'submit.cat.phrase':     'Phrase',
    'submit.cat.memory':     'Memory',
    'submit.cat.object':     'Object',
    'submit.cat.place':      'Place',
    'submit.cat.tradition':  'Tradition',
    'submit.cat.other':      'Other',
    'submit.label.response': 'Your response',
    'submit.ph.response':    'Write whatever you want to share. No minimum or maximum length.',
    'submit.note.response':  'In Spanish, English, or however it comes out.',
    'submit.label.image':      'Image (optional)',
    'submit.label.image.file': 'Upload from your device',
    'submit.label.image.url':  'Or paste an image URL',
    'submit.or':               'or',
    'submit.ph.image':         'https://...',
    'submit.note.image':       'Not required. Uploaded images are only available locally in this prototype.',
    'submit.label.city':     'City or place (optional)',
    'submit.ph.city':        'E.g. Caracas, Maracaibo → Miami, Valencia...',
    'submit.note.city':      'Can be where you grew up, where you are now, or both.',
    'submit.btn':            'Add to the archive',

    /* ── Map page ───────────────────────────────────────────── */
    'map.title':          'La Esquina Stations',
    'map.subtitle':       'Active, origin, and planned physical installations in the Venezuelan diaspora.',
    'map.legend.active':  'Active',
    'map.legend.origin':  'Origin (Venezuela)',
    'map.legend.planned': 'Planned',

    /* ── Events page ────────────────────────────────────────── */
    'events.title':            'Upcoming events',
    'events.intro':            'In-person and online gatherings to share, cook, remember, and keep building the archive together.',
    'events.filter.all':       'All',
    'events.filter.gathering': 'Gathering',
    'events.filter.workshop':  'Workshop',
    'events.filter.opening':   'Opening',
    'events.empty':            'No events in this category right now.',
    'events.host.title': 'Want to host an event?',
    'events.host.text':  "If you're interested in organizing a gathering in your city or collaborating with La Esquina, we'd love to hear from you.",
    'events.host.btn':   'Get in touch',

    /* ── Contact page ───────────────────────────────────────── */
    'contact.title': "Let's talk",
    'contact.intro': 'La Esquina is a project in progress, built with and for the Venezuelan community. If you have questions, want to collaborate, or just want to say something, we are here.',
    'contact.collab.title': 'Interested in hosting or collaborating?',
    'contact.collab.p1': "If you have a space (a café, a bookstore, a community center, or a park) and want to host a physical La Esquina installation, we'd love to talk. Stations are free, low-maintenance, and belong to the community that tends them.",
    'contact.collab.p2': "We're also looking for collaborators to organize events, translate content, or contribute from their own disciplines: design, music, photography, writing.",
    'contact.info.title': 'Contact information',
    'contact.info.email': 'Email:',
    'contact.info.insta': 'Instagram:',
    'contact.info.langs': 'We respond in Spanish and English.',
    'contact.form.title': 'Send us a message',
    'contact.success.html': "<strong>Message received.</strong> Thank you for writing. We'll get back to you soon.",
    'contact.label.name':    'Your name',
    'contact.ph.name':       'Your name or alias',
    'contact.label.email':   'Email address',
    'contact.ph.email':      'you@email.com',
    'contact.label.subject': 'Subject',
    'contact.ph.subject':    'Select a subject',
    'contact.subj.hosting':     'I want to host a station',
    'contact.subj.collaborate': 'I want to collaborate',
    'contact.subj.event':       'Organize an event',
    'contact.subj.press':       'Press / Research',
    'contact.subj.other':       'Other',
    'contact.label.message': 'Message',
    'contact.ph.message':    'Tell us what you have in mind...',
    'contact.btn':           'Send message',

    /* ── Dynamic content labels ─────────────────────────────── */
    /* Used by JS render functions for archive badges and event type labels */
    'cat.Food':      'Food',
    'cat.Music':     'Music',
    'cat.Phrase':    'Phrase',
    'cat.Memory':    'Memory',
    'cat.Object':    'Object',
    'cat.Place':     'Place',
    'cat.Tradition': 'Tradition',
    'cat.Other':     'Other',
    'event.type.gathering': 'Gathering',
    'event.type.workshop':  'Workshop',
    'event.type.opening':   'Opening',
  },

  /* ═══════════════════════════════════════════════════════════ */
  es: {

    /* ── Navigation ─────────────────────────────────────────── */
    'nav.home':    'Inicio',
    'nav.archive': 'Archivo',
    'nav.map':     'Mapa',
    'nav.events':  'Eventos',
    'nav.share':   'Compartir',
    'nav.contact': 'Contacto',

    /* ── Footer ─────────────────────────────────────────────── */
    'footer.tagline': 'La Esquina · Archivo Cultural Venezolano',
    'footer.sub':     'Un proyecto de memoria comunitaria',
    'footer.contact': 'Contacto',

    /* ── Home page ──────────────────────────────────────────── */
    'home.eyebrow':  'Un archivo cultural compartido',
    'home.title':    'La Esquina',
    'home.question': '¿Qué te hace sentir más venezolano/a?',
    'home.intro':    'La Esquina es una plataforma de memoria comunitaria, un espacio digital conectado a instalaciones físicas al estilo de los Free Little Libraries. Un lugar para preservar lo que nos une: sabores, frases, recuerdos, tradiciones, y todo lo que viaja con nosotros.',
    'home.btn.share':   'Compartir el tuyo',
    'home.btn.archive': 'Ver el archivo',
    'home.btn.map':     'Ver el mapa',
    'home.preview.archive': 'Del archivo',
    'home.preview.viewall': 'Ver todos →',
    'home.preview.events':  'Próximos eventos',
    'home.about.title': '¿Qué es La Esquina?',
    'home.about.p1': 'La Esquina nació de una pregunta sencilla: ¿qué queda de una cultura cuando su gente está dispersa por el mundo? La respuesta está en las memorias pequeñas: las arepas del domingo, la forma de saludar, el olor de la lluvia sobre el asfalto caliente.',
    'home.about.p2': 'Este proyecto conecta una plataforma digital con instalaciones físicas en barrios venezolanos de todo el mundo: pequeñas estaciones de intercambio cultural donde la gente puede dejar y llevarse libros, recetas, cartas, y fotografías.',
    'home.about.p3': 'El archivo crece con cada aportación. No hay respuestas correctas. Solo recuerdos, objetos, frases, y la certeza de que no estamos solos.',

    /* ── Archive page ───────────────────────────────────────── */
    'archive.title': 'El archivo comunitario',
    'archive.intro': 'Todo lo que nos hace sentir venezolanos, reunido en un solo lugar. Filtra por categoría o explora todo.',
    'archive.all':   'Todos',
    'archive.empty': 'No hay entradas en esta categoría todavía.',
    'archive.cta.text': '¿No encuentras lo que te hace sentir venezolano/a? Agrégalo tú.',
    'archive.cta.btn':  'Compartir el tuyo',

    /* ── Submit page ────────────────────────────────────────── */
    'submit.title': 'Comparte tu memoria',
    'submit.intro': '¿Qué te hace sentir más venezolano/a? Puede ser una comida, una frase, un lugar, un objeto, una tradición, cualquier cosa que te conecte. Tu respuesta pasa a formar parte del archivo comunitario.',
    'submit.success.html': '<strong>¡Gracias por compartir!</strong> Tu entrada ha sido recibida y pronto aparecerá en el archivo. La Esquina crece con cada voz.',
    'submit.label.name':     'Nombre o alias',
    'submit.ph.name':        'Tu nombre, un apodo, o "Anónimo"',
    'submit.note.name':      'Puedes usar un alias si prefieres mantener tu privacidad.',
    'submit.label.category': 'Categoría',
    'submit.ph.category':    'Selecciona una categoría',
    'submit.cat.food':       'Comida',
    'submit.cat.music':      'Música',
    'submit.cat.phrase':     'Frase',
    'submit.cat.memory':     'Memoria',
    'submit.cat.object':     'Objeto',
    'submit.cat.place':      'Lugar',
    'submit.cat.tradition':  'Tradición',
    'submit.cat.other':      'Otro',
    'submit.label.response': 'Tu respuesta',
    'submit.ph.response':    'Escribe lo que quieras compartir. No hay extensión mínima ni máxima.',
    'submit.note.response':  'En español, inglés, o como te salga.',
    'submit.label.image':      'Imagen (opcional)',
    'submit.label.image.file': 'Sube desde tu dispositivo',
    'submit.label.image.url':  'O pega una URL de imagen',
    'submit.or':               'o',
    'submit.ph.image':         'https://...',
    'submit.note.image':       'No es obligatorio. Las imágenes subidas solo están disponibles localmente en este prototipo.',
    'submit.label.city':     'Ciudad o lugar (opcional)',
    'submit.ph.city':        'Ej. Caracas, Maracaibo → Miami, Valencia...',
    'submit.note.city':      'Puede ser donde creciste, donde estás ahora, o ambos.',
    'submit.btn':            'Agregar al archivo',

    /* ── Map page ───────────────────────────────────────────── */
    'map.title':          'Estaciones de La Esquina',
    'map.subtitle':       'Instalaciones físicas activas, de origen, y planificadas en la diáspora venezolana.',
    'map.legend.active':  'Activa',
    'map.legend.origin':  'Origen (Venezuela)',
    'map.legend.planned': 'Planificada',

    /* ── Events page ────────────────────────────────────────── */
    'events.title':            'Próximos eventos',
    'events.intro':            'Encuentros presenciales y en línea para compartir, cocinar, recordar, y seguir construyendo el archivo juntos.',
    'events.filter.all':       'Todos',
    'events.filter.gathering': 'Encuentro',
    'events.filter.workshop':  'Taller',
    'events.filter.opening':   'Apertura',
    'events.empty':            'No hay eventos en esta categoría por ahora.',
    'events.host.title': '¿Quieres organizar un evento?',
    'events.host.text':  'Si estás interesado en organizar un encuentro en tu ciudad o colaborar con La Esquina, nos encantaría saber de ti.',
    'events.host.btn':   'Escríbenos',

    /* ── Contact page ───────────────────────────────────────── */
    'contact.title': 'Hablemos',
    'contact.intro': 'La Esquina es un proyecto en construcción, construido con y para la comunidad venezolana. Si tienes preguntas, quieres colaborar, o simplemente quieres contarnos algo, aquí estamos.',
    'contact.collab.title': '¿Interesado en albergar o colaborar?',
    'contact.collab.p1': 'Si tienes un espacio (una cafetería, una librería, un centro comunitario, o un parque) y quieres albergar una instalación física de La Esquina, nos encantaría hablar contigo. Las estaciones son gratuitas, de bajo mantenimiento, y pertenecen a la comunidad que las cuida.',
    'contact.collab.p2': 'También buscamos colaboradores para organizar eventos, traducir contenido, o aportar desde sus disciplinas: diseño, música, fotografía, escritura.',
    'contact.info.title': 'Información de contacto',
    'contact.info.email': 'Email:',
    'contact.info.insta': 'Instagram:',
    'contact.info.langs': 'Respondemos en español e inglés.',
    'contact.form.title': 'Envíanos un mensaje',
    'contact.success.html': '<strong>Mensaje recibido.</strong> Gracias por escribirnos. Te responderemos pronto.',
    'contact.label.name':    'Tu nombre',
    'contact.ph.name':       'Tu nombre o alias',
    'contact.label.email':   'Correo electrónico',
    'contact.ph.email':      'tu@correo.com',
    'contact.label.subject': 'Asunto',
    'contact.ph.subject':    'Selecciona un asunto',
    'contact.subj.hosting':     'Quiero albergar una estación',
    'contact.subj.collaborate': 'Quiero colaborar',
    'contact.subj.event':       'Organizar un evento',
    'contact.subj.press':       'Prensa / Investigación',
    'contact.subj.other':       'Otro',
    'contact.label.message': 'Mensaje',
    'contact.ph.message':    'Cuéntanos en qué estás pensando...',
    'contact.btn':           'Enviar mensaje',

    /* ── Dynamic content labels ─────────────────────────────── */
    'cat.Food':      'Comida',
    'cat.Music':     'Música',
    'cat.Phrase':    'Frase',
    'cat.Memory':    'Memoria',
    'cat.Object':    'Objeto',
    'cat.Place':     'Lugar',
    'cat.Tradition': 'Tradición',
    'cat.Other':     'Otro',
    'event.type.gathering': 'Encuentro',
    'event.type.workshop':  'Taller',
    'event.type.opening':   'Apertura',
  }
};

/* ──────────────────────────────────────────────────────────────
   Helpers
   ────────────────────────────────────────────────────────────── */

/* getCurrentLang() — reads localStorage, defaults to 'en' */
function getCurrentLang() {
  return localStorage.getItem('la-esquina-lang') || 'en';
}

/*
  t(key) — translate a key in the current language.
  Falls back to English if the key is missing in the active language.
  Falls back to the raw key if missing in English too.
  Use this in JS render functions that build HTML dynamically.
*/
function t(key) {
  const lang = getCurrentLang();
  return translations[lang]?.[key] ?? translations['en']?.[key] ?? key;
}

/*
  applyLanguage(lang)
  ─────────────────────────────────────────────────────────────
  Walks the DOM and swaps all translatable text, then:
    • Updates toggle button active states
    • Persists the choice to localStorage
    • Sets <html lang="..."> for accessibility
    • Fires a 'languagechange' CustomEvent so dynamic pages
      (archive, events) know to re-render their JS-built content
*/
function applyLanguage(lang) {
  const dict = translations[lang] || translations['en'];

  /* textContent — most elements */
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const val = dict[el.dataset.i18n];
    if (val !== undefined) el.textContent = val;
  });

  /* innerHTML — elements that contain tags (e.g. success messages with <strong>) */
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const val = dict[el.dataset.i18nHtml];
    if (val !== undefined) el.innerHTML = val;
  });

  /* placeholder — form inputs and textareas */
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const val = dict[el.dataset.i18nPlaceholder];
    if (val !== undefined) el.placeholder = val;
  });

  /* toggle button active state */
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  /* persist + update html lang attribute */
  localStorage.setItem('la-esquina-lang', lang);
  document.documentElement.lang = lang === 'es' ? 'es' : 'en';

  /*
    Notify page scripts that render dynamic content.
    Archive and events pages listen for this to re-render their cards.
  */
  document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang } }));
}

/* ──────────────────────────────────────────────────────────────
   Init — runs on every page
   ────────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  /* Apply whichever language was last saved (or English by default) */
  applyLanguage(getCurrentLang());

  /* Wire the EN / ES toggle buttons */
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });
});
