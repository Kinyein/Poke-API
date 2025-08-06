import '../styles/pokeCards/cards.css'

export function PokeCard({ name, sprite, abilities, stats, type, weight, height }) {

  return (
    <div className="poke-card">
      <h3 className="name">{name}</h3>
      <img src={sprite} alt={name} />
      <div className="pokemon-info">
        <details>
          <summary>Abilities:</summary>
          <ul className="abilities">
            {
              abilities?.map((ability, index) => (
                <li key={index}>{ability.ability.name}</li>
              ))
            }
          </ul>
        </details>

        <details>
          <summary>Stats:</summary>
          <ul>
            {
              stats?.map((stat, index) => (
                <li key={index}>
                  <p>{stat.stat.name}</p>
                  <ul>
                    <li>Base stat: {stat.base_stat}</li>
                    <li>Effort: {stat.effort}</li>
                  </ul>
                </li>
              ))
            }
          </ul>
        </details>

        <details>
          <summary>Type:</summary>
          <ul>
            {
              type?.map((t, index) => (
                <li key={index}>{t.type.name}</li>
              ))
            }
          </ul>
        </details>
        
        <p>Weight: {weight}</p>
        <p>Height: {height}</p>
      </div>
    </div>
  )
}