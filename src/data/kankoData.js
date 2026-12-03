// Base de datos de Kanko Travel (観光)
export const agencyInfo = {
  name: "Kanko Travel",
  tagline: "Agencia de Viajes — Experiencias & Destinos Mundiales",
  kanji: "旅", // Tabi = Viaje / Travesía
  kanjiMeaning: "Tabi (Viaje en japonés)",
  whatsappNumber: "584120000000", // Número WhatsApp para reservas
  displayPhone: "+58 (412) 000-0000",
  email: "contacto@kankotravel.com",
  instagram: "@kankotravel",
  instagramUrl: "https://instagram.com/kankotravel",
  location: "Caracas, Venezuela — Operador Internacional",
  yearsOfExperience: "6+ años",
  satisfiedTravelers: "+4,500 viajeros felices"
};

export const heroSlides = [
  {
    id: "japon-imperial",
    badge: "🎌 RUTA IMPERIAL ASIA",
    title: "Japón Fascinante: Tokio, Kioto & Monte Fuji",
    subtitle: "Rascacielos futuristas, templos zen y la magia del país del sol naciente. Incluye vuelos, tren bala Shinkansen y hoteles premium.",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=80",
    price: "$2,490",
    days: "11 Días / 10 Noches",
    country: "Japón",
    destination: "Tokio, Monte Fuji, Kioto, Nara & Osaka",
    flightIncluded: true,
    description: "Una inmersión de ensueño en el archipiélago japonés. Combina la vanguardia tecnológica de Tokio, la serenidad del Monte Fuji, los templos milenarios de Kioto y la gastronomía callejera de Osaka, viajando a toda velocidad en el tren bala Shinkansen con guías bilingües en español.",
    itinerary: [
      {
        day: "Días 1 - 3",
        title: "Llegada a Tokio & Exploración Urbana",
        desc: "Recepción en el aeropuerto de Haneda o Narita y traslado en servicio privado al hotel. Visita a Shibuya, cruce peatonal de Scramble, templo Senso-ji en Asakusa y mirador de Shibuya Sky."
      },
      {
        day: "Días 4 - 5",
        title: "Monte Fuji & Parque Natural de Hakone",
        desc: "Excursión a la 5ta estación del Monte Fuji, paseo en barco por el lago Ashi y teleférico panorámico de Owakudani con vistas espectaculares del volcán sagrado."
      },
      {
        day: "Días 6 - 8",
        title: "Tren Bala Shinkansen hacia Kioto & Nara",
        desc: "Experiencia en Shinkansen a más de 300 km/h. Visita al Pabellón Dorado Kinkaku-ji, bosque de bambú de Arashiyama, santuario Fushimi Inari y los ciervos sagrados de Nara."
      },
      {
        day: "Días 9 - 11",
        title: "Osaka Gastronómica, Compras & Retorno",
        desc: "Castillo de Osaka, distrito iluminado de Dotonbori, tiempo libre para compras en Akihabara o Ginza y traslado al aeropuerto internacional para el vuelo de regreso."
      }
    ],
    included: [
      "Boleto aéreo internacional ida y vuelta con equipaje de bodega incluido",
      "Pase ilimitado JR Shinkansen en tren bala de alta velocidad",
      "Hoteles categoría 4★ céntricos seleccionados con desayuno buffet diario",
      "Guías oficiales bilingües de habla hispana en todos los recorridos",
      "Entradas a monumentos, templos y teleférico panorámico",
      "Seguro médico internacional de viaje con cobertura integral 24/7",
      "Traslados privados aeropuerto - hotel - aeropuerto"
    ],
    notIncluded: [
      "Almuerzos y cenas no descritos en el itinerario",
      "Gastos estrictamente personales y compras",
      "Propinas voluntarias a guías y transportistas"
    ],
    requirements: [
      "Pasaporte biométrico con vigencia mínima de 6 meses tras la fecha de retorno.",
      "Asesoría migratoria y de visado personalizada incluida por Kanko Travel.",
      "Certificado de seguro médico internacional (provisto 100% en el paquete)."
    ],
    waMessage: "¡Hola Kanko Travel! 🎌 Me interesa cotizar el paquete de Japón Fascinante (Tokio, Kioto y Monte Fuji). ¿Podrían darme fechas disponibles y plan de pago?"
  },
  {
    id: "europa-magica",
    badge: "🏰 CLÁSICO INTERNACIONAL",
    title: "Europa Soñada: París, Roma, Venecia & Madrid",
    subtitle: "Descubre la historia viva del viejo continente con guías expertos en español, traslados de lujo y desayunos buffet incluidos.",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1600&q=80",
    price: "$1,890",
    days: "14 Días / 13 Noches",
    country: "Europa Multidestino",
    destination: "España, Francia & Italia",
    flightIncluded: true,
    description: "El gran circuito europeo que siempre soñaste. Recorre la elegancia madrileña, la magia iluminada de la Torre Eiffel en París, el romanticismo de las góndolas en Venecia y la gloria imperial del Coliseo en Roma en una sola travesía coordinada al detalle.",
    itinerary: [
      {
        day: "Días 1 - 4",
        title: "Madrid Castizo & Museo del Prado",
        desc: "Llegada a Madrid, bienvenida en hotel 4★. Tour panorámico por la Puerta del Sol, Gran Vía, Palacio Real y visita al Museo del Prado con opción de excursión a Toledo."
      },
      {
        day: "Días 5 - 8",
        title: "París: Ciudad de la Luz & Crucero por el Sena",
        desc: "Vuelo europeo a París. Subida a la Torre Eiffel, paseo por los Campos Elíseos, Museo del Louvre y crucero nocturno por el río Sena en barco Bateaux Parisiens."
      },
      {
        day: "Días 9 - 11",
        title: "Venecia de los Canales & Florencia Renacentista",
        desc: "Llegada a Italia. Paseo en góndola por los canales de Venecia, Plaza San Marcos y recorrido guiado por la cuna del Renacimiento en Florencia."
      },
      {
        day: "Días 12 - 14",
        title: "Roma Eterna, Coliseo & Vaticano",
        desc: "Coliseo Romano sin filas, Fontana di Trevi, Plaza Navona y Basílica de San Pedro en la Ciudad del Vaticano. Vuelo internacional de retorno."
      }
    ],
    included: [
      "Vuelos transatlánticos ida y vuelta + vuelos de conexión europeos",
      "Hoteles 4 estrellas céntricos con desayunos buffet incluidos",
      "Entradas prioritarias sin colas a la Torre Eiffel y Coliseo Romano",
      "Crucero panorámico nocturno por el Río Sena en París",
      "Paseo tradicional en góndola por los canales de Venecia",
      "Seguro oficial obligatorio Schengen con cobertura de hasta €30.000",
      "Guías acompañantes en español durante todo el circuito"
    ],
    notIncluded: [
      "Tasas turísticas hoteleras municipales (aprox. 3€ a 6€/noche a pagar en destino)",
      "Comidas y bebidas fuera del plan de desayuno",
      "Propinas voluntarias"
    ],
    requirements: [
      "Pasaporte con vigencia mínima de 3 meses después de la estancia prevista.",
      "Seguro Schengen obligatorio (incluido y emitido por Kanko Travel).",
      "Permiso ETIAS si aplica al momento del viaje."
    ],
    waMessage: "¡Hola Kanko Travel! 🏰 Deseo información sobre el tour Europa Soñada (París, Roma, Venecia y Madrid). ¿Cuáles son las próximas salidas?"
  },
  {
    id: "maldivas-dubai",
    badge: "✨ EXPERIENCIA EXÓTICA",
    title: "Dubái & Maldivas: Lujo en el Índico",
    subtitle: "Villas privadas sobre aguas turquesa cristalinas combinadas con la modernidad deslumbrante y safari en el desierto de Dubái.",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1600&q=80",
    price: "$2,250",
    days: "9 Días / 8 Noches",
    country: "Emiratos Árabes & Maldivas",
    destination: "Dubái & Atolones de Maldivas",
    flightIncluded: true,
    description: "Una combinación irrepetible de futurismo desértico y paraíso tropical. Disfruta de la opulencia de Dubái con cena en crucero por Marina y safari 4x4 en dunas, seguido de un descanso absoluto en villas sobre el agua en el Océano Índico.",
    itinerary: [
      {
        day: "Días 1 - 4",
        title: "Dubái Moderno & Safari 4x4 en el Desierto",
        desc: "Llegada a Dubái en hotel 5 estrellas. Visita al Burj Khalifa (piso 124), Dubai Mall, safari 4x4 en el desierto con cena barbacoa árabe bajo las estrellas y paseo en camello."
      },
      {
        day: "Días 5 - 8",
        title: "Maldivas: Overwater Villa & Atolones Turquesas",
        desc: "Vuelo a Malé y traslado en hidroavión o lancha rápida al resort de lujo. Estadía en Water Villa con acceso directo al arrecife, snorkel con mantarrayas y pensión completa."
      },
      {
        day: "Día 9",
        title: "Despedida del Paraíso & Retorno",
        desc: "Desayuno con vista al mar cristalino, traslado marítimo al aeropuerto de Malé y vuelo de regreso."
      }
    ],
    included: [
      "Vuelos internacionales completos de ruta",
      "3 noches en Dubái en hotel 5★ con desayunos buffet",
      "Safari 4x4 por el desierto con espectáculo y cena buffet",
      "5 noches en Maldivas en Overwater Villa con régimen pensión completa",
      "Traslados en hidroavión / lancha rápida privada en Maldivas",
      "Seguro médico internacional de alta cobertura"
    ],
    notIncluded: [
      "Impuesto turístico 'Tourism Dirham' en Dubái (aprox. $5 USD/noche)",
      "Gastos de compras personales y propinas"
    ],
    requirements: [
      "Pasaporte vigente con un mínimo de 6 meses.",
      "Visa gratuita On Arrival para Dubái y Maldivas para la mayoría de pasaportes."
    ],
    waMessage: "¡Hola Kanko Travel! ✨ Me gustaría cotizar el viaje combinado de Dubái y Maldivas. ¿Tienen opciones para luna de miel o vacaciones familiares?"
  },
  {
    id: "caribe-punta-cana",
    badge: "🏝️ ALL INCLUSIVE 5★",
    title: "Punta Cana: Paraíso Caribeño Todo Incluido",
    subtitle: "Playas de ensueño, resorts 5 estrellas de primera línea, gastronomía ilimitada y la mejor desconexión tropical.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=80",
    price: "$890",
    days: "5 Días / 4 Noches",
    country: "República Dominicana",
    destination: "Pájaros, Playa Bávaro & Isla Saona",
    flightIncluded: true,
    description: "La escapada caribeña definitiva: arena blanca como el talco, cocoteros y el confort absoluto de los mejores complejos hoteleros 5 estrellas Todo Incluido de Playa Bávaro.",
    itinerary: [
      {
        day: "Día 1",
        title: "Llegada al Caribe & Check-in VIP",
        desc: "Vuelo directo, recepción privada en el aeropuerto de Punta Cana y traslado al resort 5 estrellas. Cóctel de bienvenida y disfrute de instalaciones all inclusive."
      },
      {
        day: "Día 2",
        title: "Día de Playa Bávaro & Actividades Acuáticas",
        desc: "Disfruta de deportes acuáticos no motorizados (kayak, paddle board), bares de piscina y restaurantes gourmet a la carta."
      },
      {
        day: "Día 3",
        title: "Excursión en Catamarán a Isla Saona",
        desc: "Navegación en catamarán con animación caribeña, parada en las piscinas naturales repletas de estrellas de mar y almuerzo buffet en la playa virgen."
      },
      {
        day: "Días 4 - 5",
        title: "Relax, Spa & Vuelo de Retorno",
        desc: "Mañana de descanso, compras de recuerdos locales (ron, café y cacao) y traslado privado al aeropuerto para el retorno."
      }
    ],
    included: [
      "Boleto aéreo directo ida y vuelta con maleta de bodega",
      "4 noches en Resort 5 estrellas de primera línea de playa",
      "Régimen Todo Incluido 24/7 (todas las comidas, snacks y bebidas ilimitadas)",
      "Excursión completa en Catamarán a Isla Saona con almuerzo",
      "Traslados privados aeropuerto - resort - aeropuerto",
      "Asistencia al viajero internacional"
    ],
    notIncluded: [
      "Servicios de Spa o masajes en el hotel",
      "Propinas voluntarias al personal"
    ],
    requirements: [
      "Pasaporte vigente al momento de viajar.",
      "Llenado del formulario digital migratorio E-Ticket (te asistimos sin costo)."
    ],
    waMessage: "¡Hola Kanko Travel! 🏝️ Quisiera cotizar el paquete todo incluido a Punta Cana con vuelos y resort 5 estrellas."
  }
];

