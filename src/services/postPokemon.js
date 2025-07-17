export async function postPokemon(url, newPokemon) {
  const response = await fetch(url, { 
    method: 'POST',
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(newPokemon)
  })
    .then((response) => {
      if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.json();
    })
    .then((result) => console.log("Success:", result))
    .catch((error) => console.error("Error:", error));
}