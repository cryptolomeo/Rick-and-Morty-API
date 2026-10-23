import "./sass/main.scss";
import {getCharacters} from "./js/api/rickMortyAPI";
import {renderCharacters} from "./js/components/renderCharacters";

let data = await getCharacters();
let characters = data.results;
console.log('Array Characters:',characters);

//let resultsGrid = document.getElementById("results-grid");
let render = renderCharacters(characters);
render();
console.log(render);
