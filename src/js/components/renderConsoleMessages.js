/**
* Funcion que renderiza los mensajes de la consola,
* con un intervalo de tiempo entre mensaje y mensaje.
*/
export async function renderConsoleMessages() {
  const messages = document.querySelectorAll(".console__body > *");
  const messagesContainer = document.querySelector(".console__body");

  // Eliminar mensajes de la consola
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
