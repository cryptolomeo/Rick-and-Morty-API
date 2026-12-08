// Characters
/**
 * Obtiene una lista paginada de personajes de la API de Rick and Morty.
 *
 * @param {number} [page=1] - Número de página a consultar.
 * @param {string} [name=""] - Nombre del personaje para filtrar (opcional).
 * @returns {Promise<Object>} Promesa que resuelve con los datos de la API.
 */
export async function getCharacters(page = 1, filter = {}, signal) {
  const url = new URL("https://rickandmortyapi.com/api/character");

  // Añade el parametro page con el numero de pagina correspondiente a cargar.
  url.searchParams.set("page", page);

  // Contruye la url con los parametros del objeto filter
  for (const [key, value] of Object.entries(filter)) {
    if (value) {
      url.searchParams.set(key, value);
    }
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
