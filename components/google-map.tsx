"use client";

import { GoogleMap, LoadScript, Marker, InfoWindow } from "@react-google-maps/api";
import { useState, useCallback, useMemo } from "react";
import { Star, MapPin, ExternalLink } from "lucide-react";
import Link from "next/link";

interface Taller {
  id: string;
  nombre: string;
  direccion: string;
  lat: number;
  lng: number;
  googleRating: number;
  googleReviewsCount: number;
  foto: string;
  servicios: string[];
}

interface GoogleMapComponentProps {
  talleres: Taller[];
  center: { lat: number; lng: number };
  zoom?: number;
}

const mapContainerStyle = {
  width: "100%",
  height: "400px",
};

const mapOptions = {
  disableDefaultUI: false,
  zoomControl: true,
  streetViewControl: false,
  mapTypeControl: false,
  fullscreenControl: true,
  styles: [
    {
      featureType: "poi" as const,
      elementType: "labels" as const,
      stylers: [{ visibility: "off" as const }],
    },
  ],
};

// Custom marker icon as SVG data URL
const markerIcon = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="40" viewBox="0 0 32 40">
    <path d="M16 0C7.163 0 0 7.163 0 16c0 12 16 24 16 24s16-12 16-24c0-8.837-7.163-16-16-16z" fill="#2563eb"/>
    <circle cx="16" cy="14" r="6" fill="white"/>
  </svg>
`);

export function GoogleMapComponent({
  talleres,
  center,
  zoom = 14,
}: GoogleMapComponentProps) {
  const [selectedTaller, setSelectedTaller] = useState<Taller | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  const onLoad = useCallback(() => {
    setIsLoaded(true);
  }, []);

  if (!apiKey) {
    return (
      <div className="w-full h-[400px] bg-muted rounded-xl flex items-center justify-center">
        <div className="text-center text-muted-foreground">
          <MapPin className="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>Google Maps API key no configurada</p>
          <p className="text-sm">Agrega NEXT_PUBLIC_GOOGLE_MAPS_API_KEY en .env.local</p>
        </div>
      </div>
    );
  }

  return (
    <LoadScript googleMapsApiKey={apiKey} onLoad={onLoad}>
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={center}
        zoom={zoom}
        options={mapOptions}
      >
        {isLoaded && talleres.map((taller) => (
          <Marker
            key={taller.id}
            position={{ lat: taller.lat, lng: taller.lng }}
            onClick={() => setSelectedTaller(taller)}
          />
        ))}

        {selectedTaller && (
          <InfoWindow
            position={{ lat: selectedTaller.lat, lng: selectedTaller.lng }}
            onCloseClick={() => setSelectedTaller(null)}
          >
            <div className="p-2 min-w-[200px] max-w-[280px]">
              <h3 className="font-semibold text-gray-900 mb-1">
                {selectedTaller.nombre}
              </h3>
              <p className="text-sm text-gray-600 mb-2">{selectedTaller.direccion}</p>
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium">{selectedTaller.googleRating}</span>
                <span className="text-sm text-gray-500">
                  ({selectedTaller.googleReviewsCount} reseñas)
                </span>
              </div>
              <div className="flex flex-wrap gap-1 mb-2">
                {selectedTaller.servicios.slice(0, 3).map((servicio) => (
                  <span
                    key={servicio}
                    className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded"
                  >
                    {servicio}
                  </span>
                ))}
              </div>
              <Link
                href={`#taller-${selectedTaller.id}`}
                className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
              >
                Ver detalles <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </LoadScript>
  );
}
