// Dummy data for marketplace template

export interface Taller {
  id: string;
  nombre: string;
  foto: string;
  direccion: string;
  lat: number;
  lng: number;
  whatsapp: string;
  calendarioUrl: string;
  googleRating: number;
  googleReviewsCount: number;
  servicios: string[];
  horario: string;
  descripcionCorta: string;
  topReviews: {
    author: string;
    rating: number;
    text: string;
  }[];
}

export interface Zona {
  slug: string;
  nombre: string;
  descripcion: string;
  comuna: string;
  region: string;
  latCentro: number;
  lngCentro: number;
  imagen: string;
  talleresCount: number;
  promedioRating: number;
}

export interface Servicio {
  slug: string;
  nombre: string;
  count: number;
  descripcion?: string;
  imagen?: string;
}

// All zones with images
export const zonasCompletas: Zona[] = [
  {
    slug: "las-condes",
    nombre: "Las Condes",
    descripcion: "Las Condes es una de las comunas más importantes del sector oriente de Santiago, conocida por su alta calidad de servicios automotrices. Aquí encontrarás talleres especializados en vehículos de alta gama, con técnicos certificados y equipamiento de última generación. La zona cuenta con fácil acceso desde Av. Apoquindo, Av. Las Condes y la autopista Costanera Norte.",
    comuna: "Las Condes",
    region: "Metropolitana",
    latCentro: -33.4103,
    lngCentro: -70.5673,
    imagen: "https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=800&h=400&fit=crop",
    talleresCount: 15,
    promedioRating: 4.6,
  },
  {
    slug: "providencia",
    nombre: "Providencia",
    descripcion: "Providencia es el corazón comercial de Santiago, con excelente conectividad y acceso al metro. Encontrarás talleres de alta calidad con atención personalizada y servicios rápidos para ejecutivos que necesitan su auto listo cuanto antes.",
    comuna: "Providencia",
    region: "Metropolitana",
    latCentro: -33.4285,
    lngCentro: -70.6103,
    imagen: "https://images.unsplash.com/photo-1599946347371-68eb71b16afc?w=800&h=400&fit=crop",
    talleresCount: 18,
    promedioRating: 4.5,
  },
  {
    slug: "vitacura",
    nombre: "Vitacura",
    descripcion: "Vitacura es reconocida por sus servicios de lujo. Los talleres de esta zona se especializan en vehículos premium, importados y deportivos, con instalaciones de primer nivel y atención VIP.",
    comuna: "Vitacura",
    region: "Metropolitana",
    latCentro: -33.3973,
    lngCentro: -70.5851,
    imagen: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=400&fit=crop",
    talleresCount: 12,
    promedioRating: 4.7,
  },
  {
    slug: "nunoa",
    nombre: "Ñuñoa",
    descripcion: "Ñuñoa combina tradición y modernidad. Sus talleres ofrecen excelente relación precio-calidad, con mecánicos de experiencia y un trato familiar que ha mantenido clientes por generaciones.",
    comuna: "Ñuñoa",
    region: "Metropolitana",
    latCentro: -33.4579,
    lngCentro: -70.5997,
    imagen: "https://images.unsplash.com/photo-1571607388263-1044f9ea01dd?w=800&h=400&fit=crop",
    talleresCount: 22,
    promedioRating: 4.3,
  },
  {
    slug: "santiago-centro",
    nombre: "Santiago Centro",
    descripcion: "El centro de Santiago cuenta con la mayor concentración de talleres de la ciudad. Aquí encontrarás opciones para todos los presupuestos, desde talleres económicos hasta servicios especializados.",
    comuna: "Santiago",
    region: "Metropolitana",
    latCentro: -33.4489,
    lngCentro: -70.6693,
    imagen: "https://images.unsplash.com/photo-1598135753163-6167c1a1ad65?w=800&h=400&fit=crop",
    talleresCount: 35,
    promedioRating: 4.1,
  },
  {
    slug: "maipu",
    nombre: "Maipú",
    descripcion: "Maipú es la comuna más poblada de Chile, con una amplia oferta de talleres para todas las necesidades. Encontrarás servicios accesibles, rápidos y con buena disponibilidad de horarios.",
    comuna: "Maipú",
    region: "Metropolitana",
    latCentro: -33.5115,
    lngCentro: -70.7577,
    imagen: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=400&fit=crop",
    talleresCount: 28,
    promedioRating: 4.2,
  },
  {
    slug: "la-florida",
    nombre: "La Florida",
    descripcion: "La Florida ofrece una excelente mezcla de calidad y precio. Con fácil acceso desde el metro y la autopista Vespucio Sur, es una zona conveniente para mantener tu vehículo.",
    comuna: "La Florida",
    region: "Metropolitana",
    latCentro: -33.5227,
    lngCentro: -70.5985,
    imagen: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=400&fit=crop",
    talleresCount: 24,
    promedioRating: 4.3,
  },
  {
    slug: "puente-alto",
    nombre: "Puente Alto",
    descripcion: "Puente Alto cuenta con talleres que ofrecen precios competitivos y buen servicio. Ideal para quienes buscan mantención económica sin sacrificar calidad.",
    comuna: "Puente Alto",
    region: "Metropolitana",
    latCentro: -33.6117,
    lngCentro: -70.5761,
    imagen: "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?w=800&h=400&fit=crop",
    talleresCount: 19,
    promedioRating: 4.1,
  },
];

