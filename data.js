/*
  data.js — Mock data for La Esquina prototype
  ─────────────────────────────────────────────
  All content here is sample data used during development.
  In a production version, this would be fetched from a backend API or database.

  Sections:
    1. archiveEntries  — community memory submissions
    2. mapLocations    — physical La Esquina / Free Little Library sites
    3. upcomingEvents  — future community events
*/


/* ══════════════════════════════════════════════════════════════
   1. ARCHIVE ENTRIES
   Community responses to: "What makes you feel most Venezuelan?"
   ══════════════════════════════════════════════════════════════ */

const archiveEntries = [
  {
    id: 1,
    name: "Carla M.",
    category: "Food",
    response: "El pabellón criollo que hacía mi abuela cada domingo. El olor a caraotas negras cocinando lento me transporta de vuelta a su cocina en Chacao. No importa en qué país esté — cuando lo hago, estoy en casa.",
    city: "Caracas → Miami",
    image: null
  },
  {
    id: 2,
    name: "Miguel A.",
    category: "Music",
    response: "El joropo que sonaba en las fiestas familiares de mi abuelo en los llanos. Él tocaba arpa. Yo no sé tocarlo pero lo reconozco en el primer compás y se me para el corazón.",
    city: "Barinas",
    image: null
  },
  {
    id: 3,
    name: "Anónimo",
    category: "Phrase",
    response: "'Épale chamo.' Esas dos palabras bastan. Cuando las escucho en cualquier parte del mundo, me volteo. Ya sé que hay un venezolano cerca.",
    city: "Miami",
    image: null
  },
  {
    id: 4,
    name: "Rosa L.",
    category: "Memory",
    response: "Caminar por el centro de Maracaibo los domingos por la mañana cuando el calor todavía no aplastaba. El desayuno en la calle, la gente saludándose de lejos, la luz blanca sobre la acera.",
    city: "Maracaibo → Bogotá",
    image: null
  },
  {
    id: 5,
    name: "Daniela R.",
    category: "Object",
    response: "El budare de mi abuela. Lo traje en la maleta cuando emigré. Pesa mucho pero no podía dejarlo. Cada vez que hago arepas, ella está ahí.",
    city: "Caracas → Barcelona",
    image: null
  },
  {
    id: 6,
    name: "Juan C.",
    category: "Place",
    response: "La Plaza Bolívar de San Cristóbal. La fuente, las palomas, los señores jugando dominó, los heladeros con sus carritos. Ese centro del mundo que ya no existe igual.",
    city: "San Cristóbal",
    image: null
  },
  {
    id: 7,
    name: "Marta V.",
    category: "Tradition",
    response: "Hacer hallacas en diciembre. Toda la familia en la cocina, la ponchera grande con la masa, el olor de las hojas de plátano, alguien cantando gaita. No es navidad sin eso.",
    city: "Caracas → Houston",
    image: null
  },
  {
    id: 8,
    name: "Andrés P.",
    category: "Food",
    response: "El cachito de jamón caliente de la panadería de la esquina, antes del trabajo, con un café negro. Ese ritual de las mañanas venezolanas que no existe en ningún otro lugar con esa exacta textura.",
    city: "Caracas",
    image: null
  },
  {
    id: 9,
    name: "Carmen R.",
    category: "Music",
    response: "La gaita zuliana en diciembre. No importa que esté feliz o triste — cuando la escucho, me llega una nostalgia que no sé cómo explicar. Es el sonido del tiempo que fue.",
    city: "Maracaibo",
    image: null
  },
  {
    id: 10,
    name: "Pedro N.",
    category: "Memory",
    response: "El olor a lluvia sobre el concreto caliente. Ese olor específico que solo existe en ciudades tropicales. Lo respiro aquí en Lima cuando llueve y por un segundo estoy en Barquisimeto.",
    city: "Barquisimeto → Lima",
    image: null
  },
  {
    id: 11,
    name: "Valeria T.",
    category: "Tradition",
    response: "La hora del café. El café negro, fuerte, sin azúcar, en pocillo pequeño. Conversando parado en la cocina o en el pasillo. Ese ritual de conexión que no necesita mesa ni silla.",
    city: "Valencia → Madrid",
    image: null
  },
  {
    id: 12,
    name: "Simón B.",
    category: "Place",
    response: "El Ávila. Mirarlo desde cualquier punto de Caracas y saber exactamente dónde estás. Una montaña que es un ancla. La extraño todos los días.",
    city: "Caracas → Ciudad de México",
    image: null
  },
  {
    id: 13,
    name: "Luisa F.",
    category: "Food",
    response: "Las tequeños en cualquier reunión. No hay fiesta venezolana sin ellos. Comerlos calientes, que el queso se estire — eso es comunidad.",
    city: "Caracas → Queens, NY",
    image: null
  },
  {
    id: 14,
    name: "Rafael E.",
    category: "Phrase",
    response: "'¿Cómo estás, mi pana?' La palabra pana. Tiene una calidez que no se traduce. Amigo no es lo mismo. Pana es algo más.",
    city: "Mérida → Toronto",
    image: null
  },
  {
    id: 15,
    name: "Ingrid M.",
    category: "Object",
    response: "Una botella de ron Diplomático que guardo para ocasiones especiales. No la tomo — la miro. Es un objeto que carga toda una geografía.",
    city: "Maracay → Santiago",
    image: null
  },
  {
    id: 16,
    name: "Tomás A.",
    category: "Memory",
    response: "Jugar béisbol en la calle con tapas de botella y un palo de escoba. Antes de que oscureciera. Antes de que todo se complicara.",
    city: "Valencia",
    image: null
  }
];


