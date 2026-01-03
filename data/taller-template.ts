/**
 * TEMPLATE DE VARIABLES PARA CADA TALLER
 * ========================================
 *
 * Este archivo define la estructura de datos que se debe completar
 * para cada taller que aparece en el marketplace.
 *
 * Uso: Copiar el template y completar todos los campos requeridos.
 */

export interface TallerTemplate {
  // ================================
  // IDENTIFICACIÓN BÁSICA (Requerido)
  // ================================

  /** ID único del taller (formato: tc001, tc002, etc.) */
  id: string;

  /** Nombre comercial del taller */
  nombre: string;

  /** Slug para URL (ej: "taller-apoquindo") - se genera automáticamente del nombre */
  slug?: string;

  // ================================
  // UBICACIÓN (Requerido)
  // ================================

  /** Dirección completa del taller */
  direccion: string;

  /** Comuna donde se ubica el taller */
  comuna: string;

  /** Región (ej: "Metropolitana") */
  region: string;

  /** Latitud para Google Maps */
  lat: number;

  /** Longitud para Google Maps */
  lng: number;

  // ================================
  // CONTACTO (Requerido)
  // ================================

  /** Número de WhatsApp con código país (ej: "56912345678") */
  whatsapp: string;

  /** URL del calendario para agendar citas (Calendly, Cal.com, etc.) */
  calendarioUrl: string;

  /** Teléfono fijo (opcional) */
  telefono?: string;

  /** Email de contacto (opcional) */
  email?: string;

  /** Sitio web del taller (opcional) */
  website?: string;

  // ================================
  // GOOGLE MAPS DATA (Requerido)
  // ================================

  /** Rating de Google Maps (1.0 - 5.0) */
  googleRating: number;

  /** Cantidad de reseñas en Google Maps */
  googleReviewsCount: number;

  /** ID de Google Place (opcional, para integración futura) */
  googlePlaceId?: string;

  // ================================
  // CONTENIDO (Requerido)
  // ================================

  /** URL de la foto principal del taller (600x400 recomendado) */
  foto: string;

  /** Fotos adicionales del taller (galería) */
  fotosAdicionales?: string[];

  /** Descripción corta (máx 150 caracteres) */
  descripcionCorta: string;

  /** Descripción larga para la página del taller */
  descripcionLarga?: string;

  /** Horario de atención */
  horario: string;

  /** Horario detallado por día (opcional) */
  horarioDetallado?: {
    lunes?: string;
    martes?: string;
    miercoles?: string;
    jueves?: string;
    viernes?: string;
    sabado?: string;
    domingo?: string;
  };

  // ================================
  // SERVICIOS (Requerido)
  // ================================

  /** Lista de servicios que ofrece el taller */
  servicios: string[];

  /** Servicios con precios (opcional) */
  serviciosConPrecios?: {
    nombre: string;
    precioDesde?: number;
    precioHasta?: number;
    descripcion?: string;
  }[];

  /** Especialidades del taller */
  especialidades?: string[];

  /** Marcas de vehículos que atiende */
  marcasVehiculos?: string[];

  // ================================
  // RESEÑAS DESTACADAS (Requerido)
  // ================================

  /** Top reseñas para mostrar en la tarjeta */
  topReviews: {
    /** Nombre del autor */
    author: string;
    /** Rating (1-5) */
    rating: number;
    /** Texto de la reseña */
    text: string;
    /** Fecha de la reseña (opcional) */
    fecha?: string;
  }[];

  // ================================
  // METADATOS (Opcional)
  // ================================

  /** Si el taller está verificado por GestionCar */
  verificado?: boolean;

  /** Si es cliente de GestionCar (tiene sistema de gestión) */
  esClienteGestionCar?: boolean;

  /** Fecha de registro en el marketplace */
  fechaRegistro?: string;

  /** Etiquetas adicionales para SEO */
  tags?: string[];

  /** Si acepta agendamiento online */
  aceptaAgendamientoOnline?: boolean;

  /** Métodos de pago aceptados */
  metodosPago?: string[];

  /** Si ofrece servicio de emergencia */
  servicioEmergencia?: boolean;

  /** Si ofrece servicio a domicilio */
  servicioADomicilio?: boolean;
}

// ================================
// EJEMPLO DE TALLER COMPLETO
// ================================

