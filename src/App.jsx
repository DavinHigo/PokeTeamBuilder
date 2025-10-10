import { useState, useContext } from 'react'
// Removed unused CSS import; all styles are now in index.css
import PokeCard from './PokeCard'
import TypeCoverage from './TypeCoverage'
import PokemonSearch from './PokemonSearch'
import AppContext from './Context'
import Pokemon from './models/Pokemon.js';
import TeamList from './TeamList.jsx'

function App() {

  // State for managing the team of Pokémon
  const [team, setTeam] = useState([]);
  const [selectedPokemon, setSelectedPokemon] = useState(null);

  return (
    <>

      <h1 className="header">PokeTeam Builder</h1>

      {/* Context Provider for sharing state/data, provides team and setTeam 
      (everything within this provider will have access to these values) */}
      <AppContext.Provider value={{ team, setTeam, selectedPokemon, setSelectedPokemon }}> 
        <div className="app-grid">
          <div className="cards">
            <TeamList />
            <PokeCard/>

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