// Zona dummy (for single page, use zonasCompletas to find by slug)
export const zonaDummy: Zona = zonasCompletas[0];

// Servicios disponibles
export const serviciosZona: Servicio[] = [
  { slug: "mantenimiento", nombre: "Mantenimiento Preventivo", count: 12 },
  { slug: "frenos", nombre: "Frenos", count: 10 },
  { slug: "scanner", nombre: "Scanner Automotriz", count: 8 },
  { slug: "suspension", nombre: "Suspensión", count: 7 },
  { slug: "alineacion", nombre: "Alineación y Balanceo", count: 9 },
  { slug: "pintura", nombre: "Pintura y Desabolladura", count: 5 },
  { slug: "electricidad", nombre: "Electricidad Automotriz", count: 6 },
  { slug: "aire-acondicionado", nombre: "Aire Acondicionado", count: 4 },
];

// Talleres dummy
export const talleresDummy: Taller[] = [
  {
    id: "tc001",
    nombre: "Taller Automotriz Apoquindo",
    foto: "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=600&h=400&fit=crop",
    direccion: "Av. Apoquindo 4500, Las Condes",
    lat: -33.4180,
    lng: -70.5820,
    whatsapp: "56912345678",
    calendarioUrl: "https://calendly.com/taller-apoquindo",
    googleRating: 4.8,
    googleReviewsCount: 156,
    servicios: ["Mantenimiento Preventivo", "Scanner", "Frenos", "Suspensión"],
    horario: "Lun-Vie 9:00-19:00 | Sáb 9:00-14:00",
    descripcionCorta: "Especialistas en autos alemanes con más de 15 años de experiencia. Servicio premium con garantía escrita.",
    topReviews: [
      { author: "Carlos M.", rating: 5, text: "Excelente servicio, muy profesionales. Mi BMW quedó impecable." },
      { author: "Andrea P.", rating: 5, text: "Precios justos y trabajo de calidad. Los recomiendo totalmente." },
    ],
  },
  {
    id: "tc002",
    nombre: "Mecánica Express Las Condes",
    foto: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=600&h=400&fit=crop",
    direccion: "Av. Las Condes 12000, Las Condes",
    lat: -33.4050,
    lng: -70.5750,
    whatsapp: "56987654321",
    calendarioUrl: "https://cal.com/mecanica-express",
    googleRating: 4.5,
    googleReviewsCount: 89,
    servicios: ["Cambio de Aceite", "Neumáticos", "Alineación", "Frenos"],
    horario: "Lun-Sáb 8:00-20:00",
    descripcionCorta: "Servicio rápido sin cita previa. Cambio de aceite en 30 minutos garantizado.",
    topReviews: [
      { author: "Roberto L.", rating: 4, text: "Rápidos y eficientes. Buenos precios para mantención básica." },
      { author: "María F.", rating: 5, text: "Siempre vengo aquí, nunca me han fallado." },
    ],
  },
  {
    id: "tc003",
    nombre: "AutoService Premium",
    foto: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&h=400&fit=crop",
    direccion: "Av. Vitacura 5500, Las Condes",
    lat: -33.4020,
    lng: -70.5900,
    whatsapp: "56911223344",
    calendarioUrl: "https://autoservice.cl/agenda",
    googleRating: 4.9,
    googleReviewsCount: 234,
    servicios: ["Mantenimiento", "Electricidad", "Scanner", "Aire Acondicionado", "Suspensión"],
    horario: "Lun-Vie 8:30-18:30",
    descripcionCorta: "Taller multimarca con técnicos certificados. Especialistas en diagnóstico computarizado.",
    topReviews: [
      { author: "Felipe G.", rating: 5, text: "El mejor taller de la zona. Profesionales y honestos." },
      { author: "Claudia R.", rating: 5, text: "Encontraron un problema que otros talleres no detectaron. Muy agradecida." },
    ],
  },
  {
    id: "tc004",
    nombre: "Pintura y Desabolladura JM",
    foto: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&h=400&fit=crop",
    direccion: "Calle Los Militares 4800, Las Condes",
    lat: -33.4150,
    lng: -70.5680,
    whatsapp: "56955667788",
    calendarioUrl: "https://pinturajm.cl/cita",
    googleRating: 4.6,
    googleReviewsCount: 67,
    servicios: ["Pintura", "Desabolladura", "Pulido", "Tratamiento Cerámico"],
    horario: "Lun-Vie 9:00-18:00",
    descripcionCorta: "Especialistas en pintura automotriz y reparación de carrocería. Trabajamos con todas las aseguradoras.",
    topReviews: [
      { author: "Jorge T.", rating: 5, text: "Repararon un choque y quedó como nuevo. Excelente trabajo." },
      { author: "Patricia V.", rating: 4, text: "Buen trabajo de pintura, aunque tardaron un poco más de lo esperado." },
    ],
  },
  {
    id: "tc005",
    nombre: "Neumáticos y Alineación Central",
    foto: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
    direccion: "Av. Manquehue Norte 1200, Las Condes",
    lat: -33.4080,
    lng: -70.5780,
    whatsapp: "56944556677",
    calendarioUrl: "https://neumaticoscentral.cl/reserva",
    googleRating: 4.4,
    googleReviewsCount: 112,
    servicios: ["Neumáticos", "Alineación", "Balanceo", "Rotación"],
    horario: "Lun-Sáb 8:00-19:00 | Dom 10:00-14:00",
    descripcionCorta: "Distribuidor oficial de las principales marcas. Instalación y balanceo incluido en todos los neumáticos.",
    topReviews: [
      { author: "Eduardo S.", rating: 4, text: "Buenos precios en neumáticos, servicio rápido." },
      { author: "Valentina C.", rating: 5, text: "Muy buen servicio, me explicaron todo antes de hacer el trabajo." },
    ],
  },
];

