export function renderPagination(currentPage, totalPages) {

  // Hace visible los botones de navegacion
  const paginationButtons = document.querySelector(".pagination");
  paginationButtons.hidden = false;

  // Mostrar el buscador
  const searchComponent = document.querySelector(".search");
  searchComponent.hidden = false;

  // Oculta botones si hay una página solamente
  paginationButtons.hidden = totalPages <= 1;

  // No continuar si no hay más páginas disponibles
  if (totalPages <= 1) {
    return;
  }

  // Actualizar texto «Página X»
  let spanCurrentPage = document.querySelector(".pagination__current");
  spanCurrentPage.textContent = `Página ${currentPage}`;

  // Activar/desactivar «Anterior»
  const paginationPrev = document.getElementById("prevPage");
  paginationPrev.disabled = currentPage === 1;

  // Activar/desactivar «Siguiente»
  const paginationNext = document.getElementById("nextPage");
  paginationNext.disabled = currentPage >= totalPages;

  // Activar/desactivar «-10»
  const paginationSubtraction = document.querySelector(".pagination__subtraction");
  paginationSubtraction.disabled = currentPage < 11;

  // Activar/desactivar «+10»
  const paginationAddition = document.querySelector(".pagination__addition");
  paginationAddition.disabled = currentPage > totalPages - 10;

  // ---- //
  // Número máximo de botones numéricos que queremos mostrar.
  // Si existen menos de 5 páginas, se mostrarán solo las disponibles.
  const visiblePages = 5;

  // Calcula el número de la primera página que aparecerá en la paginación.
  const startPage = Math.max(
    1, // Límite inferior: nunca podemos empezar antes de la página 1.

    Math.min(
      currentPage - 2, // Intenta colocar la página actual en el centro de los 5 botones.

      totalPages - visiblePages + 1 // Evita que los botones sobrepasen la última página.
    )
  );

  // Calcula el número de la última página que aparecerá en la paginación.
  const endPage = Math.min(
    totalPages, // Límite superior: nunca podemos superar el total de páginas.

    startPage + visiblePages - 1 // Permite mostrar un máximo de 5 páginas desde startPage.
  );

  const paginationPages = document.querySelector(".pagination__pages");

  // Elimina los botones numéricos anteriores
  paginationPages.replaceChildren();

  // Crea un botón por cada página dentro del rango calculado
  for (let page = startPage; page <= endPage; page++) {

    // 1. Crear un botón
    let buttonNumber = document.createElement("button");

    // 2. Asignarle las clases
    buttonNumber.className = "btn pagination__number";

    // 3. Introducir el número de página
    buttonNumber.textContent = page;

    // 4. Marcarlo como activo si corresponde
    if (page === currentPage) {
     buttonNumber.classList.add("pagination__number--active");
    }

    // 5. Añadirlo al contenedor
    paginationPages.appendChild(buttonNumber);
  }
}
