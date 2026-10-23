// Characters
export async function getCharacters() {
  const response = await fetch(
    new URL("https://rickandmortyapi.com/api/character")
  );

  if (!response.ok) {
    throw new Error("Error al obtener personajes");
  }

  const data = await response.json();

  return data
};

// Locations
async function getLocations() {
  const response = await fetch(
    new URL("https://rickandmortyapi.com/api/location")
  );

  if (!response.ok) {
    throw new Error("Error al obtener personajes");
  }

  const data = await response.json();

  return data
};

// Episodes
async function getEpisodes() {
  const response = await fetch(
    new URL("https://rickandmortyapi.com/api/episode")
  );

  if (!response.ok) {
    throw new Error("Error al obtener personajes");
  }

  const data = await response.json();

  return data
};
