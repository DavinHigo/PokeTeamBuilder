import { useState, useContext } from 'react'
import './App.css'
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
        <div className="row-3">
          <div className="grid grid-cols-3 grid-flow-row h-20/100 mt-10 border-black w-full border-2 p-4 rounded-lg flex justify-center items-center gap-4">
            <PokeCard />
            <PokeCard />
            <PokeCard />
            <PokeCard />
            <PokeCard />
            <PokeCard />
          </div>

          <div className="h-60/100 mt-5 border-black w-full border-2 p-4 rounded-lg flex justify-center items-center gap-4">
            <TypeCoverage />
          </div>

          <div className="h-20/100 mt-5 border-black w-full border-2 p-4 rounded-lg flex justify-center items-center gap-4">
            <PokemonSearch />
          </div>
        </div>
      </AppContext.Provider>

    </>
  )
}

export default App
