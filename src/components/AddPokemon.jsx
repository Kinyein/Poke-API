import { useState } from "react";

export function AddPokemon({ isOpen, openCloseForm }) {
  const className = isOpen ? 'add-pokemon-form open' : 'add-pokemon-form';
  const [postResult, setPostResult] = useState({type: '', message: ''});

  const postPokemon = async (event) => {
    event.preventDefault();
    const pokemonData = Object.fromEntries(new FormData(event.target));
    console.log('pokemonData :', pokemonData);
    postPokemon('http://18.116.251.176:81/api/pokemons/', pokemonData)
      .then(response => {
        setPostResult({type: 'success', message: 'Pokemon added successfully!'});
        openCloseForm();
      })
      .catch(error => {
        setPostResult({type: 'error', message: `Error adding pokemon: ${error.message}`});
      });
  }

  return (
    <form className={className} onSubmit={postPokemon}>
      <p>{postResult.message}</p>
      <button className="closeForm" onClick={openCloseForm}>Close</button>
      <div className="form-field">
        <label htmlFor="name">Name</label>
        <input required type="text" name="name"/>
      </div>
      <div className="form-field">
        <label htmlFor="base_experience">Base experience</label>
        <input required type="number" name="base_experience"/>
      </div>
      <div className="form-field">
        <label htmlFor="height">Height</label>
        <input required type="number" name="height" />
      </div>
      <div className="form-field">
        <label htmlFor="weight">Weight</label>
        <input required type="number" name="weight"/>
      </div>
      <div className="form-field">
        <label htmlFor="main_type">Main type</label>
        <input required type="text" name="main_type"/>
      </div>

      <button >Add pokemon</button>
    </form>
  )
}