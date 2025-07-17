import './App.css'
import { useEffect, useState } from 'react';
import { PokeCard } from './components/PokeCard';
import { getPokemon } from './services/getPokemon';
import { postPokemon } from './services/postPokemon';
import { AddPokemon } from './components/AddPokemon';

function App() {
  const [pokemonData, setPokemonData] = useState([]);
  const [openForm, setOpenForm] = useState(false);

  const fetchPokemonData = () => {
    getPokemon('https://pokeapi.co/api/v2/pokemon').then(response => {
      const newPokemonList = [...pokemonData];
      response.results?.forEach(pokemon => {
        getPokemon(pokemon.url).then(data => {
          newPokemonList.push(data);
        });
      })
      setPokemonData(newPokemonList);
    });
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
          <button onClick={openCloseForm}>Add pokemon</button>
        </nav>
      </header>

      <main>
        <h1>Pokemon and its characteristics</h1>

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
