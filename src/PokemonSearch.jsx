
import React, { useContext } from "react";
import AppContext from './Context';
import Pokemon from './models/Pokemon.js';

export default function PokemonSearch() {
    const [searchTerm, setSearchTerm] = React.useState("");
    const [filteredPokemon, setFilteredPokemon] = React.useState([]);
    const [allPokemon, setAllPokemon] = React.useState([]);
    const { team, setTeam } = useContext(AppContext);


    // Fetch all Pokémon names on mount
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

    // Handle Pokémon selection and fetch its types
    const handlePokemonSelect = async (pokemon) => {
        try {
            const res = await fetch(pokemon.url);
            const data = await res.json();
            const types = data.types.map(t => t.type.name);
            const image = data.sprites.front_default;
            console.log("Types:", types);

            if (team.length < 6) {
                setTeam([...team, new Pokemon(pokemon.name, types, image)]);
            }
            console.log("Selected Pokémon:", pokemon);
            console.log("Current Team:", team);
        } catch (error) {
            console.error("Error fetching Pokémon details:", error);
        }
    };

    return (
        <>
            <div className="pokemon-search">

                {/* Search Input */}
                <div className="pokemon-search-input">
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search Pokémon"
                        className="pokemon-search-box"
                    />
                </div>

                {/* Scrollable Dropdown */}
                <div className="pokemon-search-dropdown">
                    {filteredPokemon.length > 0 &&
                        <ul>
                            {filteredPokemon.map(pokemon => (
                                <button className="pokemon-search-result" key={pokemon.name} onClick={() => handlePokemonSelect(pokemon)}>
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