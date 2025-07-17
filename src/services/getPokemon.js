export async function getPokemon(url) {
  const response = await fetch(url);
  const data = await response.json();

  return data;
}