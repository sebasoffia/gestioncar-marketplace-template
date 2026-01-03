/**
 * Script to index data to Algolia
 *
 * Usage:
 *   1. Copy .env.example to .env.local and add your Algolia keys
 *   2. Run: npx tsx scripts/index-algolia.ts
 *
 * This will create/update 3 indexes:
 *   - talleres: All workshops with geo-location
 *   - zonas: All zones
 *   - servicios: All services
 */

import { algoliasearch } from "algoliasearch";
import * as dotenv from "dotenv";

// Load environment variables
dotenv.config({ path: ".env.local" });

const APP_ID = process.env.NEXT_PUBLIC_ALGOLIA_APP_ID;
const ADMIN_KEY = process.env.ALGOLIA_ADMIN_KEY;

if (!APP_ID || !ADMIN_KEY) {
  console.error("Missing Algolia credentials!");
  console.error("Please set NEXT_PUBLIC_ALGOLIA_APP_ID and ALGOLIA_ADMIN_KEY in .env.local");
  process.exit(1);
}

const client = algoliasearch(APP_ID, ADMIN_KEY);

// Sample data - in production, this would come from your database
import {
  zonasCompletas,
  serviciosCompletos,
  talleresDummy,
} from "../data/dummy-data";

async function indexZonas() {
  console.log("Indexing zonas...");

  const records = zonasCompletas.map((zona) => ({
    objectID: zona.slug,
    type: "zona",
    nombre: zona.nombre,
    slug: `/talleres/${zona.slug}`,
    descripcion: zona.descripcion,
    comuna: zona.comuna,
    region: zona.region,
    talleresCount: zona.talleresCount,
    promedioRating: zona.promedioRating,
    imagen: zona.imagen,
    subtitle: `${zona.talleresCount} talleres`,
    rating: zona.promedioRating,
    _geoloc: {
      lat: zona.latCentro,
      lng: zona.lngCentro,
    },
  }));

  await client.saveObjects({
    indexName: "zonas",
    objects: records,
  });

  // Configure index settings
  await client.setSettings({
    indexName: "zonas",
    indexSettings: {
      searchableAttributes: ["nombre", "descripcion", "comuna", "region"],
      attributesForFaceting: ["region", "comuna"],
      customRanking: ["desc(talleresCount)", "desc(promedioRating)"],
    },
  });

  console.log(`  ✓ Indexed ${records.length} zonas`);
}

async function indexServicios() {
  console.log("Indexing servicios...");

  const records = serviciosCompletos.map((servicio) => ({
    objectID: servicio.slug,
    type: "servicio",
    nombre: servicio.nombre,
    slug: `/servicios/${servicio.slug}`,
    descripcion: servicio.descripcion,
    count: servicio.count,
    imagen: servicio.imagen,
    subtitle: `${servicio.count} talleres`,
  }));

  await client.saveObjects({
    indexName: "servicios",
    objects: records,
  });

  // Configure index settings
  await client.setSettings({
    indexName: "servicios",
    indexSettings: {
      searchableAttributes: ["nombre", "descripcion"],
      customRanking: ["desc(count)"],
    },
  });

  console.log(`  ✓ Indexed ${records.length} servicios`);
}

async function indexTalleres() {
  console.log("Indexing talleres...");

  const records = talleresDummy.map((taller) => ({
    objectID: taller.id,
    type: "taller",
    nombre: taller.nombre,
    slug: `/talleres/las-condes#taller-${taller.id}`,
    direccion: taller.direccion,
    zona: "Las Condes",
    zonaSlug: "las-condes",
    servicios: taller.servicios,
    googleRating: taller.googleRating,
    googleReviewsCount: taller.googleReviewsCount,
    foto: taller.foto,
    descripcion: taller.descripcionCorta,
    horario: taller.horario,
    subtitle: `${taller.googleRating} ★ · ${taller.servicios.slice(0, 2).join(", ")}`,
    rating: taller.googleRating,
    _geoloc: {
      lat: taller.lat,
      lng: taller.lng,
    },
  }));

  await client.saveObjects({
    indexName: "talleres",
    objects: records,
  });

  // Configure index settings
  await client.setSettings({
    indexName: "talleres",
    indexSettings: {
      searchableAttributes: [
        "nombre",
        "servicios",
        "direccion",
        "zona",
        "descripcion",
      ],
      attributesForFaceting: ["zona", "servicios", "filterOnly(_geoloc)"],
      customRanking: ["desc(googleRating)", "desc(googleReviewsCount)"],
    },
  });

  console.log(`  ✓ Indexed ${records.length} talleres`);
}

async function main() {
  console.log("\n🔍 Indexing data to Algolia...\n");

  try {
    await indexZonas();
    await indexServicios();
    await indexTalleres();

    console.log("\n✅ All data indexed successfully!\n");
    console.log("Your indexes are now available at:");
    console.log(`  https://dashboard.algolia.com/apps/${APP_ID}/indices\n`);
  } catch (error) {
    console.error("\n❌ Error indexing data:", error);
    process.exit(1);
  }
}

main();
