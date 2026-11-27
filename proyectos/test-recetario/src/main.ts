import { createCheckbox, createForm, createList, createRecipeItem, createTitle, getElement } from "./components/dom";
import { initialRecipes } from "./services/recipes";
import type { AppState } from "./types/recipe";

const app = getElement("#app", HTMLDivElement);
const title = createTitle("Recetario");
const checkbox = createCheckbox();
const textCegetarian = document.createElement("p");
textCegetarian.textContent = "Solo vegetarianas";

const form = createForm();
const resume = document.createElement("p");
const list = createList();

app.append(title, form, checkbox, textCegetarian, resume, list);

let state: AppState = {
  recipes: initialRecipes,
  onlyVegetarian: false,
};

function render(): void {
  checkbox.checked = state.onlyVegetarian;

  const visible = state.onlyVegetarian ? state.recipes.filter((r) => r.vegetarian) : state.recipes;

  const items = visible.map((r) => createRecipeItem(r, console.log));
  list.replaceChildren(...items);

  if (visible.length === 0) {
    resume.textContent = "0 recetas";
    return;
  }

  const totalMinutes = visible.reduce((sum, r) => sum + r.minutes, 0);
  const average = Math.round(totalMinutes / visible.length);
  resume.textContent = `${visible.length} recetas · tiempo medio: ${average} min`;
}
render()


