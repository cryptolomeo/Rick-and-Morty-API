import {getCharacters} from "../api/rickMortyAPI";
import {renderCharacters} from "../components/renderCharacters";
import {renderPagination} from "./renderPagination";
import {renderSkeleton} from "../components/renderSkeleton";
import {renderError} from "../components/renderError";

// Variables necesarias:
// Página actual.
let currentPage = 1;
// Variable de estado que indica que se estan cargando datos
let isLoading = false;
// Variable de busqueda que coincide con la de pageManager.js
let currentSearch = "";

/**
 * Funcion Setter que recibe un nombre y lo guarda en la variable de busqueda
 * Sirve para actualizar la variable de busqueda
 */

export function setCurrentSearch(name) {
  currentSearch = name;
}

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
export async function loadPage(page, shouldScroll = true) {
  // Si ya hay una carga no volver a ejecutar
  if (isLoading) {
    return
  }

  // Actualiza variable de estado: cargando
  isLoading = true;

  // Guardar cards para restablecerlas si falla la API
  const resultsGrid = document.getElementById("results-grid");
  const previousCards = resultsGrid.querySelectorAll(".card:not(.card--skeleton)");


  // Manejador de errores por si falla la respuesta de la API
  try {
    // Crear grid de carga con skeleton cards
    renderSkeleton();

    // Desplaza la pantalla hasta el principio del contenedor
    if (shouldScroll) {
      resultsGrid.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

    // Llama a getCharacters(page) y espera su respuesta.
    let data = await getCharacters(page, currentSearch);
    // Obtiene personajes
    let characters = data.results;

    // Pasa los personajes a renderCharacters() para renderizar
    renderCharacters(characters);

    // Actualizar currentPage al valor actual
    currentPage = page;

    // Renderizar paginacion
    renderPagination(currentPage, data.info.pages)


  // Captura el error
  } catch (error) {
    console.error(error);

    if (currentSearch && error.status === 404) {
      // Eliminar  skeletons
      resultsGrid.replaceChildren();
      // Añadir mensaje
      const emptySearch = document.createElement("p");
      emptySearch.textContent = "No results found";
      resultsGrid.appendChild(emptySearch);
      const pagination = document.querySelector(".pagination");
      // Oculta paginacion por si existe en la busqueda anterior
      pagination.hidden = true;

    } else if (previousCards.length) {
      // Reestablecer cards grid con los elementos anteriores
      resultsGrid.replaceChildren(...previousCards);
      alert("No se han podido cargar los personajes de la nueva pagina. Comprueba tu conexión e inténtalo de nuevo.")

    } else {
      // Renderiza texto de error y boton Reload
      renderError(
        resultsGrid,
        () => loadPage(page)
      );
    }


  // Ejecucion al finalizar el manejo de errores.
  } finally {
    // Activar la ejecucion de la funcion
    isLoading = false;
  }
}



/**
 * Funcion que devulve la pagina actual
 * @returns {number}
 */
export function getCurrentPage() {
  return currentPage;
}