export const ejemploTaller: TallerTemplate = {
  // Identificación
  id: "tc001",
  nombre: "Taller Automotriz Apoquindo",
  slug: "taller-automotriz-apoquindo",

  // Ubicación
  direccion: "Av. Apoquindo 4500, Las Condes",
  comuna: "Las Condes",
  region: "Metropolitana",
  lat: -33.4180,
  lng: -70.5820,

  // Contacto
  whatsapp: "56912345678",
  calendarioUrl: "https://calendly.com/taller-apoquindo",
  telefono: "+56 2 2345 6789",
  email: "contacto@talleraapoquindo.cl",
  website: "https://talleraapoquindo.cl",

  // Google Maps
  googleRating: 4.8,
  googleReviewsCount: 156,
  googlePlaceId: "ChIJxxxxxxxxxx",

  // Contenido
  foto: "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=600&h=400&fit=crop",
  fotosAdicionales: [
    "https://example.com/foto2.jpg",
    "https://example.com/foto3.jpg",
  ],
  descripcionCorta: "Especialistas en autos alemanes con más de 15 años de experiencia. Servicio premium con garantía escrita.",
  descripcionLarga: "Somos un taller mecánico especializado en vehículos alemanes (BMW, Mercedes-Benz, Audi, Volkswagen) con más de 15 años de experiencia. Nuestro equipo de técnicos certificados utiliza equipos de diagnóstico de última generación para garantizar un servicio de calidad. Ofrecemos garantía escrita en todos nuestros trabajos.",
  horario: "Lun-Vie 9:00-19:00 | Sáb 9:00-14:00",
  horarioDetallado: {
    lunes: "09:00 - 19:00",
    martes: "09:00 - 19:00",
    miercoles: "09:00 - 19:00",
    jueves: "09:00 - 19:00",
    viernes: "09:00 - 19:00",
    sabado: "09:00 - 14:00",
    domingo: "Cerrado",
  },

  // Servicios
  servicios: [
    "Mantenimiento Preventivo",
    "Scanner Automotriz",
    "Frenos",
    "Suspensión",
    "Electricidad Automotriz",
    "Aire Acondicionado",
  ],
  serviciosConPrecios: [
    {
      nombre: "Cambio de aceite sintético",
      precioDesde: 45000,
      precioHasta: 65000,
      descripcion: "Incluye filtro de aceite y revisión de niveles",
    },
    {
      nombre: "Scanner completo",
      precioDesde: 25000,
      descripcion: "Diagnóstico computarizado multimarca",
    },
    {
      nombre: "Cambio de pastillas de freno",
      precioDesde: 35000,
      precioHasta: 80000,
      descripcion: "Pastillas originales o equivalentes de calidad",
    },
  ],
  especialidades: ["Autos Alemanes", "Diagnóstico Computarizado"],
  marcasVehiculos: ["BMW", "Mercedes-Benz", "Audi", "Volkswagen", "Porsche"],

  // Reseñas
  topReviews: [
    {
      author: "Carlos M.",
      rating: 5,
      text: "Excelente servicio, muy profesionales. Mi BMW quedó impecable.",
      fecha: "2024-01-15",
    },
    {
      author: "Andrea P.",
      rating: 5,
      text: "Precios justos y trabajo de calidad. Los recomiendo totalmente.",
      fecha: "2024-01-10",
    },
  ],

  // Metadatos
  verificado: true,
  esClienteGestionCar: true,
  fechaRegistro: "2023-06-01",
  tags: ["autos alemanes", "bmw", "mercedes", "scanner", "las condes"],
  aceptaAgendamientoOnline: true,
  metodosPago: ["Efectivo", "Débito", "Crédito", "Transferencia"],
  servicioEmergencia: false,
  servicioADomicilio: false,
};

// ================================
// TEMPLATE VACÍO PARA COPIAR
// ================================

export const templateVacio: TallerTemplate = {
  // Identificación
  id: "",
  nombre: "",

  // Ubicación
  direccion: "",
  comuna: "",
  region: "Metropolitana",
  lat: 0,
  lng: 0,

  // Contacto
  whatsapp: "",
  calendarioUrl: "",

  // Google Maps
  googleRating: 0,
  googleReviewsCount: 0,

  // Contenido
  foto: "",
  descripcionCorta: "",
  horario: "",

  // Servicios
  servicios: [],

  // Reseñas
  topReviews: [],
};

// ================================
// TEMPLATE DE ZONA
// ================================

export interface ZonaTemplate {
  /** Slug para URL (ej: "las-condes") */
  slug: string;

  /** Nombre de la zona */
  nombre: string;

  /** Descripción SEO de la zona (200-300 caracteres) */
  descripcion: string;

  /** Comuna principal */
  comuna: string;

  /** Región */
  region: string;

  /** Latitud del centro de la zona */
  latCentro: number;

  /** Longitud del centro de la zona */
  lngCentro: number;

  /** URL de imagen representativa de la zona (800x400 recomendado) */
  imagen: string;

  /** Cantidad de talleres en la zona */
  talleresCount: number;

  /** Rating promedio de talleres en la zona */
  promedioRating: number;
}

export const ejemploZona: ZonaTemplate = {
  slug: "las-condes",
  nombre: "Las Condes",
  descripcion: "Las Condes es una de las comunas más importantes del sector oriente de Santiago, conocida por su alta calidad de servicios automotrices. Aquí encontrarás talleres especializados en vehículos de alta gama, con técnicos certificados y equipamiento de última generación.",
  comuna: "Las Condes",
  region: "Metropolitana",
  latCentro: -33.4103,
  lngCentro: -70.5673,
  imagen: "https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=800&h=400&fit=crop",
  talleresCount: 15,
  promedioRating: 4.6,
};
