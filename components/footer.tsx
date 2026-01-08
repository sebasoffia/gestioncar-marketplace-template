import Link from "next/link";
import { Car } from "lucide-react";
import { zonasPopulares, serviciosPopulares } from "@/data/dummy-data";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <Car className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-heading text-xl font-bold">RedGestioncar</span>
            </Link>
            <p className="text-sm opacity-80">
              Encuentra los mejores talleres mecánicos cerca de ti. Compara precios, lee reseñas y agenda online.
            </p>
          </div>

          {/* Talleres por zona */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Talleres por zona</h4>
            <ul className="space-y-2">
              {zonasPopulares.map((zona) => (
                <li key={zona.slug}>
                  <Link
                    href={`/talleres/${zona.slug}`}
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                  >
                    Talleres en {zona.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Servicios */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Servicios</h4>
            <ul className="space-y-2">
              {serviciosPopulares.map((servicio) => (
                <li key={servicio.slug}>
                  <Link
                    href={`/servicios/${servicio.slug}`}
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                  >
                    {servicio.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* RedGestioncar */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">RedGestioncar</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://gestioncar.cl/prueba-gratis?utm_source=marketplace&utm_medium=footer&utm_campaign=para_talleres"
                  className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                >
                  Para talleres
                </a>
              </li>
              <li>
                <a
                  href="https://gestioncar.cl/precios?utm_source=marketplace&utm_medium=footer"
                  className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                >
                  Precios
                </a>
              </li>
              <li>
                <a
                  href="https://gestioncar.cl/contacto?utm_source=marketplace&utm_medium=footer"
                  className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                >
                  Contacto
                </a>
              </li>
              <li>
                <a
                  href="https://gestioncar.cl/terminos"
                  className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                >
                  Términos y condiciones
                </a>
              </li>
              <li>
                <a
                  href="https://gestioncar.cl/privacidad"
                  className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                >
                  Política de privacidad
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 text-center">
          <p className="text-sm opacity-60">
            © {currentYear} RedGestioncar. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
