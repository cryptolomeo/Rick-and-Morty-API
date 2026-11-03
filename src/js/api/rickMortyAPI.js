// Characters
export async function getCharacters(page = 1) {
  const url = new URL("https://rickandmortyapi.com/api/character");

  // Añade el parametro page con el numero de pagina correspondiente a cargar.
  url.searchParams.set("page", page);

  const response = await fetch(url);

  // Lanza un error cuando la respuesta HTTP no es correcta.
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
