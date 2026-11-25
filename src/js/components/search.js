import {setCurrentSearch, loadPage, cancelActiveRequest} from "../navigation/pageManager";
/**
 * Funcion que se encarga de registrar el evento en el input
 * @returns {void}
 */
export function initSearch() {
  // 1. Seleccionar el input
  const searchInput = document.getElementById("search-input");

  // Declarar variable para conservarla entre pulsacion y pulsacion
  let timer;

  // 2. Escuchar el evento input
  searchInput.addEventListener("input", (event) => {
    // 3. Obtener el texto
    const text = event.target.value.trim()
    // 4. Setter que actualiza variable en pageManager.js
    setCurrentSearch(text);
    // 5. Cancela peticion anterior, en el caso de existir
    cancelActiveRequest();
    // 6. Temporizador para activar carga de la pagina
    clearTimeout(timer); // Limpia ejecuciones anteriores
    timer = setTimeout(loadPage, 500, 1, false);
  });
}


/**
 * Usuario escribe "Rick"
          ↓
 * Evento input
          ↓
 * text = "Rick"
          ↓
 * setCurrentSearch("Rick")
          ↓
 * currentSearch = "Rick"
 */
