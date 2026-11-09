import { loadPage, getCurrentPage } from "./pageManager";
export function initPaginationEvents() {
  // Selecciona botones Next, Prev, addition, subtraction y number pages
  const paginationNext = document.getElementById("nextPage");
  const paginationPrev = document.getElementById("prevPage");
  const paginationSubtraction = document.querySelector(".pagination__subtraction");
  const paginationAddition = document.querySelector(".pagination__addition");
  const paginationNumberPages = document.querySelector(".pagination__pages");

  // Escuchadores de eventos:
  // 1. Evento Next
  paginationNext.addEventListener("click",async () => await loadPage(getCurrentPage() +1));

  // 2. Evento Prev
  paginationPrev.addEventListener("click",async () => await loadPage(getCurrentPage() -1));

  // 3. Evento Subtraction: -10 paginas
  paginationSubtraction.addEventListener("click",async () => await loadPage(getCurrentPage() -10));

  // 4. Evento Addition: +10 páginas
  paginationAddition.addEventListener("click",async () => await loadPage(getCurrentPage() +10));

  // 5. Evento number Pages
  paginationNumberPages.addEventListener("click", async (e) => {
    if (e.target.classList.contains("pagination__number")) {
      await loadPage(Number(e.target.textContent))
    }
  });

}
