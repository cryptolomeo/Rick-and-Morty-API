import {getCharacters} from "../api/rickMortyAPI";
import {renderCharacters} from "../components/renderCharacters";
import {renderPagination} from "./renderPagination";
import {renderSkeleton} from "../components/renderSkeleton";
import {renderError} from "../components/renderError";

// Variables necesarias:
// Página actual.
let currentPage = 1;
// Objeto de busqueda que coincide con la de pageManager.js
let currentSearch = {
      name : "",
      status : "",
      gender : "",
      species : ""
    };
// Variable para conservar el controlador de la petición activa
let activeController = null;
// Conserva las últimas tarjetas de personajes cargadas correctamente
let lastRenderedCards = [];



/**
 * Funcion Setter que recibe un filtro y un valor.
 * Asigna el valor de filtro en el objeto de busqueda.
 * Sirve para actualizar el objeto de busqueda.
 */
export function setCurrentSearch(filter, value ) {
  // Comprueba que la propiedad de filtro existe
  if (filter in currentSearch) {
    // Actualiza el valor del filtro
    currentSearch[filter] = value;
  }
};



/**
 * Funcion que comprueba si existe algun filtro relleno
 * y devuelve un booleano
 * True: filtro relleno
 * False: filtro vacio
 * @returns {Boolean}
 */
export function hasActiveFilters() {
  const values = Object.values(currentSearch);
  return values.some(e => e)
}



/**
 * Funcion que borra el valor de las propiedades de currentSearch
 * @returns {void}
 */
export function resetSearch() {
  currentSearch.name = "";
  currentSearch.status = "";
  currentSearch.gender = "";
  currentSearch.species = "";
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
  // PROTECCION 1: cancelar la petición anterior
  // Aborta peticion anterior si existiera
  if (activeController) {
    activeController.abort();
  }

  // Crear controlador para petición nueva
  // 1. controller permanece asociado a su propia ejecución (variable local -> declarada dentro)
  const controller = new AbortController();
  // 2. activeController se actualiza cada vez que comienza una petición nueva (variable global -> declarada fuera)
  activeController = controller; // Peticion reciente
  // Aclaración: Comparándolos podemos saber si una petición sigue siendo la actual. Bloque FINALLY

  // Selecciona el contenedos donde se renderizan las cards
  const resultsGrid = document.getElementById("results-grid");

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
    let data = await getCharacters(
      page,
      currentSearch,
      controller.signal // señal del controlador local: controller
    );

    // PROTECCION 2: evitar renderizados desactualizados
    // Si esta petición ya no es la activa, detener la ejecución
    // Evitamos que una peticion antigua modifique currentPage,
    //  lastRenderCards o la paginacion
    if (activeController !== controller) {
      return;
    }

    // Obtiene personajes
    let characters = data.results;

    // Pasa los personajes a renderCharacters() para renderizar
    renderCharacters(characters);

    // Almacena las tarjetas renderizadas y poder recuperarlas
    lastRenderedCards = [...resultsGrid.querySelectorAll(".card:not(.card--skeleton)")]

    // Actualizar currentPage al valor actual
    currentPage = page;

    // Renderizar paginacion
    renderPagination(currentPage, data.info.pages)


  // Captura el error
  } catch (error) {
    // PROTECCION 3: gestionar una cancelación
    // Si hemos cancelado voluntariamente la petición,
    // terminamos esta ejecución sin mostrar ningún error.
    if (error.name === "AbortError") {
      // Sin return entraria en el bucle if y mostraria el caso C o el B
      return;
    }

    // Proteccion 4: errores de peticiones obsoletas
    if (activeController !== controller) {
      return;
    }

    // La propiedad status se la pasamos en la peticion HTTP de getCharacters()
    console.error(`
      -Nombre: ${error.name}
      -Estado: ${error.status}
      -Error: ${error}`
    );

    // A. Busqueda actual que no encuentra resultados
    // Un campo del filtro relleno && error 404
    if (hasActiveFilters() && error.status === 404) {
      // Eliminar  skeletons
      resultsGrid.replaceChildren();
      // Añadir mensaje
      const emptySearch = document.createElement("p");
      emptySearch.textContent = "No results found";
      resultsGrid.appendChild(emptySearch);
      const pagination = document.querySelector(".pagination");
      // Oculta paginacion por si existe en la busqueda anterior
      pagination.hidden = true;

    // B. Error en la API que restaura pagina anterior
    } else if (lastRenderedCards.length) {
      // Reestablecer cards grid con los elementos anteriores
      // Spread operator porque la f() requiere nodos
      // Ej: resultsGrid.replaceChildren(card1, card2, card3);
      // Se expande el array
      resultsGrid.replaceChildren(...lastRenderedCards);
      alert("No se han podido cargar los personajes de la nueva pagina. Comprueba tu conexión e inténtalo de nuevo.")

    // C. Error en la carga de la primera página de la API (no hay anterior)
    } else {
      // Renderiza texto de error y boton Reload
      renderError(
        resultsGrid,
        () => loadPage(page)
      );
    }


  // Ejecucion al finalizar el manejo de errores.
  } finally {
    // PROTECCIÓN 5: estado de carga
    // Solo la petición más reciente puede finalizar el estado
    // de carga y liberar el controlador activo.
    // Ultima peticion activa = Peticion actual
    if (activeController === controller) {
      activeController = null;
    }
  }
}



/**
 * Funcion que devulve la pagina actual
 * @returns {number}
 */
export function getCurrentPage() {
  return currentPage;
}



/**
 * Cancela la petición activa si existe.
 * No inicia ninguna petición nueva.
 */
export function cancelActiveRequest() {
  if (activeController) {
    activeController.abort();
  }
}