// Zonas cercanas
export const zonasCercanas = [
  { slug: "providencia", nombre: "Providencia", talleresCount: 18, promedioRating: 4.5 },
  { slug: "vitacura", nombre: "Vitacura", talleresCount: 12, promedioRating: 4.7 },
  { slug: "nunoa", nombre: "Ñuñoa", talleresCount: 22, promedioRating: 4.3 },
  { slug: "la-reina", nombre: "La Reina", talleresCount: 9, promedioRating: 4.4 },
  { slug: "penalolen", nombre: "Peñalolén", talleresCount: 15, promedioRating: 4.2 },
  { slug: "lo-barnechea", nombre: "Lo Barnechea", talleresCount: 7, promedioRating: 4.6 },
];

// Zonas populares para footer
export const zonasPopulares = [
  { slug: "las-condes", nombre: "Las Condes" },
  { slug: "providencia", nombre: "Providencia" },
  { slug: "santiago-centro", nombre: "Santiago Centro" },
  { slug: "vitacura", nombre: "Vitacura" },
  { slug: "nunoa", nombre: "Ñuñoa" },
  { slug: "maipu", nombre: "Maipú" },
  { slug: "la-florida", nombre: "La Florida" },
  { slug: "puente-alto", nombre: "Puente Alto" },
];

