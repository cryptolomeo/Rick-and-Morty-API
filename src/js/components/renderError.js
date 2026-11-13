/**
 * Funcion que crea un mensaje de error con un boton para recargar y lo introduce en el DOM
 */
export function renderError(resultsGrid, onRetry) {
  // Crear-Configurar-Ensamblar-Devolver
  // 1. Crear elementos
  const container = document.createElement('div');
  const text = document.createElement('p');
  const button = document.createElement('button');

  // 2. Configurar elementos
  text.textContent = 'No se han podido cargar los personajes. Comprueba tu conexión e inténtalo de nuevo.';
  button.textContent= "Reintentar";
  button.className = 'btn btn--reload';
  button.onclick = onRetry;

  // 3. Ensamblar elementos
  container.append(text, button);

  // 4. Introducir en el DOM
  resultsGrid.replaceChildren(container);
};
