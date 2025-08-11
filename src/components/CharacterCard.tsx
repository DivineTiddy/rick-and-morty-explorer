"use client";

import Image from "next/image";

interface CharacterCardProps {
  id: number;
  name: string;
  image: string;
  species: string;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onSelect: (id: number) => void;
}

export function CharacterCard({
  id,
  name,
  image,
  species,
  isFavorite,
  onToggleFavorite,
  onSelect,
}: CharacterCardProps) {
  return (
    <div
      onClick={() => onSelect(id)}
      className="p-4 flex flex-col items-center rounded-2xl bg-white dark:bg-[#1D1932] cursor-pointer shadow-sm hover:shadow-md transition"
    >
      <Image
        src={image}
        alt={name}
        width={96}
        height={96}
        className="rounded-2xl"
      />
      <p className="font-bold text-sm md:text-base mt-2 text-center">{name}</p>
      <p className="text-[#6C7AA0] text-sm">{species}</p>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(id);
        }}
        className="mt-2 text-sm font-semibold bg-[#6F4FF2] text-white px-2 py-1 rounded cusrsor-pointer hover:bg-[#5a3ed1] transition"
        aria-pressed={isFavorite}
      >
        {isFavorite ? "Unfavorite" : "Favorite"}
      </button>
    </div>
  );
}