export const destinationCategories = [
  { id: "todos", label: "Todos", icon: "Globe" },
  { id: "internacionales", label: "Internacionales", icon: "Compass" },
  { id: "nacionales", label: "Nacionales (Venezuela)", icon: "MapPin" },
  { id: "cruceros", label: "Cruceros", icon: "Ship" },
  { id: "fulldays", label: "Full Days", icon: "Sun" },
  { id: "vuelos", label: "Boletos & Visas", icon: "Plane" }
];

export const travelPackages = [
  {
    id: "pkg-japon",
    category: "asia",
    title: "Japón Esencial & Ruta del Té",
    destination: "Tokio, Kioto, Osaka & Nara",
    country: "Japón",
    duration: "10 Días / 9 Noches",
    price: "2,350",
    badge: "DESTACADO VIP",
    flightIncluded: true,
    image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=900&q=80",
    highlights: ["Pase JR Shinkansen ilimitado", "Hotel 4★ con desayuno buffet", "Guía en español bilingüe", "Ceremonia del té en Kioto"],
    description: "Un recorrido fascinante por el corazón tradicional y futurista del país del sol naciente. Viaja a toda velocidad en el tren bala Shinkansen, contempla miles de toriis bermellón en Fushimi Inari, pasea por el bosque de bambú de Arashiyama y participa en una ceremonia del té tradicional guiada en español.",
    itinerary: [
      {
        day: "Días 1 - 3",
        title: "Tokio Futurista, Shibuya & Asakusa",
        desc: "Recepción en el aeropuerto de Haneda/Narita y traslado privado al hotel céntrico. Recorrido por el vibrante cruce de Shibuya, santuario Meiji, barrio tecnológico de Akihabara y templo ancestral Senso-ji en Asakusa."
      },
      {
        day: "Días 4 - 6",
        title: "Tren Bala Shinkansen hacia Kioto & Ceremonia del Té",
        desc: "Embarque en el Shinkansen hacia la antigua capital imperial de Kioto. Visita guiada al Pabellón Dorado Kinkaku-ji, bosque de bambú de Arashiyama y ceremonia privada del té con un maestro certificado."
      },
      {
        day: "Días 7 - 8",
        title: "Santuario Fushimi Inari, Nara & Gastronomía en Osaka",
        desc: "Caminata por los túneles de toriis de Fushimi Inari, encuentro con los ciervos sagrados en el Parque de Nara y traslado a Osaka para una velada gastronómica en Dotonbori probando takoyaki y okonomiyaki."
      },
      {
        day: "Días 9 - 10",
        title: "Castillo de Osaka, Compras & Vuelo de Retorno",
        desc: "Mañana en el histórico Castillo de Osaka, tiempo libre para últimas compras de souvenirs y traslado privado al aeropuerto para el vuelo de regreso."
      }
    ],
    included: [
      "Boleto aéreo internacional ida y vuelta en clase turista con equipaje de bodega",
      "Pase oficial de tren bala JR Shinkansen ilimitado entre ciudades",
      "Hoteles 4 estrellas céntricos seleccionados con desayuno buffet diario",
      "Guías profesionales de habla hispana en todas las excursiones programadas",
      "Ceremonia del té tradicional japonesa en Kioto",
      "Seguro médico internacional integral de viaje con cobertura 24/7",
      "Traslados privados in/out aeropuerto - hotel"
    ],
    notIncluded: [
      "Almuerzos y cenas no descritos expresamente en el cronograma",
      "Gastos de carácter personal, compras y recuerdos",
      "Propinas voluntarias a guías y choferes locales"
    ],
    requirements: [
      "Pasaporte biométrico con vigencia mínima de 6 meses tras la fecha de retorno.",
      "Asesoría migratoria personalizada garantizada por el equipo Kanko Travel.",
      "Póliza de seguro médico internacional (cubierta 100% en el paquete)."
    ],
    waMessage: "¡Hola Kanko Travel! Me gustaría recibir el itinerario detallado y cotización para el paquete 'Japón Esencial & Ruta del Té'."
  },
  {
    id: "pkg-europa",
    category: "europa",
    title: "Joyas de Europa: Madrid, Roma & París",
    destination: "España, Italia y Francia",
    country: "Europa Multidestino",
    duration: "12 Días / 11 Noches",
    price: "1,790",
    badge: "MÁS VENDIDO",
    flightIncluded: true,
    image: "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=900&q=80",
    highlights: ["Vuelo transatlántico incluido", "Visita guiada al Coliseo y Louvre", "Hoteles céntricos con traslados", "Seguro Schengen gratis"],
    description: "La gran odisea europea por las capitales más emblemáticas del arte, la moda y la historia universal. Déjate cautivar por la gastronomía madrileña, los vestigios del Imperio Romano y el romanticismo parisino con hoteles céntricos de primera línea.",
    itinerary: [
      {
        day: "Días 1 - 4",
        title: "Madrid Monumental & Puerta de Alcalá",
        desc: "Llegada al aeropuerto de Barajas, traslado al hotel 4★. Tour guiado por la Plaza Mayor, Puerta del Sol, Palacio Real y visita al Parque del Retiro. Tarde de compras en Gran Vía."
      },
      {
        day: "Días 5 - 8",
        title: "Roma Eterna, Coliseo & Vaticano",
        desc: "Vuelo europeo a Roma. Entrada preferencial sin filas al Coliseo Romano y Foros Imperiales. Visita a la Fontana di Trevi, Plaza España y Basílica de San Pedro en el Vaticano."
      },
      {
        day: "Días 9 - 11",
        title: "París: La Ciudad de la Luz & Museo del Louvre",
        desc: "Llegada a París. Subida a la Torre Eiffel, paseo por los Campos Elíseos, visita al Museo del Louvre con la Mona Lisa y crucero nocturno por el río Sena en Bateaux Parisiens."
      },
      {
        day: "Día 12",
        title: "Desayuno Buffet & Vuelo de Retorno",
        desc: "Desayuno en el hotel, mañana libre para últimos paseos y traslado privado al aeropuerto para el vuelo transatlántico de regreso."
      }
    ],
    included: [
      "Vuelo transatlántico ida y vuelta + vuelos de conexión entre capitales",
      "Hoteles categoría 4★ céntricos con desayunos buffet diarios incluidos",
      "Entradas prioritarias sin filas al Coliseo Romano y Museo del Louvre",
      "Paseo panorámico en barco por el Río Sena en París",
      "Seguro oficial obligatorio Schengen con cobertura de hasta €30.000",
      "Guías expertos en español durante las visitas programadas",
      "Traslados privados aeropuerto - hotel - aeropuerto en todas las ciudades"
    ],
    notIncluded: [
      "Tasas turísticas hoteleras municipales (aprox. 3€ a 6€/noche a abonar en destino)",
      "Comidas y bebidas no especificadas",
      "Propinas voluntarias a guías locales"
    ],
    requirements: [
      "Pasaporte con vigencia mínima de 3 meses después de la salida prevista del espacio Schengen.",
      "Seguro médico internacional Schengen (incluido al 100% en este paquete).",
      "Autorización de viaje ETIAS en caso de ser exigida para la fecha."
    ],
    waMessage: "¡Hola Kanko Travel! Quiero más información sobre el paquete 'Joyas de Europa: Madrid, Roma & París'."
  },
  {
    id: "pkg-bali",
    category: "asia",
    title: "Bali Espiritual & Playas de Lombok",
    destination: "Ubud, Seminyak & Islas Gili",
    country: "Indonesia",
    duration: "8 Días / 7 Noches",
    price: "1,290",
    badge: "TENDENCIA 2026",
    flightIncluded: false,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80",
    highlights: ["Villa privada con piscina", "Visita a terrazas de arroz Tegallalang", "Tour en bote a Islas Gili", "Desayunos flotantes"],
    description: "Una travesía exótica diseñada para el bienestar, la conexión espiritual y el descanso en playas de aguas turquesa. Disfruta de la intimidad de tu propia villa balinesa con piscina privada en la selva de Ubud y atardeceres mágicos en las Islas Gili.",
    itinerary: [
      {
        day: "Días 1 - 3",
        title: "Ubud: Selva Sagrada & Terrazas de Arroz",
        desc: "Llegada al aeropuerto de Denpasar y traslado a villa privada en Ubud con piscina. Recorrido por las terrazas de Tegallalang, columpio balinés, templo Tirta Empul y desayuno flotante."
      },
      {
        day: "Días 4 - 5",
        title: "Islas Gili: Tortugas Marinas & Aguas Cristalinas",
        desc: "Traslado en lancha rápida a Gili Trawangan. Disfruta de una isla sin vehículos a motor, sesión guiada de snorkel nadando con tortugas y atardeceres frente al volcán Rinjani."
      },
      {
        day: "Días 6 - 8",
        title: "Seminyak & Acantilados de Uluwatu",
        desc: "Regreso a la costa de Seminyak. Clubes de playa, compras artesanales, atardecer en el templo sagrado de Uluwatu con danza tradicional Kecak y traslado de salida."
      }
    ],
    included: [
      "7 noches de alojamiento en Villas Privadas seleccionadas con piscina privada",
      "Desayunos diarios incluidos (incluye 1 experiencia de desayuno flotante)",
      "Paseos en lancha rápida ida y vuelta hacia las Islas Gili",
      "Tour de snorkel guiado con equipo para avistamiento de tortugas marinas",
      "Traslados privados en minivan con aire acondicionado y chofer privado",
      "Asistencia y soporte Kanko Travel en español las 24 horas"
    ],
    notIncluded: [
      "Boletos aéreos internacionales (te ofrecemos cotización preferencial)",
      "Visado turístico On Arrival a Indonesia ($35 USD pagaderos en aeropuerto)",
      "Gastos de carácter personal"
    ],
    requirements: [
      "Pasaporte vigente con al menos 6 meses de validez.",
      "Visa On Arrival gestionada en el aeropuerto de entrada (te asesoramos en el paso a paso)."
    ],
    waMessage: "¡Hola Kanko Travel! Deseo cotizar 'Bali Espiritual & Playas de Lombok' para mis próximas vacaciones."
  },
  {
    id: "pkg-curazao",
    category: "caribe",
    title: "Curazao Colors & Diving Resort",
    destination: "Willemstad, Kenepa Grandi & Mambo Beach",
    country: "Curazao",
    duration: "5 Días / 4 Noches",
    price: "680",
    badge: "SOL Y PLAYA",
    flightIncluded: true,
    image: "https://images.unsplash.com/photo-1589782182703-2aaa69037b5b?auto=format&fit=crop&w=900&q=80",
    highlights: ["Boleto aéreo directo", "Hotel resort 4 estrellas", "City tour histórico", "Traslados in/out aeropuerto"],
    description: "Descubre la joya europea del Caribe: las coloridas fachadas coloniales holandesas de Willemstad, aguas turquesas translúcidas de Grote Knip y la animada vida nocturna de Mambo Beach con vuelo directo incluido.",
    itinerary: [
      {
        day: "Día 1",
        title: "Llegada a Willemstad & Bienvenida Caribeña",
        desc: "Vuelo directo, recepción en el aeropuerto Hato y traslado al hotel resort 4 estrellas frente al mar. Tarde libre de piscina y playa."
      },
      {
        day: "Día 2",
        title: "City Tour Histórico & Puente Reina Emma",
        desc: "Caminata guiada por los distritos históricos de Punda y Otrobanda, cruce por el emblemático puente flotante Reina Emma y visita al mercado flotante."
      },
      {
        day: "Día 3",
        title: "Playas Paradisíacas: Kenepa Grandi & Cas Abao",
        desc: "Excursión a las playas más famosas de la isla: aguas cristalinas perfectas para snorkel entre peces multicolores y corales vivos."
      },
      {
        day: "Días 4 - 5",
        title: "Mambo Beach Boulevard & Vuelo de Retorno",
        desc: "Día de compras libres de impuestos en tiendas boutique, tarde en Mambo Beach y traslado al aeropuerto para el vuelo de regreso."
      }
    ],
    included: [
      "Boleto aéreo directo ida y vuelta con equipaje de mano y bodega",
      "4 noches de alojamiento en Hotel Resort 4 estrellas con desayunos incluidos",
      "City Tour histórico guiado por la ciudad colonial de Willemstad",
      "Traslados aeropuerto - hotel - aeropuerto en transporte privado",
      "Asistencia médica de viaje internacional"
    ],
    notIncluded: [
      "Almuerzos y cenas fuera de los desayunos especificados",
      "Deportes acuáticos motorizados o alquiler de equipos de buceo profundo"
    ],
    requirements: [
      "Pasaporte biométrico vigente.",
      "Tarjeta de migración digital ED-Card (llenado guiado por nuestros asesores)."
    ],
    waMessage: "¡Hola Kanko Travel! Por favor envíenme opciones para viajar a Curazao (Curazao Colors & Diving Resort)."
  },
  {
    id: "pkg-madrid",
    category: "europa",
    title: "Madrid Castizo & Toledo Histórico",
    destination: "Madrid, Toledo & Segovia",
    country: "España",
    duration: "7 Días / 6 Noches",
    price: "1,150",
    badge: "CULTURAL",
    flightIncluded: true,
    image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=900&q=80",
    highlights: ["Boleto ida y vuelta directo", "Hotel 4★ en Gran Vía", "Tour de tapas y vino", "Excursión en tren a Toledo"],
    description: "Sumérgete en la vibrante capital española con alojamiento premium en el corazón de Gran Vía. Disfruta de la mejor ruta gastronómica de tapas, tablaos flamencos y excursiones de alta velocidad a las ciudades patrimonio de Toledo y Segovia.",
    itinerary: [
      {
        day: "Días 1 - 2",
        title: "Llegada a Madrid & Corazón de Gran Vía",
        desc: "Vuelo internacional, llegada a Madrid Barajas y traslado al hotel 4★ en Gran Vía. Paseo introductorio por la Plaza Mayor, Mercado de San Miguel y Puerta del Sol."
      },
      {
        day: "Día 3",
        title: "Excursión en Tren de Alta Velocidad a Toledo",
        desc: "Viaje de 30 minutos en AVE a la 'Ciudad de las Tres Culturas'. Recorrido guiado por la Judería, Catedral Primada y mirador del Valle."
      },
      {
        day: "Día 4",
        title: "Segovia: Acueducto Romano & Alcázar de Cuento",
        desc: "Visita al imponente Acueducto romano de Segovia, el Alcázar medieval y almuerzo tradicional probando el cochinillo segoviano."
      },
      {
        day: "Días 5 - 7",
        title: "Ruta de Tapas, Flamenco & Retorno",
        desc: "Día de compras en Serrano, visita a los museos de la Milla de Oro del Arte (Prado / Reina Sofía), noche de tablao flamenco y traslado al aeropuerto para el retorno."
      }
    ],
    included: [
      "Boleto aéreo directo ida y vuelta con equipaje de bodega incluido",
      "6 noches de hotel 4 estrellas céntrico en plena Gran Vía con desayunos buffet",
      "Excursión en tren de alta velocidad a Toledo con guía en español",
      "Tour de degustación de tapas y vinos españoles con guía local",
      "Seguro médico internacional Schengen de hasta €30.000",
      "Traslados aeropuerto - hotel - aeropuerto en servicio privado"
    ],
    notIncluded: [
      "Comidas no descritas en el programa",
      "Tasa turística hotelera de la Comunidad de Madrid si aplicase"
    ],
    requirements: [
      "Pasaporte con vigencia mínima de 3 meses tras la fecha prevista de regreso.",
      "Seguro médico internacional Schengen (incluido en el paquete)."
    ],
    waMessage: "¡Hola Kanko Travel! Quiero detalles del tour Madrid Castizo & Toledo Histórico."
  },
  {
    id: "cruise-caribe-cococay",
    category: "cruceros",
    title: "Crucero Caribe & Bahamas: CocoCay & Cozumel",
    cruiseLine: "Royal Caribbean",
    ship: "Wonder of the Seas",
    destination: "Miami, Perfect Day at CocoCay, Cozumel & Roatán",
    country: "Bahamas & Caribe",
    duration: "8 Días / 7 Noches",
    price: "980",
    badge: "ROYAL CARIBBEAN 5★",
    flightIncluded: false,
    image: "https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1000&q=80",
    highlights: ["Camarote exterior con balcón", "Pensión completa gourmet ilimitada", "Día exclusivo en Perfect Day at CocoCay", "Shows acuáticos y musicales de Broadway"],
    description: "Zarpa desde PortMiami en una aventura inolvidable con Royal Caribbean. Disfruta de parques acuáticos en cubierta, pista de patinaje sobre hielo, gastronomía de autor y la experiencia privada de Perfect Day at CocoCay en las Bahamas con asesoría de viaje integral.",
    itinerary: [
      {
        day: "Día 1",
        title: "Embarque en PortMiami & Fiesta de Zarpe",
        desc: "Llegada al puerto de Miami, check-in prioritario, asignación de camarote con balcón y fiesta de bienvenida en cubierta durante el zarpe al atardecer."
      },
      {
        day: "Día 2",
        title: "Perfect Day at CocoCay (Bahamas)",
        desc: "Día completo en la isla privada de Royal Caribbean: piscina de agua dulce más grande del Caribe, parque acuático Thrill Waterpark y almuerzo buffet playero."
      },
      {
        day: "Día 3",
        title: "Día de Navegación en Alta Mar",
        desc: "Disfruta de las atracciones a bordo: simulador de surf FlowRider, tirolesa de 9 cubiertas de altura, spa Vitality y noche de gala con el Capitán."
      },
      {
        day: "Día 4",
        title: "Cozumel (México)",
        desc: "Arribo a la isla mexicana: playas de arena blanca, ruinas mayas de San Gervasio o sesión de snorkel en los arrecifes de Palancar."
      },
      {
        day: "Día 5",
        title: "Roatán (Honduras)",
        desc: "Escala en el paraíso de arrecifes de Roatán: santuario de monos y perezosos, aguas cristalinas de West Bay y gastronomía caribeña."
      },
      {
        day: "Día 6",
        title: "Costa Maya (México)",
        desc: "Visita a las pirámides de Chacchoben o relajación en clubes de playa con cenotes y manglares vírgenes."
      },
      {
        day: "Día 7",
        title: "Navegación & Espectáculo Final de Broadway",
        desc: "Día de relax en el Solarium para adultos, cena gourmet en restaurante principal y función estelar del musical de Broadway en el Teatro Principal."
      },
      {
        day: "Día 8",
        title: "Retorno a Miami & Desembarque",
        desc: "Desayuno buffet final con vista a la bahía de Biscayne y desembarque en PortMiami."
      }
    ],
    included: [
      "7 noches a bordo en camarote seleccionado (opciones con balcón vista al mar)",
      "Pensión completa gastronómica 24 horas (restaurante principal, Windjammer buffet y snacks)",
      "Acceso ilimitado a espectáculos teatrales, AquaTheater, pista de hielo y comedia",
      "Piscinas, jacuzzis, parque acuático infantil y áreas solo para adultos",
      "Seguro médico internacional con asistencia médica a bordo",
      "Tasas portuarias e impuestos de navegación incluidos"
    ],
    notIncluded: [
      "Vuelos hacia/desde Miami (te los cotizamos con tarifa preferencial)",
      "Propinas automáticas de naviera a bordo (aprox. $16 USD/noche por pasajero)",
      "Restaurantes de especialidad de autor y bebidas alcohólicas premium"
    ],
    requirements: [
      "Pasaporte vigente con un mínimo de 6 meses tras la fecha de desembarque.",
      "Visa americana de turismo (B1/B2) vigente.",
      "Póliza de seguro internacional (incluida en el paquete Kanko)."
    ],
    waMessage: "¡Hola Kanko Travel! 🚢 Deseo cotizar el Crucero Caribe Legendario: Bahamas & CocoCay (Royal Caribbean). ¿Cuáles son las fechas disponibles?"
  },
  {
    id: "cruise-mediterraneo-islas-griegas",
    category: "cruceros",
    title: "Crucero Mediterráneo & Islas Griegas",
    cruiseLine: "MSC Cruceros",
    ship: "MSC World Europa",
    destination: "Atenas, Santorini, Mykonos, Creta & Split",
    country: "Grecia, Italia & Croacia",
    duration: "9 Días / 8 Noches",
    price: "1,450",
    badge: "MSC CRUCEROS VIP",
    flightIncluded: false,
    image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1000&q=80",
    highlights: ["Atardeceres en Oia (Santorini)", "Vida nocturna en Mykonos", "Palacio de Diocleciano en Split", "Gastronomía italiana y mediterránea gourmet"],
    description: "Una travesía monumental por el mar Egeo y Adriático. Admira las cúpulas azules de Santorini, las playas doradas de Mykonos y las murallas medievales de Croacia con la sofisticación y el confort europeo de MSC Cruceros.",
    itinerary: [
      {
        day: "Día 1",
        title: "Embarque en El Pireo (Atenas)",
        desc: "Llegada al histórico puerto de Atenas, bienvenida a bordo con cóctel de bienvenida y zarpe nocturno hacia el mar Egeo."
      },
      {
        day: "Día 2",
        title: "Santorini: Cúpulas Azules & Acantilados",
        desc: "Fondeo en la caldera volcánica de Santorini. Excursión a Fira y las famosas casas blancas con cúpulas azules de Oia al atardecer."
      },
      {
        day: "Día 3",
        title: "Mykonos: Molinos de Viento & Little Venice",
        desc: "Día en la isla más cosmopolita de Grecia: paseo por los molinos de viento de Chora, laberinto de callejuelas encaladas y cafés sobre el agua."
      },
      {
        day: "Día 4",
        title: "Heraclión (Creta) & Palacio de Cnosos",
        desc: "Cuna de la civilización minoica: visita al mítico palacio del Laberinto del Minotauro y playas de Creta."
      },
      {
        day: "Día 5",
        title: "Navegación por el Mar Jónico",
        desc: "Día de relax en alta mar: piscinas infinitas, spa balinés Aurea, boutiques de lujo y degustación de vinos italianos."
      },
      {
        day: "Día 6",
        title: "Kotor (Montenegro)",
        desc: "Navegación espectacular por la bahía tipo fiordo más meridional de Europa y visita al casco antiguo amurallado de Kotor."
      },
      {
        day: "Día 7",
        title: "Split (Croacia)",
        desc: "Exploración del Palacio Romano de Diocleciano patrimonio de la UNESCO, cafés del paseo marítimo Riva y mercados locales."
      },
      {
        day: "Día 8 - 9",
        title: "Venecia/Trieste & Desembarque",
        desc: "Llegada al norte del Adriático, última noche de gala y desembarque para conectar con vuelos o extensión terrestre."
      }
    ],
    included: [
      "8 noches de crucero de lujo en cabina seleccionada",
      "Régimen de pensión completa con cocina mediterránea e internacional",
      "Espectáculos circenses y musicales diarios estilo Cirque du Soleil",
      "Seguro médico de viaje con cobertura Schengen y asistencia médica marítima",
      "Tasas portuarias completas"
    ],
    notIncluded: [
      "Boletos aéreos de conexión a Europa (asesoría Kanko con tarifas de grupo)",
      "Excursiones terrestres opcionales guiadas",
      "Cuota de servicio de hotel a bordo (propinas naviera)"
    ],
    requirements: [
      "Pasaporte vigente (mín. 3 meses tras la salida de Europa).",
      "Seguro médico internacional Schengen (incluido en este paquete).",
      "Permiso ETIAS si aplica a la fecha del viaje."
    ],
    waMessage: "¡Hola Kanko Travel! 🏛️ Me interesa cotizar el Crucero Mediterráneo & Islas Griegas (MSC). ¿Tienen opciones para luna de miel o vacaciones familiares?"
  },
  {
    id: "cruise-fiordos-noruega",
    category: "cruceros",
    title: "Crucero Fiordos Noruegos & Glaciares",
    cruiseLine: "Celebrity Cruises",
    ship: "Celebrity Apex",
    destination: "Copenhague, Geirangerfjord, Flåm & Bergen",
    country: "Noruega & Dinamarca",
    duration: "8 Días / 7 Noches",
    price: "1,620",
    badge: "PAISAJES NÓRDICOS",
    flightIncluded: false,
    image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1000&q=80",
    highlights: ["Geirangerfjord patrimonio UNESCO", "Tren panorámico de Flåm", "Muelle hanseático de Bergen", "Plataforma voladiza sobre el mar"],
    description: "Una de las rutas marítimas más impactantes del planeta. Navega entre cascadas que caen de paredes verticales de más de mil metros, glaciares milenarios y aldeas nórdicas de cuento de hadas a bordo del moderno Celebrity Apex.",
    itinerary: [
      {
        day: "Día 1",
        title: "Embarque en Copenhague (Dinamarca)",
        desc: "Embarque en la capital danesa, recorrido por el barco de diseño vanguardista y salida por los estrechos escandinavos."
      },
      {
        day: "Día 2",
        title: "Navegación Panorámica en el Mar del Norte",
        desc: "Vistas infinitas desde la plataforma móvil Magic Carpet suspendida sobre el mar, conferencias de biólogos marinos y cena Michelin."
      },
      {
        day: "Día 3",
        title: "Geirangerfjord: Las Cascadas de las Siete Hermanas",
        desc: "Ingreso al fiordo Geiranger patrimonio UNESCO: paredes escarpadas, cascadas estruendosas y mirador de Flydalsjuvet."
      },
      {
        day: "Día 4",
        title: "Flåm & el Famoso Tren Flåmsbana",
        desc: "Parada en el fiordo Aurlandsfjord y excursión opcional en el tren de montaña más empinado y bello del mundo."
      },
      {
        day: "Día 5",
        title: "Bergen: Ciudad de los Fiordos & Muelle Hanseático",
        desc: "Visita al barrio medieval de Bryggen con casas de madera de colores, funicular Fløibanen y mercado de pescado fresco."
      },
      {
        day: "Día 6",
        title: "Stavanger & Mirador de Preikestolen (Púlpito)",
        desc: "Navegación frente al Lysefjord y vistas a la colosal roca del Púlpito (Preikestolen)."
      },
      {
        day: "Día 7 - 8",
        title: "Regreso a Copenhague & Fin del Crucero",
        desc: "Día de navegación, cena de clausura y desembarque en Copenhague."
      }
    ],
    included: [
      "7 noches a bordo en camarote Infinite Veranda de lujo",
      "Pensión completa gastronómica en 4 restaurantes principales de autor",
      "Acceso a The Grand Plaza, Magic Carpet y The Rooftop Garden",
      "Seguro médico internacional con asistencia integral",
      "Tasas portuarias completas e impuestos marítimos"
    ],
    notIncluded: [
      "Vuelos internacionales de conexión",
      "Excursión en el tren de Flåm (se puede reservar anticipadamente)",
      "Propinas a bordo"
    ],
    requirements: [
      "Pasaporte con al menos 3 meses de vigencia.",
      "Seguro médico internacional Schengen (incluido al 100%)."
    ],
    waMessage: "¡Hola Kanko Travel! 🏔️ Quisiera cotizar el Crucero por los Fiordos Noruegos & Glaciares. ¿Cuáles son las fechas para este verano?"
  }
];

