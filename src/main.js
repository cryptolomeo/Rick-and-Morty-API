import "./sass/main.scss";
import {getCharacters} from "./js/api/rickMortyAPI";
import {renderCharacters} from "./js/components/renderCharacters";

// Declara let currentPage = 1.
let currentPage = 1;


/**
 * Coordina la carga y el renderizado de una página de personajes.
 * Actúa como "director de orquesta": no construye tarjetas ni conoce
 * los detalles de la API, solo llama a las funciones que ya hacen ese trabajo.
 * @async
 * @param {number} page - Número de página a cargar (empezando en 1).
 * @returns {Promise<void>} No devuelve nada; el efecto es el renderizado en el DOM.
 * @throws {Error} Si la petición a la API falla o la respuesta no tiene el formato esperado.
 *
 * @example
 * // Cargar la primera página
 * await loadPage(1);
 */
async function loadPage(page) {
  // Llama a getCharacters(page) y espera su respuesta.
  let data = await getCharacters(page);
  // Obtiene personajes
  let characters = data.results;
  // Pasa los personajes a renderCharacters() para renderizar
  renderCharacters(characters);

}

// Llamada a loadPage(currentPage) para mostrar la primera página.
await loadPage(currentPage);
