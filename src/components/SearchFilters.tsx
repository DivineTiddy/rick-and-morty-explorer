"use client";

import { ChangeEvent } from "react";

interface SearchFiltersProps {
  search: string;
  species: string;
  onSearchChange: (value: string) => void;
  onSpeciesChange: (value: string) => void;
}

export function SearchFilters({
  search,
  species,
  onSearchChange,
  onSpeciesChange,
}: SearchFiltersProps) {
  return (
    <div className="flex flex-col md:flex-row gap-2">
      <label className="sr-only" htmlFor="search-input">
        Search by name
      </label>
      <input
        id="search-input"
        value={search}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onSearchChange(e.target.value)}
        placeholder="Search by name"
        className="rounded-2xl p-2 bg-white dark:bg-[#1D1932] text-[#68676E] outline-[#6F4FF2]"
        aria-label="Search characters by name"
      />

      <label className="sr-only" htmlFor="species-input">
        Filter by species
      </label>
      <input
        id="species-input"
        value={species}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onSpeciesChange(e.target.value)}
        placeholder="Filter by species"
        className="rounded-2xl p-2 bg-white dark:bg-[#1D1932] text-[#68676E] outline-[#6F4FF2]"
        aria-label="Filter characters by species"
      />
    </div>
  );
}
