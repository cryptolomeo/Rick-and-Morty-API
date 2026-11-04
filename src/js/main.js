import "../sass/main.scss";
import {getCharacters} from "./api/rickMortyAPI";
import {renderCharacters} from "./components/renderCharacters";
import {renderPagination} from "./navigation/renderPagination";
import {renderConsoleMessages , initConsoleInteraction} from "./components/renderConsoleMessages";

// REFACTOR
// Declara let currentPage = 1.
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

  // Actualiza variable de estado
  isLoading = true;

  try {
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

    // Desplaza la pantalla hasta el principio del contenedor
    const resultsGrid = document.getElementById("results-grid");
    if (shouldScroll) {
      resultsGrid.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

  } catch (error) {
    console.error(error);
  } finally {
    // Activar la ejecucion de la funcion
    isLoading = false;
  }
}




// ---- Orden de ejecucion ---- //

// 1. Mostrar mensajes uno a uno. Animación de  bienvenida
await renderConsoleMessages();

// 2. Activar interaccion ENTER o TAP
await initConsoleInteraction();

// 3. Ocultar consola
const consoleTexts = document.querySelector(".console__main");
consoleTexts.style.display = 'none';

// 4. Carga del explorador. Primera pagina
await loadPage(currentPage, false);

// 5. Eventos de navegacion
// Funcion()

//REFACTOR
// botones Next, Prev, addition, subtraction y number pages
const paginationNext = document.getElementById("nextPage");
const paginationPrev = document.getElementById("prevPage");
const paginationSubtraction = document.querySelector(".pagination__subtraction");
const paginationAddition = document.querySelector(".pagination__addition");
const paginationNumberPages = document.querySelector(".pagination__pages");

// Evento Next
paginationNext.addEventListener("click",async () => await loadPage(currentPage +1));

// Evento Prev
paginationPrev.addEventListener("click",async () => await loadPage(currentPage -1));

// Evento Subtraction
paginationSubtraction.addEventListener("click",async () => await loadPage(currentPage -10));

// Evento Addition
paginationAddition.addEventListener("click",async () => await loadPage(currentPage +10));

// Evento number Pages
paginationNumberPages.addEventListener("click", async (e) => {
  if (e.target.classList.contains("pagination__number")) {
    await loadPage(Number(e.target.textContent))
  }
});