/* ══════════════════════════════════════════════════════════════
   2. MAP LOCATIONS
   Physical La Esquina / Free Little Library installation sites
   ══════════════════════════════════════════════════════════════ */

const mapLocations = [
  {
    id: 1,
    name: "La Esquina de Queens",
    lat: 40.7527,
    lng: -73.8975,
    address: "Jackson Heights, Queens, NY",
    description: "Located near the corner of 82nd Street and Roosevelt Ave, in the heart of a neighborhood that has become a home for many Venezuelan families.",
    type: "active"
  },
  {
    id: 2,
    name: "La Esquina de Doral",
    lat: 25.8197,
    lng: -80.3494,
    address: "Doral, Miami, FL",
    description: "Installed outside a Venezuelan bakery on NW 87th Ave. Community members add recipes, letters, and small photographs.",
    type: "active"
  },
  {
    id: 3,
    name: "La Esquina de Houston",
    lat: 29.7390,
    lng: -95.3910,
    address: "Midtown Houston, TX",
    description: "A collaborative installation maintained by a local Venezuelan cultural group. Exchange space for books, recipes, and handwritten memories.",
    type: "active"
  },
  {
    id: 4,
    name: "La Esquina de Bogotá",
    lat: 4.6471,
    lng: -74.0528,
    address: "La Candelaria, Bogotá, Colombia",
    description: "Part of a broader initiative with a Colombian-Venezuelan solidarity collective. Doubles as a reading corner inside a community cafe.",
    type: "active"
  },
  {
    id: 5,
    name: "La Esquina de Lima",
    lat: -12.1211,
    lng: -77.0282,
    address: "Miraflores, Lima, Peru",
    description: "Hosted by a community library in Miraflores. One of the most active stations, with regular exchanges of handwritten notes and music recommendations.",
    type: "active"
  },
  {
    id: 6,
    name: "La Esquina de Madrid",
    lat: 40.4168,
    lng: -3.7038,
    address: "Lavapiés, Madrid, Spain",
    description: "Installed in a cultural center that hosts the Venezuelan diaspora community in Madrid. Open to contributions in Spanish, English, and any language.",
    type: "active"
  },
  {
    id: 7,
    name: "La Esquina Caracas",
    lat: 10.4806,
    lng: -66.9036,
    address: "Altamira, Caracas, Venezuela",
    description: "The original pilot station, placed near Plaza Francia. Part of a network of local cultural memory points across the city.",
    type: "origin"
  },
  {
    id: 8,
    name: "La Esquina de Maracaibo",
    lat: 10.6544,
    lng: -71.6127,
    address: "Centro, Maracaibo, Venezuela",
    description: "A station maintained by students and local artists in the historic center of Maracaibo, celebrating Zulian culture.",
    type: "origin"
  },
  {
    id: 9,
    name: "La Esquina de Santiago",
    lat: -33.4489,
    lng: -70.6693,
    address: "Barrio Italia, Santiago, Chile",
    description: "Hosted by a bookstore in Barrio Italia. Monthly in-person exchanges happen here around Venezuelan cultural themes.",
    type: "planned"
  },
  {
    id: 10,
    name: "La Esquina de Medellín",
    lat: 6.2442,
    lng: -75.5812,
    address: "El Poblado, Medellín, Colombia",
    description: "A planned station in collaboration with a Venezuelan-run cultural space in El Poblado. Opening soon.",
    type: "planned"
  }
];


