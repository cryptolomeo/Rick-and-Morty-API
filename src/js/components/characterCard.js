export function createCharacterCard(characterObj) {
  // Crear-Configurar-Ensamblar-Devolver
  // 1. Crear todos los elementos
  let card = document.createElement("div");

  let entity = document.createElement("div");
  let cardId = document.createElement("span");
  let main = document.createElement("div");
  let footer = document.createElement("div");

  let imageContainer = document.createElement("div");
  let content = document.createElement("div");

  let image = document.createElement("img");
  let name = document.createElement("h2");

  function capitalize(word) {
    if (!word) return "";
    return word.charAt(0).toUpperCase() + word.slice(1);
  };

  function createField(estado, valor) {
    let div = document.createElement("div");
    div.className = "card__field";
    let label = document.createElement("p");
    label.className = "card__label";
    let value = document.createElement("p");
    value.className = "card__value";
    label.textContent = estado;
    value.textContent = capitalize(valor);
    div.append(label, value);
    return div;
  }

  // 2. Asignar clases BEM y datos
  card.className = "card";

  entity.className = "card__entity";
  entity.textContent= "ENTITY RECORD // ";
  cardId.className = "card__id";
  cardId.textContent = characterObj.id;
  main.className = "card__main";
  footer.className = "card__footer";
  footer.textContent = "MULTIVERSE DATABASE / CHARACTER DATA";

  imageContainer.className = "card__image-container";
  content.className = "card__content";

  image.className = "card__image";
  image.loading = "lazy";
  image.setAttribute("src", characterObj.image);
  image.setAttribute("alt", characterObj.name);
  name.className = "card__name";
  name.textContent = characterObj.name;

  let fieldStatus = createField("Status", characterObj.status);
  let fieldGender = createField("Gender", characterObj.gender);
  let fieldSpecies = createField("Species", characterObj.species);
  let fieldOrigin = createField("Origin", characterObj.origin?.name);

  // 3. Construir las relaciones
  card.appendChild(entity);
  card.appendChild(main);
  card.appendChild(footer);
  entity.appendChild(cardId);
  main.appendChild(imageContainer);
  main.appendChild(content);
  imageContainer.appendChild(image);
  content.appendChild(name);
  content.appendChild(fieldStatus);
  content.appendChild(fieldGender);
  content.appendChild(fieldSpecies);
  content.appendChild(fieldOrigin);

  // 4. Devolver la tarjeta
  //console.log("flag: returned card");
  return card;
};

