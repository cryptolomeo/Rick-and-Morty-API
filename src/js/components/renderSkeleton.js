export function renderSkeleton() {
  const template = document.querySelector("#skeleton-template");
  const resultsGrid = document.querySelector("#results-grid");
  const clone = resultsGrid.content.cloneNode(true);

  // 1. Vaciar el contenedor
  resultsGrid.replaceChildren()

  // 2. Repetir 20 veces:
  for (let i = 0; i < 20; i++) {
    console.log(i)
  }
  //    - Clonar el contenido del template
  //    - Añadir la copia al contenedor
}
