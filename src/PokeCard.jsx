import React, { useContext } from "react";
import AppContext from './Context'

export default function PokeCard({ index, name }) {
    // note: help item, ability, and moves, maybe stats (ev/iv)
    const { team, setTeam } = useContext(AppContext);

    return (
        <div className="poke-card">
            <img src={team[index].image} alt={name} className="poke-card-img" />
            <p className="poke-card-name">{name.charAt(0).toUpperCase() + name.slice(1)}</p>
            <div className="poke-card-inputs">
                <input type="dropdown" className="poke-card-input" placeholder="Move 1" />
                <input type="dropdown" className="poke-card-input" placeholder="Move 2" />
                <input type="dropdown" className="poke-card-input" placeholder="Move 3" />
                <input type="dropdown" className="poke-card-input" placeholder="Move 4" />
                <input type="dropdown" className="poke-card-input" placeholder="Item" />
            </div>
        </div>
    );
}