export const internationalPackages = travelPackages.filter(p => p.category !== 'cruceros');

export const nationalPackages = [
  {
    id: "pkg-roques",
    category: "nacionales",
    title: "Los Roques: Cayo de Agua & Madrisquí",
    destination: "Gran Roque, Francisquí & Cayo de Agua",
    country: "Venezuela",
    duration: "4 Días / 3 Noches",
    price: "590",
    badge: "CARIBE SUPREMO VIP",
    flightIncluded: true,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    highlights: ["Vuelo chárter ida y vuelta", "Posada VIP con pensión completa", "Paseos diarios en lancha a cayos", "Hielo, sombrillas y snack en playa"],
    description: "El archipiélago más exclusivo del Caribe venezolano. Playas de arena blanca impalpable, aguas en degradé turquesa y esmeralda, gastronomía marina fresca y atención de primera categoría en posadas con encanto.",
    itinerary: [
      {
        day: "Día 1",
        title: "Vuelo Chárter Panorámico & Cayo Madrisquí",
        desc: "Vuelo de 35 minutos desde Maiquetía con vistas aéreas espectaculares de los atolones. Recepción en pista, check-in en posada VIP, almuerzo y salida a Cayo Madrisquí."
      },
      {
        day: "Día 2",
        title: "Cayo de Agua: La Famosa Lengua de Arena",
        desc: "Paseo en lancha rápida hacia la icónica lengua de arena de Cayo de Agua. Incluye montaje de sombrillas, sillas, cava con hielo, bebidas y lunch box gourmet."
      },
      {
        day: "Día 3",
        title: "Francisquí & Piscina Natural de Snorkel",
        desc: "Día en Cayo Francisquí visitando la piscina natural con abundante vida marina. Atardecer en el histórico faro holandés del Gran Roque."
      },
      {
        day: "Día 4",
        title: "Desayuno Isleño & Retorno a Maiquetía",
        desc: "Desayuno tradicional con empanadas de cazón y jugos naturales. Vuelo de retorno a Maiquetía."
      }
    ],
    included: [
      "Boleto aéreo chárter Maiquetía - Los Roques - Maiquetía",
      "3 noches de alojamiento en Posada VIP con pensión completa (desayunos, cavas para la playa y cenas gourmet)",
      "Paseos diarios en lancha rápida a los cayos descritos",
      "Servicio de playa: sombrillas, sillas, cava con hielo y refrescos",
      "Atención exclusiva de los anfitriones de la posada"
    ],
    notIncluded: [
      "Entrada al Parque Nacional Archipiélago Los Roques (tasa INPARQUES)",
      "Consumos no especificados en el menú de la posada"
    ],
    requirements: [
      "Cédula de identidad laminada (para venezolanos) o pasaporte vigente (extranjeros)."
    ],
    waMessage: "¡Hola Kanko Travel! 🏝️ Me interesa el paquete VIP para Los Roques (4 Días / 3 Noches). ¿Cuáles son las fechas disponibles?"
  },
  {
    id: "pkg-canaima",
    category: "nacionales",
    title: "Canaima & Expedición al Salto Ángel",
    destination: "Laguna de Canaima, Salto El Sapo & Kerepakupai Vená",
    country: "Venezuela",
    duration: "4 Días / 3 Noches",
    price: "720",
    badge: "EXPEDICIÓN VIP",
    flightIncluded: true,
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80",
    highlights: ["Vuelo chárter directo a Canaima", "Campamento ecolodge VIP frente a la laguna", "Excursión en curiara al Salto Ángel", "Paso bajo el Salto El Sapo"],
    description: "Una de las maravillas naturales más imponentes de la humanidad. Adéntrate en el Parque Nacional Canaima, navega los ríos Carrao y Churún entre tepuyes milenarios y contempla la caída de agua más alta del mundo con hospedaje de primer nivel y guías certificados.",
    itinerary: [
      {
        day: "Día 1",
        title: "Vuelo Panorámico & Laguna de Canaima",
        desc: "Vuelo chárter directo a Canaima. Recepción en pista, traslado al campamento ecolodge VIP. Navegación en curiara por la laguna y caminata detrás de la impresionante cortina de agua del Salto El Sapo."
      },
      {
        day: "Día 2",
        title: "Navegación al Cañón del Diablo & Pie del Salto Ángel",
        desc: "Zarpe temprano en curiara motorizada por los ríos Carrao y Churún flanqueados por inmensos tepuyes. Caminata por la selva húmeda hasta el mirador Laime frente a la caída libre del Salto Ángel."
      },
      {
        day: "Día 3",
        title: "Pozo Azul, Playa Roja & Cultura Pemón",
        desc: "Baño en piscinas naturales de aguas minerales, retorno al campamento, almuerzo tradicional de pollo en vara y velada cultural con la comunidad pemón."
      },
      {
        day: "Día 4",
        title: "Desayuno Selvático & Vuelo de Retorno",
        desc: "Desayuno en el ecolodge con vista a los saltos de la laguna. Traslado a la pista y vuelo de regreso a Maiquetía/Puerto Ordaz."
      }
    ],
    included: [
      "Boleto aéreo ida y vuelta en vuelo chárter directo a Canaima",
      "3 noches en Campamento Ecolodge VIP seleccionado",
      "Pensión completa: todas las comidas, snacks y bebidas durante las excursiones",
      "Excursión guiada en curiara al Salto Ángel con guías locales certificados",
      "Paseo al Salto El Sapo y navegación por la Laguna de Canaima",
      "Asistencia integral de viaje Kanko"
    ],
    notIncluded: [
      "Tasa de entrada al Parque Nacional Canaima (INPARQUES)",
      "Sobrevuelo en avioneta al Salto Ángel (opcional adicional)",
      "Bebidas alcohólicas"
    ],
    requirements: [
      "Cédula de identidad laminada o pasaporte.",
      "Certificado de vacuna contra la fiebre amarilla.",
      "Ropa fresca, impermeable liviano y calzado acuático."
    ],
    waMessage: "¡Hola Kanko Travel! 🌿 Quiero cotizar el paquete VIP a Canaima y expedición al Salto Ángel. ¿Tienen fechas para el próximo mes?"
  },
  {
    id: "pkg-margarita",
    category: "nacionales",
    title: "Isla de Margarita & Coche All Inclusive",
    destination: "Playa El Agua, Pampatar & Coche",
    country: "Venezuela",
    duration: "5 Días / 4 Noches",
    price: "430",
    badge: "SOL & PLAYA VENEZUELA",
    flightIncluded: true,
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80",
    highlights: ["Boleto aéreo Maiquetía - Porlamar directo", "Hotel resort 4★ frente al mar", "Full day en catamarán a Isla de Coche", "Régimen Todo Incluido de comidas y bebidas"],
    description: "Disfruta de la Perla del Caribe con vuelos incluidos, resorts con piscinas panorámicas, gastronomía ilimitada en la playa y una excursión VIP en catamarán con barra libre a las tranquilas aguas de Isla de Coche.",
    itinerary: [
      {
        day: "Día 1",
        title: "Vuelo a Porlamar & Check-in All Inclusive",
        desc: "Vuelo directo, traslado privado al resort en Playa El Agua o Pampatar y cóctel de bienvenida con acceso a restaurantes."
      },
      {
        day: "Día 2",
        title: "Relax en Playa & Piscinas del Resort",
        desc: "Disfruta de actividades recreativas, deportes de playa y gastronomía marina frente al mar caribeño."
      },
      {
        day: "Día 3",
        title: "Paseo VIP en Catamarán a Isla de Coche",
        desc: "Zarpe desde Playa El Yaque hacia Isla de Coche. Música a bordo, animación, barra abierta, almuerzo buffet playero y tiempo para motos de agua."
      },
      {
        day: "Día 4",
        title: "Ruta Histórica de Pampatar & Compras",
        desc: "Visita al Castillo San Carlos de Borromeo, Faro de Pampatar y centros comerciales libres de impuestos."
      },
      {
        day: "Día 5",
        title: "Mañana de Playa & Retorno",
        desc: "Desayuno buffet, últimas fotos en la playa y traslado al aeropuerto de Santiago Mariño para el vuelo de regreso."
      }
    ],
    included: [
      "Boleto aéreo directo ida y vuelta con maleta de bodega",
      "4 noches en Resort de playa en régimen Todo Incluido",
      "Excursión en Catamarán a Isla de Coche con almuerzo y animación",
      "Traslados privados aeropuerto - hotel - aeropuerto",
      "Asistencia al viajero"
    ],
    notIncluded: [
      "Deportes a motor acuáticos en Isla de Coche",
      "Consumos no especificados"
    ],
    requirements: [
      "Cédula de identidad laminada vigente (o pasaporte para extranjeros)."
    ],
    waMessage: "¡Hola Kanko Travel! 🏖️ Me gustaría cotizar el paquete Todo Incluido a Margarita con paseo a Isla de Coche."
  },
  {
    id: "pkg-merida",
    category: "nacionales",
    title: "Mérida Mágica, Teleférico Mukumbarí & Páramo",
    destination: "Mérida, Pico Espejo, Mucuchíes & Laguna de Mucubají",
    country: "Venezuela",
    duration: "5 Días / 4 Noches",
    price: "390",
    badge: "MONTAÑA & TRADICIÓN",
    flightIncluded: true,
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
    highlights: ["Vuelo directo a El Vigía con traslados", "Ascenso en el Teleférico Mukumbarí", "Paseo a caballo en Laguna de Mucubají", "Posadas andinas coloniales con chimenea"],
    description: "Siente el frío y la mística de los Andes venezolanos. Sube en el teleférico más alto y largo del mundo hasta Pico Espejo, recorre pueblos de arquitectura colonial con frailejones y degusta la tradicional gastronomía andina.",
    itinerary: [
      {
        day: "Día 1",
        title: "Llegada a los Andes & Alojamiento Colonial",
        desc: "Vuelo directo a El Vigía, ascenso panorámico por la cordillera y check-in en posada colonial con chimenea en Mérida."
      },
      {
        day: "Día 2",
        title: "Ascenso en el Teleférico Mukumbarí",
        desc: "Subida a través de las 5 estaciones del teleférico hasta la estación Pico Espejo a 4.765 msnm con vistas de la Sierra Nevada."
      },
      {
        day: "Día 3",
        title: "Excursión al Páramo & Laguna de Mucubají",
        desc: "Ruta por San Rafael de Mucuchíes, Capilla de Juan Félix Sánchez, Monumento al Perro Nevado y caminata/cabalgata en la Laguna de Mucubají."
      },
      {
        day: "Día 4",
        title: "Pueblos del Sur & Heladería Tradicional",
        desc: "Recorrido por pueblitos andinos, degustación de trucha fresca, pastelitos andinos, dulces abrillantados y visita a miradores."
      },
      {
        day: "Día 5",
        title: "Desayuno Andino & Retorno",
        desc: "Desayuno con arepas andinas y chocolate caliente de páramo, traslado al aeropuerto de El Vigía para vuelo de regreso."
      }
    ],
    included: [
      "Boleto aéreo directo ida y vuelta Maiquetía - El Vigía - Maiquetía",
      "4 noches en Posada Colonial seleccionada con desayunos andinos diarios",
      "Entradas y pase prioritario al Teleférico Mukumbarí",
      "Excursión completa en van ejecutiva al Páramo de Mucubají",
      "Traslados terrestres aeropuerto - Mérida - aeropuerto con chofer guía"
    ],
    notIncluded: [
      "Almuerzos y cenas (te recomendamos los mejores restaurantes típicos)",
      "Paseos a caballo en Mucubají (opcionales)"
    ],
    requirements: [
      "Cédula de identidad laminada.",
      "Ropa térmica adecuada para bajas temperaturas (hasta 0°C en Pico Espejo y Páramo)."
    ],
    waMessage: "¡Hola Kanko Travel! 🏔️ Deseo cotizar el paquete de Mérida Mágica y Teleférico Mukumbarí."
  }
];

