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
    // Obtener el texto
    const text = event.target.value.trim()
    // Setter que actualiza variable en pageManager.js
    setCurrentSearch(text);
    // Cancela peticion anterior, en el caso de existir
    cancelActiveRequest();
    // Temporizador para activar carga de la pagina
    clearTimeout(timer); // Limpia ejecuciones anteriores
    timer = setTimeout(loadPage, 500, 1, false);
  });

  // 3. Seleccionamos boton Clear y añadimos funcion al boton
  const clearButton = document.querySelector(".btn__clear");
  clearButton.onclick = clearInput;

  // 5. Actualizamos estado del boton Clear
  updateClearButton();



  /**
   * Funcion que actualiza un filtro de búsqueda y solicita
   * la primera página de resultados.
   *
   * Cancela el temporizador y la petición anteriores para evitar
   * búsquedas innecesarias. Aplica un debounce de 500 ms a los
   * filtros de texto (name y species), mientras que los filtros
   * desplegables (status y gender) se aplican inmediatamente.
   *
   * También actualiza el estado del botón Clear.
   *
   * @param {"name"|"status"|"gender"|"species"} nameFilter
   *   Nombre del filtro que se desea actualizar.
   * @param {string} valueFilter
   *   Nuevo valor del filtro. Una cadena vacía elimina el filtro.
   * @returns {void}
   */
  function updateFilter(nameFilter, valueFilter) {

    // 1.Elimina el temporizador anterior si existiera
    clearTimeout(timer); // Limpia ejecuciones anteriores

    // 2. Cancela la peticion anterior en caso de existir
    cancelActiveRequest();

    // 3. Actualizar la variable en pageManager.js con el setter
    setCurrentSearch(nameFilter, valueFilter);

    // 4. Actualizar estado del Boton Clear
    updateClearButton();

    // 5. Activar carga de la pagina, con o sin debounce
    if (nameFilter === "name" || nameFilter === "species") {
      // Debounce para cargar la pagina
      timer = setTimeout(loadPage, 500, 1, false);
    } else {
      // Carga de la pagina
      loadPage(1,false);
    };
  };



  /**
   * Funcion que limpia la busqueda borrando el campo y cargando la pagina 1.
   * @returns {void}
   */
  function clearInput () {
    // 1. Cancelar el temporizador pendiente.
    clearTimeout(timer);

    // 2. Vacia los filtros
    searchName.value = "";
    searchStatus.selectedIndex = 0; // Selecciona la primera opción
    searchGender.selectedIndex = 0; // Selecciona la primera opción
    searchSpecies.value = "";

    // 3. Borramos los valores del objeto currentSearch
    resetSearch();

    // 4. Actualizamos estado del boton Clear
    updateClearButton();

    // 5. Activamos carga de primera pagina
    loadPage(1, false);
  };



  /**
   * Funcion que habilita/deshabilita el boton Clear en funcion
   * de si hay filtros activos o no.
   * @returns {void}
   */
  function updateClearButton() {
    clearButton.disabled = !hasActiveFilters();
  };
};

