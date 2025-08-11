"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useParams } from "next/navigation";

type Character = {
  id: number;
  name: string;
  image: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: { name: string; url: string };
  location: { name: string; url: string };
  episode: string[];
  created: string;
};

async function fetchCharacter(id: string): Promise<Character> {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch character");
  return res.json();
}

export default function CharacterDetail() {
  const params = useParams();
  const id = params?.id as string;

  const { data: character, isLoading, error } = useQuery({
    queryKey: ["character", id],
    queryFn: () => fetchCharacter(id),
    staleTime: 1000 * 60 * 5,
  });

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (error || !character) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Failed to load character.</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="p-6 max-w-md w-full rounded-2xl bg-white dark:bg-[#1D1932] shadow-lg">
        <Image
          src={character.image}
          alt={character.name}
          width={160}
          height={160}
          className="w-40 h-40 rounded-lg mx-auto"
        />
        <h1 className="text-2xl font-bold mt-4 text-center">{character.name}</h1>

        <div className="mt-4 space-y-1 text-sm text-gray-700 dark:text-gray-300">
          <p><strong>Status:</strong> {character.status}</p>
          <p><strong>Species:</strong> {character.species}</p>
          {character.type && <p><strong>Type:</strong> {character.type}</p>}
          <p><strong>Gender:</strong> {character.gender}</p>
          <p><strong>Origin:</strong> {character.origin.name}</p>
          <p><strong>Location:</strong> {character.location.name}</p>
          <p><strong>Episodes:</strong> {character.episode.length}</p>
          <p>
            <strong>Created:</strong>{" "}
            {new Date(character.created).toLocaleDateString(undefined, {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </p>
        </div>
      </div>
    </div>
  );
}