export const cruisesList = travelPackages.filter(p => p.category === 'cruceros');

export const fullDaysList = [
  {
    id: "fd-morrocoy",
    title: "Morrocoy VIP: Cayo Sombrero & Playuela",
    price: "$45",
    perPerson: "por persona",
    duration: "1 Día Completo",
    country: "Venezuela",
    destination: "Parque Nacional Morrocoy, Falcón",
    badge: "AVENTURA DE PLAYA",
    hasFinancing: false,
    image: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=800&q=80",
    includes: [
      "Transporte ejecutivo ida y vuelta con aire acondicionado",
      "Traslado marítimo en lancha rápida a Cayo Sombrero",
      "Almuerzo playero con pescado fresco o pollo",
      "Hidratación continua (agua mineral, hielo y refresco)",
      "Atención personalizada y fotografías grupales"
    ],
    description: "Una jornada completa de sol, aguas cristalinas y desconexión en los cayos más cotizados de Morrocoy con salida directa desde Caracas/Valencia.",
    itinerary: [
      {
        day: "Madrugada",
        title: "Salida en Transporte Ejecutivo",
        desc: "Punto de encuentro y salida en unidades ejecutivas con aire acondicionado y música agradable hacia Chichiriviche/Tucacas."
      },
      {
        day: "Mañana",
        title: "Embarque en Lancha & Cayo Sombrero",
        desc: "Llegada al muelle, zarpe en lancha deportiva rápida hacia Cayo Sombrero. Instalación de sombrillas e hidratación."
      },
      {
        day: "Tarde",
        title: "Almuerzo Playero & Retorno",
        desc: "Almuerzo servido frente al mar (pescado fresco o pollo), baño de playa, retorno al muelle y regreso a la ciudad de origen."
      }
    ],
    included: [
      "Transporte terrestre ejecutivo con A/C ida y vuelta",
      "Traslado marítimo en lancha rápida con chalecos salvavidas",
      "Almuerzo playero completo",
      "Hidratación continua durante toda la jornada",
      "Guías de grupo y fotos de recuerdo"
    ],
    notIncluded: [
      "Bebidas alcohólicas (puedes llevar tu cava personal)",
      "Alquiler de toldos adicionales si se requieren"
    ],
    requirements: [
      "Ropa playera cómoda, toalla, protector solar y cédula de identidad laminada."
    ],
    waMessage: "¡Hola Kanko Travel! 🌊 Quiero reservar cupos para el Full Day Morrocoy VIP (Cayo Sombrero). ¿Cuál es la próxima fecha?"
  },
  {
    id: "fd-isla-larga",
    title: "Isla Larga: Aguas Cristalinas & Barco Hundido",
    price: "$40",
    perPerson: "por persona",
    duration: "1 Día Completo",
    country: "Venezuela",
    destination: "Parque Nacional San Esteban, Carabobo",
    badge: "SNORKEL & AVENTURA",
    hasFinancing: false,
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
    includes: [
      "Traslado terrestre privado desde Caracas/Valencia",
      "Lancha ida y vuelta a Isla Larga (Parque San Esteban)",
      "Almuerzo playero completo",
      "Snorkeling guiado en el barco hundido Sesostris",
      "Guías y botiquín de primeros auxilios"
    ],
    description: "Aguas completamente mansas tipo piscina y una asombrosa fauna marina alrededor del mítico barco alemán Sesostris hundido en los años 40.",
    itinerary: [
      {
        day: "Mañana",
        title: "Zarpe desde Quizandal",
        desc: "Traslado en transporte ejecutivo hasta la bahía de Quizandal y embarque en lanchas autorizadas hacia Isla Larga."
      },
      {
        day: "Mediodía",
        title: "Snorkel en el Barco Hundido & Almuerzo",
        desc: "Sesión de snorkel entre corales y peces loros en el pecio del barco Sesostris, seguido del tradicional almuerzo playero."
      },
      {
        day: "Atardecer",
        title: "Regreso Cómodo",
        desc: "Zarpe de retorno al muelle y viaje de vuelta en nuestras unidades climatizadas."
      }
    ],
    included: [
      "Transporte ida y vuelta climatizado",
      "Lancha rápida autorizada por INPARQUES",
      "Almuerzo playero con tostones y ensalada",
      "Guía certificado y botiquín de primeros auxilios"
    ],
    notIncluded: [
      "Equipo de careta y snorkel personal (disponible en alquiler)",
      "Gastos extras personales"
    ],
    requirements: [
      "Cédula de identidad, calzado playero y traje de baño."
    ],
    waMessage: "¡Hola Kanko Travel! 🐠 Deseo reservar para el Full Day Isla Larga. ¿Tienen salidas este fin de semana?"
  },
  {
    id: "fd-colonia-tovar",
    title: "Colonia Tovar: Fresas, Cerveza & Ruta del Café",
    price: "$35",
    perPerson: "por persona",
    duration: "1 Día Completo",
    country: "Venezuela",
    destination: "Colonia Tovar, Aragua",
    badge: "MONTAÑA & CULTURA",
    hasFinancing: false,
    image: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80",
    includes: [
      "Transporte turístico panorámico ida y vuelta",
      "Tour guiado por el casco colonial y museo histórico",
      "Degustación de cervezas artesanales y fresas con crema",
      "Visita a fábrica de chocolate artesanal y miradores",
      "Tiempo libre para compras y fotos"
    ],
    description: "Un pedacito de la Selva Negra alemana en las montañas aragüeñas: arquitectura tirolesa, clima fresco de neblina, gastronomía europea y dulces tradicionales.",
    itinerary: [
      {
        day: "Mañana",
        title: "Ascenso a la Montaña & Centro Histórico",
        desc: "Viaje panorámico, llegada a la Colonia Tovar, visita guiada a la Iglesia San Martín de Tours y museo histórico."
      },
      {
        day: "Tarde",
        title: "Degustaciones & Fábrica de Chocolate",
        desc: "Visita a cervecería artesanal local, cata de fresas con crema y recorrido por chocolatería con tiempo libre para compras."
      },
      {
        day: "Cierre",
        title: "Mirador Panorámico & Retorno",
        desc: "Parada para fotografías en el mirador de la cordillera y retorno a la ciudad."
      }
    ],
    included: [
      "Transporte turístico panorámico ida y vuelta",
      "Tour guiado por anfitrión de la zona",
      "Degustación de cervezas artesanales y fresas con crema",
      "Póliza de accidentes personales en viaje"
    ],
    notIncluded: [
      "Almuerzo en restaurante (tiempo libre para elegir lugar)",
      "Compras personales"
    ],
    requirements: [
      "Ropa abrigada para clima de montaña y calzado cómodo para caminar."
    ],
    waMessage: "¡Hola Kanko Travel! 🍓 Quiero reservar para el Full Day a la Colonia Tovar. ¿Cuáles son los puntos de partida?"
  }
];

