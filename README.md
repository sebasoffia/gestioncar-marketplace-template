# GestionCar Marketplace Template

Template de landing page tipo marketplace para talleres mecánicos, diseñado para SEO programático.

## Estructura del Proyecto

```
gestioncar-marketplace-template/
├── app/
│   ├── globals.css          # Design tokens (colores OkLch del proyecto landing)
│   ├── layout.tsx           # Layout principal con fuentes Inter/Rubik
│   ├── page.tsx             # Homepage con búsqueda y zonas
│   └── talleres/
│       └── [zona]/
│           └── page.tsx     # Template principal de marketplace por zona
├── components/
│   ├── ui/
│   │   ├── button.tsx       # Botones con variantes (primary, whatsapp, outline)
│   │   ├── card.tsx         # Card component
│   │   └── badge.tsx        # Badges con variantes
│   ├── header.tsx           # Header responsive con navegación
│   ├── footer.tsx           # Footer con links a zonas y servicios
│   └── taller-card.tsx      # Card de taller con toda la funcionalidad
├── data/
│   └── dummy-data.ts        # Datos de ejemplo (zonas, talleres, servicios)
├── lib/
│   └── utils.ts             # Utilidades (cn, formatPrice, generateWhatsAppLink, etc.)
└── public/                  # Assets estáticos
```

## Secciones del Template de Zona

1. **Hero Section**
   - Título con nombre de zona
   - Stats: total talleres, rating promedio, total reseñas
   - Filtros rápidos

2. **Descripción de Zona**
   - Texto SEO sobre la zona
   - Lista de servicios disponibles con conteo

3. **Mapa Interactivo**
   - Placeholder para Google Maps
   - Markers por taller

4. **Listado de Talleres**
   - Cards con:
     - Foto del taller
     - Nombre y rating (estrellas)
     - Descripción corta
     - Tags de servicios
     - Dirección y horario
     - Botones: WhatsApp, Agendar, Waze, Compartir
     - Preview de reseñas

5. **Zonas Cercanas**
   - Links a zonas vecinas

6. **CTA Section**
   - Llamado a registrar taller

7. **Footer**
   - Links a zonas populares
   - Links a servicios
   - Links institucionales

## Variables para Programmatic SEO

### Zona (CSV)
```csv
zona_slug,zona_nombre,zona_descripcion,comuna,region,lat_centro,lng_centro
```

### Talleres (CSV)
```csv
taller_id,taller_nombre,taller_foto,zona_slug,direccion,lat,lng,whatsapp,calendario_url,google_rating,google_reviews_count,servicios,horario,descripcion_corta
```

## Instalación

```bash
npm install
npm run dev
```

## Producción

```bash
npm run build
npm start
```

## Colores (Design Tokens)

Basado en el proyecto `/CascadeProjects/landing`:

- **Primary**: `oklch(0.373 0.056 233)` - Azul profesional
- **Secondary**: `oklch(0.83 0.16 85)` - Amarillo/dorado
- **Muted**: `oklch(0.665 0.046 227.5)` - Azul claro
- **WhatsApp**: `#25D366`

## Schema.org

Incluye JSON-LD para:
- `ItemList` con todos los talleres
- `AutoRepair` por cada taller
- `AggregateRating` con datos de Google

## Funcionalidades

- [x] Responsive design (mobile-first)
- [x] Botón WhatsApp con mensaje prellenado
- [x] Link a Waze con coordenadas
- [x] Compartir taller por WhatsApp
- [x] Anclas para link directo a taller (#taller-ID)
- [x] SEO: meta tags, Open Graph, Schema.org
- [x] Breadcrumbs
- [ ] Integración real con Google Maps
- [ ] Filtros funcionales
- [ ] Paginación
