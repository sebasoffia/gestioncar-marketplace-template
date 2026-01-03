"use client";

import Image from "next/image";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import {
  MapPin,
  Clock,
  Phone,
  Calendar,
  Navigation,
  Share2,
  Star,
  MessageCircle,
} from "lucide-react";
import { generateWhatsAppLink, generateWazeLink, generateShareLink } from "@/lib/utils";
import type { Taller } from "@/data/dummy-data";

interface TallerCardProps {
  taller: Taller;
  zonaNombre: string;
  zonaSlug: string;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-4 h-4 ${
            star <= rating
              ? "fill-yellow-400 text-yellow-400"
              : star - 0.5 <= rating
              ? "fill-yellow-400/50 text-yellow-400"
              : "text-gray-300"
          }`}
        />
      ))}
    </div>
  );
}

export function TallerCard({ taller, zonaNombre, zonaSlug }: TallerCardProps) {
  const whatsappMessage = `Hola, encontré su taller en GestionCar y me gustaría consultar por un servicio.`;
  const shareUrl = `https://gestioncar.cl/talleres/${zonaSlug}#taller-${taller.id}`;
  const shareText = `Mira este taller en ${zonaNombre}: ${taller.nombre}`;

  const handleShare = () => {
    const url = generateShareLink(shareUrl, shareText);
    window.open(url, "_blank");
  };

  return (
    <Card
      id={`taller-${taller.id}`}
      className="overflow-hidden hover-lift transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-48 w-full">
        <Image
          src={taller.foto}
          alt={`Taller ${taller.nombre} en ${zonaNombre}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {taller.googleRating >= 4.5 && (
          <Badge className="absolute top-3 left-3 bg-secondary text-secondary-foreground">
            ⭐ Top Valorado
          </Badge>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Header */}
        <div className="mb-3">
          <h3 className="font-heading text-lg font-semibold mb-1">
            <a href={`#taller-${taller.id}`} className="hover:text-primary transition-colors">
              {taller.nombre}
            </a>
          </h3>
          <div className="flex items-center gap-2">
            <StarRating rating={taller.googleRating} />
            <span className="text-sm font-medium">{taller.googleRating}</span>
            <span className="text-sm text-muted-foreground">
              ({taller.googleReviewsCount} reseñas)
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground mb-4">
          {taller.descripcionCorta}
        </p>

        {/* Services */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {taller.servicios.slice(0, 4).map((servicio) => (
            <span
              key={servicio}
              className="service-tag"
            >
              {servicio}
            </span>
          ))}
          {taller.servicios.length > 4 && (
            <span className="inline-block px-2 py-1 text-xs text-muted-foreground">
              +{taller.servicios.length - 4} más
            </span>
          )}
        </div>

        {/* Address & Hours */}
        <div className="space-y-2 mb-4 text-sm">
          <div className="flex items-start gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span>{taller.direccion}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-4 h-4 flex-shrink-0" />
            <span>{taller.horario}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-2">
          <Button
            variant="whatsapp"
            size="sm"
            className="flex-1"
            onClick={() => window.open(generateWhatsAppLink(taller.whatsapp, whatsappMessage), "_blank")}
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </Button>
          <Button
            size="sm"
            className="flex-1"
            onClick={() => window.open(taller.calendarioUrl, "_blank")}
          >
            <Calendar className="w-4 h-4" />
            Agendar
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => window.open(generateWazeLink(taller.lat, taller.lng), "_blank")}
            title="Abrir en Waze"
          >
            <Navigation className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={handleShare}
            title="Compartir por WhatsApp"
          >
            <Share2 className="w-4 h-4" />
          </Button>
        </div>

        {/* Reviews Preview */}
        {taller.topReviews.length > 0 && (
          <div className="mt-4 pt-4 border-t border-border">
            <h4 className="text-sm font-semibold mb-2">Reseñas destacadas</h4>
            <div className="space-y-2">
              {taller.topReviews.slice(0, 2).map((review, index) => (
                <blockquote key={index} className="text-sm">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium">{review.author}</span>
                    <StarRating rating={review.rating} />
                  </div>
                  <p className="text-muted-foreground italic">&quot;{review.text}&quot;</p>
                </blockquote>
              ))}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
