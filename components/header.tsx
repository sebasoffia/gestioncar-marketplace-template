"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import { Menu, X, Car } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
            <Car className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="font-heading text-xl font-bold">RedGestioncar</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/talleres" className="text-sm font-medium hover:text-primary transition-colors">
            Buscar Talleres
          </Link>
          <Link href="/servicios" className="text-sm font-medium hover:text-primary transition-colors">
            Servicios
          </Link>
          <Button asChild>
            <a href="https://gestioncar.cl/prueba-gratis?utm_source=marketplace&utm_medium=menu&utm_campaign=header_cta">
              ¿Eres dueño de taller?
            </a>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <Link href="/talleres" className="text-sm font-medium py-2">
              Buscar Talleres
            </Link>
            <Link href="/servicios" className="text-sm font-medium py-2">
              Servicios
            </Link>
            <Button asChild className="w-full">
              <a href="https://gestioncar.cl/prueba-gratis?utm_source=marketplace&utm_medium=menu&utm_campaign=mobile_cta">
                ¿Eres dueño de taller?
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
