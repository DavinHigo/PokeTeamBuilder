
import React from "react";

export default function PokemonSearch() {
    const [searchTerm, setSearchTerm] = React.useState("");
    const [filteredPokemon, setFilteredPokemon] = React.useState([]);
    const [allPokemon, setAllPokemon] = React.useState([]);

    // Fetch all Pokémon on mount
    React.useEffect(() => {
        fetch("https://pokeapi.co/api/v2/pokemon?limit=100000")
            .then(res => res.json())
            .then(data => setAllPokemon(data.results || []));
    }, []);

    // Filter Pokémon based on search term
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

    // Capitalize first letter and every letter after a dash
    const capitalizeName = (name) => {
        return name.split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join('-');
    };

    // Handle Pokémon selection
    const handlePokemonSelect = (pokemon) => {
        console.log("Selected Pokémon:", pokemon);
    };

    return (
        <>
            <div className="row-2 w-full">

                {/* Search Input */}
                <div className="w-full h-32 flex justify-center items-center">
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search Pokémon"
                        className="border border-gray-300 rounded-md p-2 w-full"
                    />
                </div>

                {/* Scrollable Dropdown */}
                <div className="w-full h-48 overflow-y-auto">
                    {filteredPokemon.length > 0 &&
                        <ul>
                            {filteredPokemon.map(pokemon => (
                                <button className="w-full mt-1 p-2 border-b border-gray-200" key={pokemon.name} onClick={() => handlePokemonSelect(pokemon)}>
                                    {capitalizeName(pokemon.name)}
                                </button>
                            ))}
                        </ul>
                    }
                </div>
            </div>
        </>
    );
}