import movies from "./data.js";
import { renderMovies } from "./render.js";
import { searchFilm } from "./search.js";
import { filterByGenre } from "./filterbygenre.js";
import { sortedMovies } from "./sort.js";

const moviesContainer = document.querySelector("[data-movies]");

renderMovies(movies, moviesContainer);

// Пошук фільмів
const inputSearchFilm = document.querySelector("[data-search]");
const handleSearchFilm = (event) => {
  const query = event.target.value.toLowerCase();
  const searchedFilm = searchFilm(query, movies);
  renderMovies(searchedFilm, moviesContainer);
};
inputSearchFilm.addEventListener("input", handleSearchFilm);

// Фільтрація за жанром
const buttonFilterByGenre = document.querySelector("[data-filter]");
const handleFilter = (event) => {
  const currentUserGenre = event.target.dataset.genre;

  if (currentUserGenre) {
    const filteredFilms = filterByGenre(currentUserGenre, movies);
    renderMovies(filteredFilms, moviesContainer);
  }
};
buttonFilterByGenre.addEventListener("click", handleFilter);

// Сортування
const sortSelect = document.querySelector("[data-sort]");
const handleSort = (event) => {
  const query = event.target.value;
  const sortedFilms = sortedMovies(query, movies);
  renderMovies(sortedFilms, moviesContainer);
};
sortSelect.addEventListener("change", handleSort);
