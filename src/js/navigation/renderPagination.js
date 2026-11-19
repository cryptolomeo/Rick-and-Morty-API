export function renderPagination(currentPage, totalPages) {

  // Hace visible los botones de navegacion y el buscador en caso de estar ocultos
  const paginationButtons = document.querySelector(".pagination");
  paginationButtons.hidden = false;
  const searchComponent = document.querySelector(".search");
  searchComponent.hidden = false;

  // Oculta botones si hay una página solamente
  paginationButtons.hidden = totalPages <= 1;
  // Aborta ejecucion para no crear paginacion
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
  paginationNext.disabled = currentPage === totalPages;

  // Activar/desactivar «-10»
  const paginationSubtraction = document.querySelector(".pagination__subtraction");
  paginationSubtraction.disabled = currentPage < 11;

  // Activar/desactivar «+10»
  const paginationAddition = document.querySelector(".pagination__addition");
  paginationAddition.disabled = currentPage > totalPages - 10;

  // Dibujar números de página
  // 1. Crear elementos
  let paginationPages = document.querySelector(".pagination__pages");
  let buttonA = document.createElement("button");
  let buttonB = document.createElement("button");
  let buttonC = document.createElement("button");
  let buttonD = document.createElement("button");
  let buttonE = document.createElement("button");
  const buttonArray = [buttonA, buttonB, buttonC, buttonD, buttonE];

  // 2. Asignar clases y datos
  buttonArray.forEach(
    b => b.className = "btn pagination__number"
  );

  paginationPages.replaceChildren(); // Vacia paginacion
  if (currentPage <= 3) {
    buttonA.textContent = 1;
    buttonB.textContent = 2;
    buttonC.textContent = 3;
    buttonD.textContent = 4;
    buttonE.textContent = 5;
    buttonArray.find(b => b.textContent === String(currentPage))?.classList.add("pagination__number--active");

  } else if (currentPage >= totalPages - 2) {
    buttonA.textContent = totalPages - 4;
    buttonB.textContent = totalPages - 3;
    buttonC.textContent = totalPages - 2;
    buttonD.textContent = totalPages - 1;
    buttonE.textContent = totalPages;
    buttonArray.find(b => b.textContent === String(currentPage))?.classList.add("pagination__number--active");

  } else {
    buttonA.textContent = currentPage - 2;
    buttonB.textContent = currentPage - 1;
    buttonC.textContent = currentPage;
    buttonC.classList.add("pagination__number--active");
    buttonD.textContent = currentPage + 1;
    buttonE.textContent = currentPage + 2;
  };

  // 3. Construir las relaciones
  buttonArray.forEach(
    b => paginationPages.appendChild(b)
  );
}
