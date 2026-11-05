import "../sass/main.scss";
import {renderConsoleMessages , initConsoleInteraction} from "./components/renderConsoleMessages";
import { loadPage, getCurrentPage } from "./navigation/pageManager";

// ---- Orden de ejecucion ---- //

// 1. Mostrar mensajes uno a uno. Animación de  bienvenida
await renderConsoleMessages();

// 2. Activar interaccion ENTER o TAP
await initConsoleInteraction();

// 3. Ocultar consola
const consoleTexts = document.querySelector(".console__main");
consoleTexts.style.display = 'none';

// 4. Carga del explorador. Primera pagina
await loadPage(1, false);

// 5. Eventos de navegacion
// Funcion()

//REFACTOR
// botones Next, Prev, addition, subtraction y number pages
const paginationNext = document.getElementById("nextPage");
const paginationPrev = document.getElementById("prevPage");
const paginationSubtraction = document.querySelector(".pagination__subtraction");
const paginationAddition = document.querySelector(".pagination__addition");
const paginationNumberPages = document.querySelector(".pagination__pages");

// Evento Next
paginationNext.addEventListener("click",async () => await loadPage(getCurrentPage() +1));

// Evento Prev
paginationPrev.addEventListener("click",async () => await loadPage(getCurrentPage() -1));

// Evento Subtraction: -10 paginas
paginationSubtraction.addEventListener("click",async () => await loadPage(getCurrentPage() -10));

// Evento Addition: +10 páginas
paginationAddition.addEventListener("click",async () => await loadPage(getCurrentPage() +10));

// Evento number Pages
paginationNumberPages.addEventListener("click", async (e) => {
  if (e.target.classList.contains("pagination__number")) {
    await loadPage(Number(e.target.textContent))
  }
});
