import Image from "next/image";
import Link from "next/link";

interface PokemonData {
  id: number;
  name: string;
  abilities: PokemonAbility[];
  sprites: {
    other?: {
      ["official-artwork"]?: { front_default: string };
    };
    front_default?: string;
  };
  moves: { move: { name: string } }[];
}

interface PokemonAbility {
  ability: { name: string };
}

const PokemonDetail = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  if (!res.ok) {
    return (
      <div className="w-1/2 mx-auto p-6">
        <p className="text-red-500 mb-4">Failed to load Pokemon data.</p>
        <Link href="/" className="text-blue-500 hover:underline">
          Back to Home
        </Link>
      </div>
    );
  }

  const data: PokemonData = await res.json();
  
  const abilities = data.abilities.length > 0 ?
    data.abilities.map((a) => (
      <p key={a.ability.name} className="capitalize">{a.ability.name}</p>
    )) : 
    <p className="text-gray-500">No abilities available</p>;
    
  const moves = data.moves.length > 0 ?
    data.moves.map((m) => (
      <p key={m.move.name} className="capitalize">{m.move.name}</p>
    )) : 
    <p className="text-gray-500">No moves available</p>;

  return (
    <div className="min-h-screen p-8">      
      <div className="w-1/2 mx-auto border p-6 rounded shadow-lg bg-white">
        <h2 className="text-center capitalize text-2xl font-bold mb-4">
          {data.name}
        </h2>
        
        <div className="w-[120px] h-[120px] mx-auto relative flex items-center justify-center mb-4">
          <Image
            src={
              data.sprites.other?.["official-artwork"]?.front_default ||
              data.sprites.front_default ||
              "/placeholder.png"
            }
            alt={data.name}
            width={120}
            height={120}
            className="object-contain"
          />
        </div>
        
        <hr className="border-t border-gray-300 mb-4" />
        
        <h3 className="mt-4 font-semibold mb-2">Abilities:</h3>
        <div className="grid grid-cols-2 gap-2 max-h-[150px] overflow-y-auto border p-2 rounded bg-gray-50">
          {abilities}
        </div>
        
        <h3 className="mt-4 font-semibold mb-2">Moves</h3>
        <div className="grid grid-cols-2 gap-2 max-h-[300px] overflow-y-auto border p-2 rounded bg-gray-50">
          {moves}
        </div>
      </div>
    </div>
  );
};

export default PokemonDetail;