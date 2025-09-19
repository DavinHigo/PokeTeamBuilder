import React from "react";

export default function PokemonSearch() {
    const [searchTerm, setSearchTerm] = React.useState("");
    const [filteredPokemon, setFilteredPokemon] = React.useState([]);
    const [allPokemon, setAllPokemon] = React.useState([]);

    React.useEffect(() => {
        // Fetch all Pokémon on mount
        fetch("https://pokeapi.co/api/v2/pokemon?limit=100000")
            .then(res => res.json())
            .then(data => setAllPokemon(data.results || []));
    }, []);

    React.useEffect(() => {
        if (searchTerm === "") {
            setFilteredPokemon([]);
            return;
        }

        const filtered = allPokemon.filter(pokemon =>
            pokemon.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredPokemon(filtered);
    }, [searchTerm, allPokemon]);

    return (
        <>
            <div className="row-2 w-full">
                <div className="w-full h-32 flex justify-center items-center">
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search Pokémon"
                        className="border border-gray-300 rounded-md p-2 w-full"
                    />
                </div>

                <div className="w-full h-48 overflow-y-auto">
                    {filteredPokemon.length > 0 && 
                        <ul>
                            {filteredPokemon.map(pokemon => (
                                <button className="w-full mt-1 p-2 border-b border-gray-200" key={pokemon.name}>{pokemon.name}</button>
                            ))}
                        </ul>
                    }
                </div>
            </div>
        </>
    );
}