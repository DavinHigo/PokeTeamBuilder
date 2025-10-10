import React, {useContext} from "react";
import AppContext from './Context';


export default function TeamList() {
    const { team, setTeam } = useContext(AppContext);
    const { selectedPokemon, setSelectedPokemon } = useContext(AppContext);

    const handleRemovePokemon = (index) => {
    }

    const handleSelectPokemon = (index) => {
        setSelectedPokemon(team[index]);
    }

    return (
        <div className="team-list">
            <ul>
                {team.map((pokemon, index) => (
                    <img className="PokeImage" src={pokemon.image} alt={pokemon.name} key={index} onClick={() => handleSelectPokemon(index)} />
                ))}
            </ul>
        </div>
    );
}
