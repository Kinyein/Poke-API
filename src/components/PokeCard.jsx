import { useState } from "react"
import { getPokemon } from "../services/getPokemon"

export function PokeCard({name, sprite, abilities, stats, type, weight, height}) {

  return (
    <div className="poke-card">
      <h3 className="name">{name}</h3>
        <img src={sprite} alt={name} />
        <div className="pokemon-info">
          <h4>Abilities:</h4>
          <ul className="abilities">
            {
              abilities?.map((ability, index) => (
                <li key={index}>{ability.ability.name}</li>
              ))
            }
          </ul>

          <h4>Stats:</h4>
          <ul>
            {
              stats?.map((stat, index) => (
                <li key={index}>
                    <li>{stat.stat.name}</li>
                  <ul>
                    <li>Base stat: {stat.base_stat}</li>
                    <li>Effort: {stat.effort}</li>
                  </ul>
                </li>
              ))
            }
          </ul>
          
          <h4>Type:</h4>
          <ul>
            {
              type?.map((t, index) => (
                <li key={index}>{t.type.name}</li>
              ))
            }
          </ul>
          <p>Weight: {weight}</p>
          <p>Height: {height}</p>
        </div>
    </div>
  )
}