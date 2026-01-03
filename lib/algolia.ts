import { liteClient as algoliasearch } from "algoliasearch/lite";

// Check if Algolia is configured
export function isAlgoliaConfigured(): boolean {
  return !!(
    process.env.NEXT_PUBLIC_ALGOLIA_APP_ID &&
    process.env.NEXT_PUBLIC_ALGOLIA_SEARCH_KEY
  );
}

// Algolia client for search (uses public keys)
// Only create client if credentials are available to avoid errors
export const searchClient = isAlgoliaConfigured()
  ? algoliasearch(
      process.env.NEXT_PUBLIC_ALGOLIA_APP_ID!,
      process.env.NEXT_PUBLIC_ALGOLIA_SEARCH_KEY!
    )
  : null;

// Index names
export const ALGOLIA_INDEXES = {
  talleres: process.env.NEXT_PUBLIC_ALGOLIA_INDEX_TALLERES || "talleres",
  zonas: process.env.NEXT_PUBLIC_ALGOLIA_INDEX_ZONAS || "zonas",
  servicios: process.env.NEXT_PUBLIC_ALGOLIA_INDEX_SERVICIOS || "servicios",
};

// Type definitions for Algolia hits
export interface AlgoliaTallerHit {
  objectID: string;
  nombre: string;
  direccion: string;
  zona: string;
  zonaSlug: string;
  servicios: string[];
  googleRating: number;
  googleReviewsCount: number;
  foto: string;
  _geoloc: {
    lat: number;
    lng: number;
  };
}

export interface AlgoliaZonaHit {
  objectID: string;
  nombre: string;
  slug: string;
  talleresCount: number;
  promedioRating: number;
  imagen: string;
}

export interface AlgoliaServicioHit {
  objectID: string;
  nombre: string;
  slug: string;
  count: number;
  descripcion: string;
  imagen: string;
}
