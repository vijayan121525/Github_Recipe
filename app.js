let currentFilter = "ALL";
let currentSort = null;

function filterRecipes(recipes, filterType) {
  if (filterType === "ALL") return recipes;

  if (filterType === "Quick") {
    return recipes.filter(recipe => recipe.time < 30);
  }

  return recipes.filter(recipe => recipe.difficulty === filterType);
}

function sortRecipes(recipes, sortType) {
  if (!sortType) return recipes;

  const sorted = [...recipes]; // clone to avoid mutation

  if (sortType === "NAME") {
    return sorted.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (sortType === "TIME") {
    return sorted.sort((a, b) => a.time - b.time);
  }

  return recipes;
}

function updateDisplay() {
  const filtered = filterRecipes(recipes, currentFilter);
  const sorted = sortRecipes(filtered, currentSort);

  renderRecipes(sorted);
}

function setFilter(filterType) {
  currentFilter = filterType;
  updateDisplay();
}

function setSort(sortType) {
  currentSort = sortType;
  updateDisplay();
}

