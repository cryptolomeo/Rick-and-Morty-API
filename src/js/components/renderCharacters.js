import {createCharacterCard} from "./characterCard.js";
// 1. Prepara el contenedor, eliminando tarjetas actuales. Recibe array de personajes
export function renderCharacters(charactersArr) {
  let resultsGrid = document.getElementById("results-grid");
  if (resultsGrid.hasChildNodes()) {
    resultsGrid.replaceChildren();
    };

  // 2. Recorre array y entrega personaje a personaje a la funcion para devolver tarjeta
  charactersArr.forEach(
    (character) => {
      let card = createCharacterCard(character);
      // 3. Añade tarjeta en el DOM
      resultsGrid.append(card);
    }
  )
  // console.log("flag: end of renderCharacters Function");
};
