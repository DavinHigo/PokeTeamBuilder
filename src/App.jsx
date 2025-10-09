import { useState, useContext } from 'react'
// Removed unused CSS import; all styles are now in index.css
import PokeCard from './PokeCard'
import TypeCoverage from './TypeCoverage'
import PokemonSearch from './PokemonSearch'
import AppContext from './Context'
import Pokemon from './models/Pokemon.js';

function App() {

  // State for managing the team of Pokémon
  const [team, setTeam] = useState([]);

  return (
    <>

      <h1 className="font-bold text-xl">PokeTeam Builder</h1>

      {/* Context Provider for sharing state/data, provides team and setTeam 
      (everything within this provider will have access to these values) */}
      <AppContext.Provider value={{ team, setTeam }}> 
        <div className="app-grid">
          <div className="cards">
            {team.map((pokemon, index) => (
              <PokeCard key={index} index={index} name={pokemon.name} />
            ))}
          </div>
          <div className="type">
            <TypeCoverage />
          </div>
          <div className="search">
            <PokemonSearch />
          </div>
        </div>
      </AppContext.Provider>

    </>
  )
}

export default App