// Servicios completos con imagenes
export const serviciosCompletos: Servicio[] = [
  {
    slug: "mantenimiento",
    nombre: "Mantenimiento Preventivo",
    count: 145,
    descripcion: "Mantén tu vehículo en óptimas condiciones con servicios de mantención programada. Incluye cambio de aceite, filtros, revisión de frenos y más.",
    imagen: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=800&h=400&fit=crop",
  },
  {
    slug: "cambio-aceite",
    nombre: "Cambio de Aceite",
    count: 178,
    descripcion: "Servicio rápido de cambio de aceite y filtros. Utilizamos aceites de las mejores marcas y calidades para proteger tu motor.",
    imagen: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=400&fit=crop",
  },
  {
    slug: "frenos",
    nombre: "Frenos",
    count: 132,
    descripcion: "Reparación y cambio de pastillas, discos y sistemas de frenado. Tu seguridad es nuestra prioridad.",
    imagen: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&h=400&fit=crop",
  },
  {
    slug: "scanner",
    nombre: "Scanner Automotriz",
    count: 98,
    descripcion: "Diagnóstico computarizado para detectar fallas electrónicas y mecánicas. Equipos de última generación multimarca.",
    imagen: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&h=400&fit=crop",
  },
  {
    slug: "neumaticos",
    nombre: "Neumáticos",
    count: 87,
    descripcion: "Venta, instalación, balanceo y alineación de neumáticos. Trabajamos con las principales marcas del mercado.",
    imagen: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=800&h=400&fit=crop",
  },
  {
    slug: "pintura",
    nombre: "Pintura y Desabolladura",
    count: 64,
    descripcion: "Reparación de carrocería, pintura automotriz y tratamientos estéticos. Devolvemos tu auto a su estado original.",
    imagen: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=400&fit=crop",
  },
  {
    slug: "electricidad",
    nombre: "Electricidad Automotriz",
    count: 76,
    descripcion: "Reparación de sistemas eléctricos, alternadores, baterías, luces y cableado. Especialistas en sistemas modernos.",
    imagen: "https://images.unsplash.com/photo-1504222490345-c075b6008014?w=800&h=400&fit=crop",
  },
  {
    slug: "aire-acondicionado",
    nombre: "Aire Acondicionado",
    count: 54,
    descripcion: "Carga de gas, reparación y mantención de sistemas de climatización vehicular. Servicio rápido y garantizado.",
    imagen: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=800&h=400&fit=crop",
  },
  {
    slug: "suspension",
    nombre: "Suspensión",
    count: 89,
    descripcion: "Reparación y cambio de amortiguadores, espirales, rótulas y todo el sistema de suspensión de tu vehículo.",
    imagen: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&h=400&fit=crop",
  },
  {
    slug: "alineacion",
    nombre: "Alineación y Balanceo",
    count: 112,
    descripcion: "Alineación computarizada 3D y balanceo de neumáticos para una conducción segura y mayor vida útil de tus neumáticos.",
    imagen: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&h=400&fit=crop",
  },
];

// Servicios populares para footer (subset)
export const serviciosPopulares = serviciosCompletos.slice(0, 8);
