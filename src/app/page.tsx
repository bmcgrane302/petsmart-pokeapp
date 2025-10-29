"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

type Pokemon = {
  id: number;
  name: string;
  image: string;
};

const generateRandomPokemons = async (max: number, count: number, ids: Set<number> = new Set(), pokemons: Pokemon[] = []): Promise<Pokemon[]> => {

  if (ids.size >= count || ids.size > max) return pokemons;

  const generateId = Math.floor(Math.random() * max) + 1;

  if (!ids.has(generateId)) {
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${generateId}`);
      if (res.ok) {
        const data = await res.json();
        pokemons.push({
          id: generateId,
          name: data.name,
          image:
            data.sprites.other?.["official-artwork"]?.front_default ||
            data.sprites.front_default,
        });
        ids.add(generateId);
      } else {
        console.log('Error:', res.status, 'for ID:', generateId);
      }
    } catch (err) {
      console.error('Network error for ID:', generateId, err);
    }
  }

  return generateRandomPokemons(max, count, ids, pokemons);
};

const Home = () => {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchRandomPokemons = async () => {
    try {
      setLoading(true);
      setPokemon([]);
      const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1");
      if (!res.ok) throw new Error("Failed to fetch total Pokémon count");
      const data = await res.json();
      const maxPokemon = data.count;
      const pokemons = await generateRandomPokemons(maxPokemon, 4);
      setPokemon(pokemons);
    } catch (error) {
      console.error("Error fetching Pokémon:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRandomPokemons();
  }, []);

  if (loading) return <div className="flex justify-center items-center min-h-screen text-blue-800">Loading Pokemon...</div>;


  return (
    <div className="p-8">
      <button
        onClick={fetchRandomPokemons}
        className={'mb-4 px-4 py-2 rounded transition bg-blue-500 text-white hover:bg-blue-600'}
      >
        Get New Pokemon
      </button>
      {pokemon.length === 0 ? (
        <div className="text-center text-gray-600 mt-8">
          <p className="mb-2">No Pokémon found.</p>
          <p className="text-sm">Try clicking “Get New Pokémon” again!</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {pokemon.map((p) => (
            <Link href={`/pokemon/${p.id}`} key={p.id}>
              <div className="border p-4 rounded hover:shadow-lg cursor-pointer transition">
                <div className="w-[120px] h-[120px] mx-auto relative flex items-center justify-center">
                  <Image
                    src={p.image}
                    alt={p.name}
                    width={120}
                    height={120}
                    className="object-contain"
                  />
                </div>
                <h2 className="text-center capitalize text-lg font-semibold mb-1">{p.name}</h2>
              </div>
            </Link>
          ))}
        </div>)}

    </div>
  );
};

export default Home;

