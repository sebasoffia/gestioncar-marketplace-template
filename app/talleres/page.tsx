import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card } from "@/components/ui/card";
import { zonasCompletas, serviciosCompletos } from "@/data/dummy-data";
import { MapPin, Star, Wrench, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Talleres Mecánicos en Chile | Buscar por Zona | GestionCar",
  description:
    "Encuentra talleres mecánicos cerca de ti. Explora por zona y compara precios, reseñas y servicios. Más de 500 talleres verificados en todo Chile.",
  openGraph: {
    title: "Talleres Mecánicos en Chile | Buscar por Zona",
    description:
      "Más de 500 talleres verificados. Busca por zona y encuentra el taller ideal para tu vehículo.",
    url: "https://gestioncar.cl/talleres",
  },
};

export default function TalleresIndexPage() {
  const totalTalleres = zonasCompletas.reduce((acc, z) => acc + z.talleresCount, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <h1 className="font-heading text-4xl lg:text-5xl font-bold mb-4">
                Talleres Mecánicos por Zona
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Encuentra el taller ideal cerca de ti.{" "}
                <strong className="text-foreground">{totalTalleres}+ talleres verificados</strong>{" "}
                en la Región Metropolitana.
              </p>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground">{zonasCompletas.length} zonas</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-secondary" />
                  <span className="text-muted-foreground">4.4 rating promedio</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Zones Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="font-heading text-2xl font-bold mb-8">
              Elige una zona
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {zonasCompletas.map((zona) => (
                <Link key={zona.slug} href={`/talleres/${zona.slug}`}>
                  <Card className="overflow-hidden hover:border-primary transition-all hover-lift group">
                    <div className="relative h-40">
                      <Image
                        src={zona.imagen}
                        alt={`Talleres mecánicos en ${zona.nombre}`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3">
                        <h3 className="font-heading text-lg font-bold text-white">
                          {zona.nombre}
                        </h3>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">
                            {zona.talleresCount} talleres
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-medium">{zona.promedioRating}</span>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center text-primary text-sm font-medium group-hover:gap-2 transition-all">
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

        {/* Services Section */}
        <section className="py-16 bg-card">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="font-heading text-2xl font-bold">
                  O busca por servicio
                </h2>
                <p className="text-muted-foreground">
                  Encuentra talleres especializados en lo que necesitas
                </p>
              </div>
              <Link
                href="/servicios"
                className="hidden md:flex items-center gap-2 text-primary hover:underline"
              >
                Ver todos los servicios
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {serviciosCompletos.slice(0, 8).map((servicio) => (
                <Link key={servicio.slug} href={`/servicios/${servicio.slug}`}>
                  <Card className="p-4 hover:border-primary transition-all text-center">
                    <Wrench className="w-8 h-8 text-primary mx-auto mb-2" />
                    <h3 className="font-medium text-sm">{servicio.nombre}</h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      {servicio.count} talleres
                    </p>
                  </Card>
                </Link>
              ))}
            </div>

            <Link
              href="/servicios"
              className="flex md:hidden items-center justify-center gap-2 text-primary mt-6"
            >
              Ver todos los servicios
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
              Únete a GestionCar y aparece en nuestro directorio. Recibe más
              clientes y gestiona tu taller de forma profesional.
            </p>
            <a
              href="https://gestioncar.cl/prueba-gratis?utm_source=marketplace&utm_medium=talleres_index&utm_campaign=cta_footer"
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
