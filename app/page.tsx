import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SearchBox } from "@/components/search-box";
import { zonasCompletas, serviciosCompletos } from "@/data/dummy-data";
import { MapPin, Star, ArrowRight, History, ShieldCheck, MessageCircle } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="py-20 lg:py-32 bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-heading text-4xl lg:text-6xl font-bold mb-6">
              Encuentra el mejor taller
              <br />
              <span className="gradient-text">cerca de ti</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Compara precios, lee reseñas verificadas y agenda tu hora online
              en los mejores talleres mecánicos de Chile.
            </p>

            {/* Search Box with Algolia */}
            <SearchBox />

            {/* Quick Stats */}
            <div className="flex justify-center gap-8 mt-12">
              <div className="text-center">
                <div className="font-heading text-3xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">Talleres</div>
              </div>
              <div className="text-center">
                <div className="font-heading text-3xl font-bold text-primary">50k+</div>
                <div className="text-sm text-muted-foreground">Reseñas</div>
              </div>
              <div className="text-center">
                <div className="font-heading text-3xl font-bold text-primary">4.6</div>
                <div className="text-sm text-muted-foreground">Rating promedio</div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="font-heading text-2xl lg:text-3xl font-bold mb-4">
                  En redgestioncar.com puedes
                </h2>
                <p className="text-muted-foreground">
                  Todo lo que necesitas para cuidar tu auto en un solo lugar
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center p-6">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <History className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold mb-2">
                    Historia de tu auto
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Accede al historial completo de mantenciones y reparaciones de tu vehículo
                  </p>
                </div>

                <div className="text-center p-6">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <ShieldCheck className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold mb-2">
                    Talleres certificados
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Elige talleres con certificación operacional de Gestioncar para mayor confianza
                  </p>
                </div>

                <div className="text-center p-6">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <MessageCircle className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold mb-2">
                    Comunicación directa
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Mantén comunicación constante con tu taller sobre el estado de tu auto
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Popular Zones - With Images */}
        <section className="py-16 bg-card">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="font-heading text-2xl font-bold">Talleres por zona</h2>
                <p className="text-muted-foreground">Encuentra talleres cerca de ti</p>
              </div>
              <Button variant="outline" asChild>
                <Link href="/talleres">
                  Ver todas las zonas
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {zonasCompletas.slice(0, 8).map((zona) => (
                <Link key={zona.slug} href={`/talleres/${zona.slug}`}>
                  <Card className="overflow-hidden hover:border-primary transition-all hover-lift group">
                    <div className="relative h-36">
                      <Image
                        src={zona.imagen}
                        alt={`Talleres mecánicos en ${zona.nombre}`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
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
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Popular Services - With Images */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="font-heading text-2xl font-bold">Servicios populares</h2>
                <p className="text-muted-foreground">Los servicios más buscados</p>
              </div>
              <Button variant="outline" asChild>
                <Link href="/servicios">
                  Ver todos los servicios
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {serviciosCompletos.slice(0, 8).map((servicio) => (
                <Link key={servicio.slug} href={`/servicios/${servicio.slug}`}>
                  <Card className="overflow-hidden hover:border-primary transition-all hover-lift group">
                    <div className="relative h-36">
                      <Image
                        src={servicio.imagen || "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=800&h=400&fit=crop"}
                        alt={`Servicio de ${servicio.nombre}`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3">
                        <h3 className="font-heading text-lg font-bold text-white">
                          {servicio.nombre}
                        </h3>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {servicio.descripcion}
                      </p>
                      <p className="text-sm text-primary font-medium mt-2">
                        {servicio.count} talleres disponibles
                      </p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-16 bg-card">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-heading text-2xl font-bold mb-2">¿Cómo funciona?</h2>
              <p className="text-muted-foreground">Agenda tu hora en 3 simples pasos</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                {
                  step: "1",
                  title: "Busca",
                  description: "Encuentra talleres cerca de ti por zona o servicio",
                },
                {
                  step: "2",
                  title: "Compara",
                  description: "Lee reseñas reales y compara precios entre talleres",
                },
                {
                  step: "3",
                  title: "Agenda",
                  description: "Reserva tu hora online o contacta directamente por WhatsApp",
                },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground font-heading text-xl font-bold flex items-center justify-center mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-heading text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <div className="flex justify-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <blockquote className="text-xl lg:text-2xl text-foreground mb-6">
                &quot;Encontré un excelente taller cerca de mi casa gracias a RedGestioncar.
                Las reseñas me ayudaron a elegir bien y el agendamiento online fue súper fácil.&quot;
              </blockquote>
              <div className="font-medium">Carlos Muñoz</div>
              <div className="text-sm text-muted-foreground">Las Condes, Santiago</div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-primary">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-heading text-2xl lg:text-3xl font-bold text-primary-foreground mb-4">
              ¿Eres dueño de un taller?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Únete a RedGestioncar y recibe más clientes. Sistema de agendamiento,
              gestión de clientes y mucho más.
            </p>
            <Button size="lg" variant="secondary" asChild>
              <a href="https://gestioncar.cl/prueba-gratis?utm_source=marketplace&utm_medium=home&utm_campaign=cta_footer">
                Registrar mi taller gratis
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
