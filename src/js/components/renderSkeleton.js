export function renderSkeleton() {
  const template = document.querySelector("#skeleton-template");
  const resultsGrid = document.querySelector("#results-grid");

  // 1. Vaciar el contenedor
  resultsGrid.replaceChildren()

  // 2. Repetir 20 veces:
  for (let i = 0; i < 20; i++) {
    //    - Clonar el contenido del template
    const clone = template.content.cloneNode(true);

    //    - Añadir la copia al contenedor
    resultsGrid.appendChild(clone);
  }
}
