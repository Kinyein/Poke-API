import './App.css'
import { useEffect, useState } from 'react';
import { PokeCard } from './components/PokeCard';
import { getPokemon } from './services/getPokemon';
import { postPokemon } from './services/postPokemon';
import { AddPokemon } from './components/AddPokemon';

function App() {
  const [pokemonData, setPokemonData] = useState([]);
  const [openForm, setOpenForm] = useState(false);

  const fetchPokemonData = async () => {
    const response = await getPokemon('https://pokeapi.co/api/v2/pokemon');
    const promises = response.results?.map(pokemon => getPokemon(pokemon.url));
    const allPokemonData = await Promise.all(promises);
    setPokemonData(allPokemonData);
  }

  const openCloseForm = () => {
    setOpenForm(!openForm);
  }

  useEffect(() => {
    fetchPokemonData();
  }, [])

  return (
    <div>
      <header>

        <nav>
          <h1>Pokemon and its characteristics</h1>
          <button onClick={openCloseForm}>Add pokemon</button>
        </nav>
      </header>

      <main>
        <div className='poke-cards'>
        {
          pokemonData?.map((pokemon, index) => (
            <PokeCard 
              key={pokemon.name} 
              name={pokemon.name} 
              sprite={pokemon.sprites.other['official-artwork'].front_default}
              abilities={pokemon.abilities} 
              stats={pokemon.stats} 
              type={pokemon.types}
              weight={pokemon.weight}
              height={pokemon.height}
            />
          ))
        }
        </div>

        <AddPokemon isOpen={openForm} openCloseForm={openCloseForm} />
      </main>
    </div>
  )
}

export default App
