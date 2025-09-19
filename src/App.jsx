import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import PokeCard from './PokeCard'
import TypeCoverage from './TypeCoverage'
import PokemonSearch from './PokemonSearch'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 class="font-bold text-xl">PokeTeam Builder</h1>
      <div class="row-3">
        <div class="grid grid-cols-3 grid-flow-row h-20/100 mt-10 border-black w-full border-2 p-4 rounded-lg flex justify-center items-center gap-4">
          <PokeCard />
          <PokeCard />
          <PokeCard />
          <PokeCard />
          <PokeCard />
          <PokeCard />
        </div>

        <div class="h-60/100 mt-5 border-black w-full border-2 p-4 rounded-lg flex justify-center items-center gap-4">
          <TypeCoverage />
        </div>

        <div class="h-20/100 mt-5 border-black w-full border-2 p-4 rounded-lg flex justify-center items-center gap-4">
          <PokemonSearch />
        </div>
      </div>
    </>
  )
}

export default App
