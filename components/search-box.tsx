"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { InstantSearch, useSearchBox, useHits, Configure } from "react-instantsearch";
import { searchClient, ALGOLIA_INDEXES, isAlgoliaConfigured } from "@/lib/algolia";
import { zonasCompletas, serviciosCompletos } from "@/data/dummy-data";
import { Search, MapPin, Wrench, Star, X } from "lucide-react";
import { Button } from "./ui/button";

// Types for search results
interface SearchResult {
  type: "zona" | "servicio" | "taller";
  id: string;
  nombre: string;
  slug: string;
  subtitle?: string;
  rating?: number;
  imagen?: string;
}

// Fallback search (without Algolia)
function useFallbackSearch(query: string): SearchResult[] {
  if (!query || query.length < 2) return [];

  const results: SearchResult[] = [];
  const lowerQuery = query.toLowerCase();

  // Search zones
  zonasCompletas.forEach((zona) => {
    if (zona.nombre.toLowerCase().includes(lowerQuery)) {
      results.push({
        type: "zona",
        id: zona.slug,
        nombre: zona.nombre,
        slug: `/talleres/${zona.slug}`,
        subtitle: `${zona.talleresCount} talleres`,
        rating: zona.promedioRating,
      });
    }
  });

  // Search services
  serviciosCompletos.forEach((servicio) => {
    if (
      servicio.nombre.toLowerCase().includes(lowerQuery) ||
      servicio.descripcion?.toLowerCase().includes(lowerQuery)
    ) {
      results.push({
        type: "servicio",
        id: servicio.slug,
        nombre: servicio.nombre,
        slug: `/servicios/${servicio.slug}`,
        subtitle: `${servicio.count} talleres`,
      });
    }
  });

  return results.slice(0, 8);
}

// Search input component
function SearchInput({
  onQueryChange,
  onFocus,
  inputRef,
}: {
  onQueryChange: (query: string) => void;
  onFocus: () => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}) {
  const { query, refine, clear } = useSearchBox();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    refine(e.target.value);
    onQueryChange(e.target.value);
  };

  const handleClear = () => {
    clear();
    onQueryChange("");
    inputRef.current?.focus();
  };

  return (
    <div className="flex-1 flex items-center gap-2 px-4 relative">
      <Search className="w-5 h-5 text-muted-foreground flex-shrink-0" />
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={handleChange}
        onFocus={onFocus}
        placeholder="Buscar por zona o servicio..."
        className="w-full bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground"
        autoComplete="off"
      />
      {query && (
        <button
          onClick={handleClear}
          className="p-1 hover:bg-muted rounded-full transition-colors"
        >
          <X className="w-4 h-4 text-muted-foreground" />
        </button>
      )}
    </div>
  );
}

// Results dropdown
function SearchResults({
  fallbackResults,
  onSelect,
}: {
  fallbackResults: SearchResult[];
  onSelect: (result: SearchResult) => void;
}) {
  const { items: algoliaHits } = useHits();
  const router = useRouter();

  // Use Algolia results if available, otherwise fallback
  const results = algoliaHits.length > 0
    ? algoliaHits.map((hit: Record<string, unknown>) => ({
        type: (hit.type as "zona" | "servicio" | "taller") || "zona",
        id: hit.objectID as string,
        nombre: (hit.nombre as string) || "",
        slug: (hit.slug as string) || `/talleres/${hit.objectID}`,
        subtitle: (hit.subtitle as string) || "",
        rating: hit.rating as number | undefined,
      }))
    : fallbackResults;

  if (results.length === 0) {
    return (
      <div className="p-4 text-center text-muted-foreground">
        No se encontraron resultados
      </div>
    );
  }

  return (
    <ul className="py-2">
      {results.map((result) => (
        <li key={`${result.type}-${result.id}`}>
          <button
            onClick={() => {
              router.push(result.slug);
              onSelect(result);
            }}
            className="w-full px-4 py-3 flex items-center gap-3 hover:bg-muted transition-colors text-left"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              {result.type === "zona" ? (
                <MapPin className="w-5 h-5 text-primary" />
              ) : (
                <Wrench className="w-5 h-5 text-primary" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium truncate">{result.nombre}</div>
              <div className="text-sm text-muted-foreground flex items-center gap-2">
                {result.subtitle}
                {result.rating && (
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    {result.rating}
                  </span>
                )}
              </div>
            </div>
            <span className="text-xs text-muted-foreground capitalize px-2 py-1 bg-muted rounded">
              {result.type}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

// Main SearchBox component
export function SearchBox() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Fallback search results (used when Algolia is not configured)
  const fallbackResults = useFallbackSearch(query);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle keyboard navigation
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        inputRef.current?.blur();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleSelect = () => {
    setIsOpen(false);
    setQuery("");
  };

  const handleSearch = () => {
    if (query.trim()) {
      router.push(`/talleres?q=${encodeURIComponent(query)}`);
      setIsOpen(false);
    }
  };

  const algoliaConfigured = isAlgoliaConfigured();

  // Wrapper component based on Algolia availability
  const SearchContent = (
    <div ref={containerRef} className="relative max-w-xl mx-auto">
      <div className="flex gap-2 p-2 bg-card rounded-xl border border-border shadow-lg">
        {algoliaConfigured ? (
          <SearchInput
            onQueryChange={setQuery}
            onFocus={() => setIsOpen(true)}
            inputRef={inputRef}
          />
        ) : (
          <div className="flex-1 flex items-center gap-2 px-4">
            <Search className="w-5 h-5 text-muted-foreground flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(true);
              }}
              onFocus={() => setIsOpen(true)}
              placeholder="Buscar por zona o servicio..."
              className="w-full bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground"
              autoComplete="off"
            />
            {query && (
              <button
                onClick={() => {
                  setQuery("");
                  inputRef.current?.focus();
                }}
                className="p-1 hover:bg-muted rounded-full transition-colors"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            )}
          </div>
        )}
        <Button size="lg" onClick={handleSearch}>
          Buscar talleres
        </Button>
      </div>

      {/* Dropdown Results */}
      {isOpen && query.length >= 2 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-xl shadow-xl z-50 max-h-[400px] overflow-auto">
          {algoliaConfigured ? (
            <SearchResults fallbackResults={fallbackResults} onSelect={handleSelect} />
          ) : (
            <SearchResults fallbackResults={fallbackResults} onSelect={handleSelect} />
          )}
        </div>
      )}
    </div>
  );

  // Wrap with InstantSearch if Algolia is configured and client exists
  if (algoliaConfigured && searchClient) {
    return (
      <InstantSearch
        searchClient={searchClient}
        indexName={ALGOLIA_INDEXES.zonas}
        future={{ preserveSharedStateOnUnmount: true }}
      >
        <Configure hitsPerPage={8} />
        {SearchContent}
      </InstantSearch>
    );
  }

  return SearchContent;
}
