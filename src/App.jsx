import { useState } from 'react'
import './App.css'
import PokeCard from './PokeCard'
import TypeCoverage from './TypeCoverage'
import PokemonSearch from './PokemonSearch'
import AppContext from './Context'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <h1 className="font-bold text-xl">PokeTeam Builder</h1>

      {/* Context Provider for sharing state/data */}
      <AppContext.Provider value={{}}>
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
