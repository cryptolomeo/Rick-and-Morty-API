// Characters
/**
 * Obtiene una lista paginada de personajes de la API de Rick and Morty.
 *
 * @param {number} [page=1] - Número de página a consultar.
 * @param {string} [name=""] - Nombre del personaje para filtrar (opcional).
 * @returns {Promise<Object>} Promesa que resuelve con los datos de la API.
 */
export async function getCharacters(page = 1, name = "", signal) {
  const url = new URL("https://rickandmortyapi.com/api/character");

  // Añade el parametro page con el numero de pagina correspondiente a cargar.
  url.searchParams.set("page", page);

  // Si el usuario escribe para buscar
  if (name) {
    url.searchParams.set("name", name);
  }

  // Llamada a la API con una señal para abortar llamada
  const response = await fetch(url, {signal});

  // Lanza un error cuando la respuesta HTTP no es correcta.
  if (!response.ok) {
  // Crear el error con su mensaje y código HTTP
  const error = new Error(
    `Error al obtener personajes. Código: ${response.status}`
  );

  // Guardar el código HTTP como propiedad del error
  error.status = response.status;

  // Lanzar el error
  throw error;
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