export const kankoFeatures = [
  {
    icon: "Compass",
    title: "Especialistas en Rutas Mundiales",
    description: "Dominamos itinerarios hacia Asia (Japón, Bali, Tailandia), Europa y el Caribe con proveedores directos y tarifas preferenciales."
  },
  {
    icon: "CreditCard",
    title: "Reserva Flexible en Cuotas",
    description: "Congela tu paquete con solo un 30% inicial y abona pagos mensuales cómodos y sin intereses hasta 15 días antes de tu vuelo."
  },
  {
    icon: "ShieldCheck",
    title: "Seguro y Asistencia al Viajero",
    description: "Cobertura médica internacional integral, asistencia por equipaje y requisitos consulares (100% aprobatorio para visa Schengen)."
  },
  {
    icon: "Headphones",
    title: "Asesoría Humana 24/7",
    description: "Un asesor dedicado te acompañará antes, durante y después de tu viaje por WhatsApp ante cualquier inquietud o cambio de vuelo."
  }
];

export const paymentMethods = [
  {
    name: "Zelle",
    badge: "Recomendado USD",
    description: "Transferencias directas y seguras sin comisiones adicionales.",
    icon: "DollarSign"
  },
  {
    name: "Pago Móvil / Transferencia",
    badge: "Moneda Nacional",
    description: "Tasa oficial del Banco Central de Venezuela (BCV) del día.",
    icon: "Smartphone"
  },
  {
    name: "Binance Pay / Cripto",
    badge: "USDT / Sin Comisiones",
    description: "Pago instantáneo y sin fricciones mediante Binance ID o QR.",
    icon: "Cpu"
  },
  {
    name: "Efectivo USD / EUR",
    badge: "Atención en Oficina",
    description: "Recepción de efectivo en oficina comercial o entrega acordada.",
    icon: "Wallet"
  },
  {
    name: "Tarjetas Internacionales",
    badge: "Visa / Mastercard",
    description: "Link de pago seguro para tarjetas de crédito y débito del exterior.",
    icon: "CreditCard"
  }
];

