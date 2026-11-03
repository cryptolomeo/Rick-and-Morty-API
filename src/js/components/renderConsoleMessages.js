/**
* Funcion que renderiza los mensajes de la consola,
* con un intervalo de tiempo entre mensaje y mensaje.
*/
export async function renderConsoleMessages() {
  // Copia los mensajes
  const messages = document.querySelectorAll(".console__body > *");
  const messagesContainer = document.querySelector(".console__body");

  // Eliminar mensajes de la consola, para crearla con el temporizador
  messagesContainer.replaceChildren();

  // Promesa que se resuelve al finalizar el setTimeout
  const promise = new Promise((resolve) => {
    messages.forEach((message, index) => {
      setTimeout(() => {
        messagesContainer.appendChild(message)

        if (index === messages.length - 1) {
          resolve();
        };
      }, (index + 1) * 500); // Mensajes progresivos
    });
  });

  await promise;
};


/**
 * Funcion que crea una promesa para detectar que se pulsa una tecla o se hace click. Devuelve una promesa que debe ser esperada para continuear con la ejecucion del codigo.
 * @returns {Promise}
 * La funcion va sin 'async' porque devolvemos una promesa.
 */
export function initConsoleInteraction() {
  const promise = new Promise((resolve) => {
    // Funcion que elimina escuchador del Click
    function handleKeydown() {
      document.removeEventListener("click",handleClick);
      resolve();
    }

    // Funcion que elimina escuchador Keydown
    function handleClick() {
      document.removeEventListener("keydown", handleKeydown);
      resolve();
    }

    // Escuchador de Keydown que elimina el escuchador de Click
    document.addEventListener(
      "keydown",
      handleKeydown,
      { once: true }
    );

    // Escuchador de Click que elimina el escuchador de Keydown
    document.addEventListener(
      "click",
      handleClick,
      { once: true }
    );
  });

  return promise;
};
