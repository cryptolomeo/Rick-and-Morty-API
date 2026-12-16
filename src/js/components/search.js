import {setCurrentSearch, loadPage, cancelActiveRequest, resetSearch, hasActiveFilters} from "../navigation/pageManager";



/**
 * Funcion que se encarga de registrar los eventos de los filtros y
 * dar funcionalidad al boton Clear
 * @returns {void}
 */
export function initSearch() {

  // 1. Seleccionar el input
  const searchName = document.getElementById("search-input");
  const searchStatus = document.getElementById("search-status");
  const searchGender = document.getElementById("search-gender");
  const searchSpecies = document.getElementById("search-species");

  // 2. Declarar variable para conservarla entre pulsacion y pulsacion
  let timer;

  // 3. Escuchar el evento
  // A) Evento Name
  searchName.addEventListener("input", (event) => {
    // Obtener el nombre
    const name = event.target.value.trim();
    // Actualizar filtro
    updateFilter("name", name);
  });

  // B) Evento status
  searchStatus.addEventListener("change", (event) => {
    // Obtener el status
    const status = event.target.value.trim();
    // Actualizar filtro
    updateFilter("status", status);
  });

  // C) Evento gender
  searchGender.addEventListener("change", (event) => {
    // Obtener el gender
    const gender = event.target.value.trim();
    // Actualizar filtro
    updateFilter("gender", gender);
  });

  // D) Evento species
  searchSpecies.addEventListener("input", (event) => {
    // Obtener el species
    const species = event.target.value.trim();
    // Actualizar filtro
    updateFilter("species", species);
  });

  // 4. Seleccionamos boton Clear y añadimos funcionalidad al boton
  const clearButton = document.getElementById("btn-clear");
  clearButton.onclick = clearInput;

  // 5. Actualizamos estado del boton Clear
  updateClearButton();

  // 6. Evento expandir/colapsar filtros
  const buttonExpand = document.getElementById("btn-expand");
  buttonExpand?.addEventListener('click', () => {
    const elementsCollapsibles = document.querySelectorAll(".search__container > .is-collapsible");
    const first = elementsCollapsibles[0];
    const wasHidden = first?.hidden ?? false;;
    // Invertir estado de la propiedad Hidden
    elementsCollapsibles.forEach(e => {
      e.hidden = !wasHidden;
    });
    const iconLeft = document.getElementById("icon-expand-left");
    const iconRight = document.getElementById("icon-expand-right");
    // Cambio visual del boton
    if (wasHidden) {
      iconLeft.textContent = "<";
      iconRight.textContent = ">";
    } else {
      iconLeft.textContent = ">";
      iconRight.textContent = "<";
    }
  });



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