export const aboutKanko = {
  title: "Sobre Kanko Travel (観光)",
  mission: "En Kanko Travel creemos que viajar no es solo trasladarse de un punto a otro; es una transformación personal. Inspirados en la filosofía japonesa de la hospitalidad y la atención minuciosa al detalle, diseñamos travesías memorables con acompañamiento de principio a fin.",
  pillars: [
    { title: "Atención Honesta", desc: "Sin costos ocultos ni letras pequeñas en tus contratos y reservas." },
    { title: "Respaldo Certificado", desc: "Alianzas formales con aerolíneas, cadenas hoteleras y operadores locales de primer nivel." },
    { title: "Flexibilidad Total", desc: "Planes a la medida para viajeros solitarios, parejas, familias y grupos corporativos." }
  ]
};

export const travelInsuranceInfo = {
  title: "Seguro de Viaje & Asistencia Médica Internacional",
  subtitle: "Tu tranquilidad en cualquier rincón del mundo",
  coverage: [
    "Asistencia médica por accidentes o enfermedad hasta $100,000 USD",
    "Cobertura COVID-19 y telemedicina 24/7 en español",
    "Compensación por demora o pérdida de equipaje",
    "Repatriación médica y sanitaria internacional",
    "Certificado de seguro oficial válido para visado Schengen y requisitos migratorios"
  ],
  waMessage: "¡Hola Kanko Travel! 🛡️ Me gustaría cotizar un Seguro de Viaje y Asistencia Internacional para mis próximas fechas de viaje."
};
