import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card } from "@/components/ui/card";
import { serviciosCompletos, zonasCompletas } from "@/data/dummy-data";
import { Wrench, MapPin, Star, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Servicios de Taller Mecánico | Buscar por Servicio | GestionCar",
  description:
    "Encuentra talleres especializados en el servicio que necesitas. Mantenimiento, frenos, scanner, pintura y más. Compara precios y reseñas.",
  openGraph: {
    title: "Servicios de Taller Mecánico | Buscar por Servicio",
    description:
      "Encuentra talleres especializados. Mantenimiento, frenos, scanner, pintura y más.",
    url: "https://gestioncar.cl/servicios",
  },
};

export default function ServiciosIndexPage() {
  const totalTalleres = serviciosCompletos.reduce((acc, s) => acc + s.count, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <h1 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
                Servicios de Taller Mecánico
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Encuentra talleres especializados en el servicio que necesitas.{" "}
                <strong className="text-foreground">{serviciosCompletos.length} tipos de servicios</strong>{" "}
                disponibles.
              </p>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground">{serviciosCompletos.length} servicios</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-secondary" />
                  <span className="text-muted-foreground">{totalTalleres}+ talleres</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="font-heading text-2xl font-bold mb-8">
              Todos los servicios
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {serviciosCompletos.map((servicio) => (
                <Link key={servicio.slug} href={`/servicios/${servicio.slug}`}>
                  <Card className="overflow-hidden hover:border-primary transition-all hover-lift group">
                    <div className="relative h-48">
                      <Image
                        src={servicio.imagen || "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=800&h=400&fit=crop"}
                        alt={`Servicio de ${servicio.nombre}`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="font-heading text-xl font-bold text-white mb-1">
                          {servicio.nombre}
                        </h3>
                        <p className="text-white/80 text-sm">
                          {servicio.count} talleres disponibles
                        </p>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-muted-foreground text-sm line-clamp-2">
                        {servicio.descripcion}
                      </p>
                      <div className="mt-4 flex items-center text-primary text-sm font-medium group-hover:gap-2 transition-all">
                        Ver talleres
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Zones Section */}
        <section className="py-16 bg-card">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="font-heading text-2xl font-bold">
                  O busca por zona
                </h2>
                <p className="text-muted-foreground">
                  Encuentra talleres cerca de ti
                </p>
              </div>
              <Link
                href="/talleres"
                className="hidden md:flex items-center gap-2 text-primary hover:underline"
              >
                Ver todas las zonas
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {zonasCompletas.slice(0, 8).map((zona) => (
                <Link key={zona.slug} href={`/talleres/${zona.slug}`}>
                  <Card className="p-4 hover:border-primary transition-all text-center">
                    <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
                    <h3 className="font-medium text-sm">{zona.nombre}</h3>
                    <div className="flex items-center justify-center gap-1 mt-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs text-muted-foreground">
                        {zona.promedioRating} ({zona.talleresCount} talleres)
                      </span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>

            <Link
              href="/talleres"
              className="flex md:hidden items-center justify-center gap-2 text-primary mt-6"
            >
              Ver todas las zonas
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-primary">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-heading text-2xl lg:text-3xl font-bold text-primary-foreground mb-4">
              ¿Eres dueño de un taller?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Destaca los servicios que ofreces y llega a más clientes.
              Únete a GestionCar y haz crecer tu negocio.
            </p>
            <a
              href="https://gestioncar.cl/prueba-gratis?utm_source=marketplace&utm_medium=servicios_index&utm_campaign=cta_footer"
              className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-6 py-3 rounded-lg font-medium hover:bg-secondary/90 transition-colors"
            >
              Registrar mi taller gratis
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
