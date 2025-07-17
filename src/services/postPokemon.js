export async function postPokemon(url, newPokemon, updatePostResult) {
  try {
    const response = await fetch(url, { 
      method: 'POST',
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newPokemon)
    });

    if (!response.ok) {
      updatePostResult('error', `Error: ${response.statusText}`);
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const result = await response.json();
    updatePostResult('success', 'Pokemon added successfully!');
    return result;
  } catch (error) {
    console.error("Error:", error);
    updatePostResult('error', `Error adding pokemon: ${error.message}`);
    return error
  }
}