"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { TallerCard } from "@/components/taller-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  zonasCompletas,
  talleresDummy,
  serviciosZona,
  zonasCercanas,
} from "@/data/dummy-data";
import {
  MapPin,
  Star,
  Users,
  CheckCircle,
  ArrowRight,
  X,
} from "lucide-react";
import { GoogleMapComponent } from "@/components/google-map";

export default function TalleresZonaPage() {
  // For now use Las Condes, in production this would come from params
  const zona = zonasCompletas.find((z) => z.slug === "las-condes") || zonasCompletas[0];
  const talleres = talleresDummy;
  const totalTalleres = talleres.length;
  const promedioRating = (
    talleres.reduce((acc, t) => acc + t.googleRating, 0) / totalTalleres
  ).toFixed(1);
  const totalReviews = talleres.reduce((acc, t) => acc + t.googleReviewsCount, 0);

  // Filter state
  const [selectedServicio, setSelectedServicio] = useState<string | null>(null);

  // Filter talleres based on selected service
  const filteredTalleres = useMemo(() => {
    if (!selectedServicio) return talleres;
    return talleres.filter((t) =>
      t.servicios.some((s) =>
        s.toLowerCase().includes(selectedServicio.toLowerCase())
      )
    );
  }, [talleres, selectedServicio]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section with Background Image */}
        <section className="relative h-[350px] lg:h-[400px]">
          {/* Background Image - Full coverage with consistent overlay */}
          <Image
            src={zona.imagen}
            alt={`Talleres mecánicos en ${zona.nombre}`}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          {/* Dark overlay for text readability - no gradient fade */}
          <div className="absolute inset-0 bg-black/50" />

          {/* Breadcrumbs */}
          <nav className="relative container mx-auto px-4 py-3" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm">
              <li>
                <Link href="/" className="text-white/80 hover:text-white">
                  Inicio
                </Link>
              </li>
              <li className="text-white/60">/</li>
              <li>
                <Link href="/talleres" className="text-white/80 hover:text-white">
                  Talleres
                </Link>
              </li>
              <li className="text-white/60">/</li>
              <li className="font-medium text-white">{zona.nombre}</li>
            </ol>
          </nav>

          {/* Hero Content */}
          <div className="relative container mx-auto px-4 pt-8">
            <div className="max-w-3xl">
              <h1 className="font-heading text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 text-white drop-shadow-lg">
                Talleres Mecánicos en {zona.nombre}
              </h1>
              <p className="text-lg text-white/90 mb-6 drop-shadow">
                Encuentra el taller ideal para tu vehículo.{" "}
                <strong className="text-white">{totalTalleres} talleres verificados</strong> con
                reseñas reales.
              </p>

              {/* Stats */}
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                  <MapPin className="w-5 h-5 text-white" />
                  <div>
                    <div className="font-heading text-xl font-bold text-white">{totalTalleres}</div>
                    <div className="text-sm text-white/80">Talleres</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                  <Star className="w-5 h-5 text-yellow-400" />
                  <div>
                    <div className="font-heading text-xl font-bold text-white">{promedioRating}</div>
                    <div className="text-sm text-white/80">Rating promedio</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                  <Users className="w-5 h-5 text-white" />
                  <div>
                    <div className="font-heading text-xl font-bold text-white">{totalReviews}</div>
                    <div className="text-sm text-white/80">Reseñas</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Zone Description - Clear separation with border */}
        <section className="py-12 bg-card border-t-4 border-primary">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl">
              <h2 className="font-heading text-2xl font-bold mb-4">
                Talleres Mecánicos en {zona.nombre}, {zona.region}
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {zona.descripcion}
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                En {zona.nombre} encontrarás talleres especializados en todo tipo de servicios:
                desde mantenimiento preventivo hasta reparaciones mayores. Nuestra selección
                incluye talleres con las mejores valoraciones de Google Maps, verificados y con
                agenda online.
              </p>

              {/* Services Filter */}
              <div>
                <h3 className="font-heading text-lg font-semibold mb-4">
                  Filtrar por servicio
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedServicio && (
                    <button
                      onClick={() => setSelectedServicio(null)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors text-sm"
                    >
                      <X className="w-3 h-3" />
                      Limpiar filtro
                    </button>
                  )}
                  {serviciosZona.map((servicio) => (
                    <button
                      key={servicio.slug}
                      onClick={() =>
                        setSelectedServicio(
                          selectedServicio === servicio.nombre ? null : servicio.nombre
                        )
                      }
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full transition-colors text-sm ${
                        selectedServicio === servicio.nombre
                          ? "bg-primary text-primary-foreground"
                          : "bg-primary/10 text-primary hover:bg-primary/20"
                      }`}
                    >
                      {servicio.nombre}
                      <span className={selectedServicio === servicio.nombre ? "text-primary-foreground/70" : "text-muted-foreground"}>
                        ({servicio.count})
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Talleres Listing */}
        <section className="py-12 bg-background" id="listado">
          <div className="container mx-auto px-4">
            <h2 className="font-heading text-2xl font-bold mb-8">
              {filteredTalleres.length} Talleres en {zona.nombre}
              {selectedServicio && (
                <span className="text-muted-foreground font-normal text-lg ml-2">
                  • {selectedServicio}
                </span>
              )}
            </h2>

            {filteredTalleres.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">
                  No se encontraron talleres con el filtro seleccionado.
                </p>
                <Button variant="outline" onClick={() => setSelectedServicio(null)}>
                  Ver todos los talleres
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTalleres.map((taller) => (
                  <TallerCard
                    key={taller.id}
                    taller={taller}
                    zonaNombre={zona.nombre}
                    zonaSlug={zona.slug}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Map Section - Now BELOW listings */}
        <section className="py-12 bg-card" id="mapa">
          <div className="container mx-auto px-4">
            <h2 className="font-heading text-2xl font-bold mb-6">
              Mapa de Talleres en {zona.nombre}
            </h2>
            <div className="rounded-xl overflow-hidden border border-border">
              <GoogleMapComponent
                talleres={filteredTalleres}
                center={{ lat: zona.latCentro, lng: zona.lngCentro }}
                zoom={14}
              />
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Haz clic en un marcador para ver detalles del taller
            </p>
          </div>
        </section>

        {/* Related Zones */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="font-heading text-2xl font-bold mb-8">
              Talleres en zonas cercanas
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {zonasCercanas.map((zonaCercana) => (
                <Link
                  key={zonaCercana.slug}
                  href={`/talleres/${zonaCercana.slug}`}
                  className="group"
                >
                  <Card className="p-4 text-center hover:border-primary transition-colors">
                    <h3 className="font-heading font-semibold group-hover:text-primary transition-colors">
                      {zonaCercana.nombre}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {zonaCercana.talleresCount} talleres
                    </p>
                    <div className="flex items-center justify-center gap-1 mt-2">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{zonaCercana.promedioRating}</span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-primary to-primary/80">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="bg-background rounded-2xl p-8 lg:p-12 shadow-xl">
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <h2 className="font-heading text-2xl lg:text-3xl font-bold mb-4">
                      ¿Eres dueño de un taller mecánico?
                    </h2>
                    <p className="text-muted-foreground mb-6">
                      Únete a GestionCar y aparece en nuestro directorio. Recibe clientes,
                      gestiona citas y haz crecer tu negocio.
                    </p>
                    <ul className="space-y-3">
                      {[
                        "Perfil verificado en el directorio",
                        "Sistema de agendamiento online",
                        "Gestión de clientes y servicios",
                        "Reportes y analíticas",
                      ].map((benefit) => (
                        <li key={benefit} className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="text-center lg:text-right">
                    <Button size="lg" className="mb-3" asChild>
                      <a href={`https://gestioncar.cl/prueba-gratis?utm_source=marketplace&utm_medium=zona_${zona.slug}&utm_campaign=cta_section`}>
                        Registrar mi taller gratis
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </a>
                    </Button>
                    <p className="text-sm text-muted-foreground">
                      Sin tarjeta de crédito • Prueba 14 días gratis
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: `Talleres Mecánicos en ${zona.nombre}`,
            description: zona.descripcion,
            numberOfItems: totalTalleres,
            itemListElement: talleres.map((taller, index) => ({
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "AutoRepair",
                name: taller.nombre,
                address: {
                  "@type": "PostalAddress",
                  streetAddress: taller.direccion,
                  addressLocality: zona.nombre,
                  addressRegion: zona.region,
                },
                geo: {
                  "@type": "GeoCoordinates",
                  latitude: taller.lat,
                  longitude: taller.lng,
                },
                aggregateRating: {
                  "@type": "AggregateRating",
                  ratingValue: taller.googleRating,
                  reviewCount: taller.googleReviewsCount,
                },
                telephone: `+${taller.whatsapp}`,
              },
            })),
          }),
        }}
      />
    </div>
  );
}
