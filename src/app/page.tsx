"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { SearchFilters } from "@/components/SearchFilters";
import { CharacterCard } from "@/components/CharacterCard";
import { PaginationControls } from "@/components/PaginationControls";
import { LoadingState } from "@/components/LoadingState";
import { EmptyState } from "@/components/EmptyState";
import { ModeToggle } from "@/components/ModeToggle";

type Character = {
  id: number;
  name: string;
  image: string;
  status: string;
  species: string;
};

async function fetchCharacters(page: string, q: string, species: string) {
  const res = await fetch(
    `https://rickandmortyapi.com/api/character/?page=${page}&name=${q}&species=${species}`
  );
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

export default function Home() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const q = searchParams.get("q") || "";
  const speciesParam = searchParams.get("species") || "";
  const pageParam = parseInt(searchParams.get("page") || "1", 10);

  const [search, setSearch] = useState(q);
  const [species, setSpecies] = useState(speciesParam);
  const [favorites, setFavorites] = useState<number[]>([]);

  // Load favorites from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("favorites");
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  // React Query fetch
  const { data, isLoading, isError } = useQuery({
    queryKey: ["characters", pageParam, q, speciesParam],
    queryFn: () => fetchCharacters(String(pageParam), q, speciesParam),
    staleTime: 1000 * 60 * 5,
  });

  const characters: Character[] = data?.results || [];
  const totalPages: number = data?.info?.pages || 1;
console.log("Characters:", characters);
  // Debounced search filter
  useEffect(() => {
    const timeout = setTimeout(() => {
      const params = new URLSearchParams();
      if (search) params.set("q", search);
      if (species) params.set("species", species);
      params.set("page", "1");
      router.push(`/?${params.toString()}`);
    }, 400);
    return () => clearTimeout(timeout);
  }, [search, species, router]);

  const toggleFavorite = useCallback((id: number) => {
    setFavorites((prev) => {
      const updated = prev.includes(id)
        ? prev.filter((f) => f !== id)
        : [...prev, id];
      localStorage.setItem("favorites", JSON.stringify(updated));
      return updated;
    });
  }, []);

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", String(newPage));
    router.push(`/?${params.toString()}`);
  };

  return (
    <div className="p-4">
      <div className="flex w-full justify-between items-center mb-4">
        <SearchFilters
          search={search}
          species={species}
          onSearchChange={setSearch}
          onSpeciesChange={setSpecies}
        />
        <ModeToggle />
      </div>

      {isLoading && <LoadingState />}
      {isError && <p className="text-red-500">Error loading characters.</p>}
      {!isLoading && characters.length === 0 && <EmptyState />}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {characters.map((char) => (
          <CharacterCard
            key={char.id}
            id={char.id}
            name={char.name}
            image={char.image}
            species={char.species}
            isFavorite={favorites.includes(char.id)}
            onToggleFavorite={toggleFavorite}
            onSelect={(id) => router.push(`/items/${id}`)}
          />
        ))}
      </div>

      <PaginationControls
        page={pageParam}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
