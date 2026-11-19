import "../sass/main.scss";
import {renderConsoleMessages , initConsoleInteraction} from "./components/renderConsoleMessages";
import {loadPage} from "./navigation/pageManager";
import {initPaginationEvents} from "./navigation/initPaginationEvents";
import {initSearch} from "./components/search";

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

// 5. Eventos de navegacion y busqueda
initPaginationEvents();
initSearch();
