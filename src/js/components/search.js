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

  // Seleccionamos boton Clear
  const clearButton = document.querySelector(".btn__clear");

  // Añadimos funcion al boton
  clearButton.onclick = clearInput;



  /**
   * Funcion que limpia la busqueda borrando el campo y cargando la pagina 1.
   * @returns {void}
   */
  function clearInput () {
    // 1. Comprobar si el buscador está vacío.
    if (!searchInput.value) {
      return
    }

    // 2. Cancelar el temporizador pendiente.
    clearTimeout(timer);

    // 3. Vacia el input
    searchInput.value = "";

    // 4. Usamos setter para vaciar variable de pageManager.js
    setCurrentSearch("");

    // 5. Activamos carga de primera pagina
    loadPage(1, false);

  }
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