/* ══════════════════════════════════════════════════════════════
   3. UPCOMING EVENTS
   Community gatherings, workshops, and cultural exchanges
   ══════════════════════════════════════════════════════════════ */

const upcomingEvents = [
  {
    id: 1,
    title_es: "Noche de Arepas y Memoria",
    title_en: "Arepa Night & Memory Sharing",
    date: "April 15, 2026",
    dateISO: "2026-04-15",
    location: "Houston Community Center, TX",
    description: "An evening of food, conversation, and shared stories. Bring an arepa recipe — family, adapted, or imagined. We'll cook together and add entries to the archive.",
    type: "gathering"
  },
  {
    id: 2,
    title_es: "Gaita & Recuerdos: Un Círculo de Memoria",
    title_en: "Gaita & Recuerdos: A Memory Circle",
    date: "April 22, 2026",
    dateISO: "2026-04-22",
    location: "Doral, Miami, FL",
    description: "An open gathering around Venezuelan music and memory. Attendees are invited to bring an object, a song, or a phrase that makes them feel connected to their roots.",
    type: "gathering"
  },
  {
    id: 3,
    title_es: "Taller: Archivando lo Cotidiano",
    title_en: "Workshop: Archiving the Everyday",
    date: "May 3, 2026",
    dateISO: "2026-05-03",
    location: "Online — Zoom",
    description: "A workshop on community archiving and digital storytelling. We'll discuss what gets lost in migration, what survives, and how La Esquina captures it. Open to all.",
    type: "workshop"
  },
  {
    id: 4,
    title_es: "Hallacas y Cuentos: Navidad en Abril",
    title_en: "Hallacas & Stories: Christmas in April",
    date: "May 10, 2026",
    dateISO: "2026-05-10",
    location: "Jackson Heights, Queens, NY",
    description: "Because hallacas don't have to wait for December. A communal cooking day and story exchange. Bring your family recipe and your best memory of this tradition.",
    type: "gathering"
  },
  {
    id: 5,
    title_es: "La Esquina Pop-Up: Bogotá",
    title_en: "La Esquina Pop-Up: Bogotá",
    date: "May 18, 2026",
    dateISO: "2026-05-18",
    location: "La Candelaria, Bogotá, Colombia",
    description: "The La Esquina installation in Bogotá opens with a community celebration. Meet the team, contribute to the archive in person, and explore what others have shared.",
    type: "opening"
  },
  {
    id: 6,
    title_es: "Joropo & Memoria: Una Noche en Madrid",
    title_en: "Joropo & Memory: A Night in Madrid",
    date: "June 7, 2026",
    dateISO: "2026-06-07",
    location: "Lavapiés, Madrid, Spain",
    description: "An evening of live music and storytelling at the Madrid station. Venezuelan musicians and community members share memories of the llanos, the music, and the people left behind.",
    type: "gathering"
  }
];
