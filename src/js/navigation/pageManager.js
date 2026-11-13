import {getCharacters} from "../api/rickMortyAPI";
import {renderCharacters} from "../components/renderCharacters";
import {renderPagination} from "./renderPagination";
import {renderSkeleton} from "../components/renderSkeleton";

// Variables necesarias:
// Página actual.
let currentPage = 1;
// Variable de estado que indica que se estan cargando datos
let isLoading = false;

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
export async function loadPage(page , shouldScroll = true) {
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
    let data = await getCharacters(page);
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
    if (previousCards.length) {
      // Reestablecer cards grid con los elementos anteriores
      resultsGrid.replaceChildren(...previousCards);
      alert("No se han podido cargar los personajes de la nueva pagina. Comprueba tu conexión e inténtalo de nuevo.")

    } else {
      // Crear texto y boton
      const container = document.createElement('div');
      const text = document.createElement('p');
      text.textContent = 'No se han podido cargar los personajes. Comprueba tu conexión e inténtalo de nuevo.';
      const button = document.createElement('button');
      button.textContent= "Reintentar";
      button.className = 'btn';
      button.onclick = () => loadPage(1);
      container.append(text, button);
      resultsGrid.replaceChildren(container);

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
