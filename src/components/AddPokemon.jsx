import { useState } from "react";
import { postPokemon } from "../services/postPokemon";

export function AddPokemon({ isOpen, openCloseForm }) {
  const className = isOpen ? 'add-pokemon-form open' : 'add-pokemon-form';
  const [postResult, setPostResult] = useState({type: '', message: ''});

  const updatePostResult = (type, message) => {
    setPostResult({type, message});
    setTimeout(() => {
      setPostResult({type: '', message: ''});
    }, 3000);
  }

  const sendPokemon = async (e) => {
    e.preventDefault();
    
    const pokemonData = Object.fromEntries(new FormData(e.target));
    for (const key in pokemonData) {
      if (!pokemonData[key]) {
        updatePostResult('error', `El campo "${key}" no puede estar vacío.`);
        return;
      }
    }
    pokemonData.id = Math.floor(Math.random() * 10000);
    await postPokemon('http://18.116.251.176:81/api/pokemons/', pokemonData, updatePostResult);
  }

  return (
    <form className={className} onSubmit={sendPokemon}>
      { postResult.message.length > 0 && <p>{postResult.message}</p>}
      <button type="button" className="closeForm" onClick={openCloseForm}>Close</button>
      <div className="form-field">
        <label htmlFor="name">Name</label>
        <input  type="text" name="name"/>
      </div>
      <div className="form-field">
        <label htmlFor="base_experience">Base experience</label>
        <input  type="number" name="base_experience"/>
      </div>
      <div className="form-field">
        <label htmlFor="height">Height</label>
        <input  type="number" name="height" />
      </div>
      <div className="form-field">
        <label htmlFor="weight">Weight</label>
        <input  type="number" name="weight"/>
      </div>
      <div className="form-field">
        <label htmlFor="main_type">Main type</label>
        <input  type="text" name="main_type"/>
      </div>

      <button type="submit">Add pokemon</button>
    </form>
  )
}