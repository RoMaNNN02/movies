export const renderMovies = (movies, container) => {
  const movieMarkup = `<ul class="movie_list">${movies
    .map(
      (film) => `<li class="movie_item">
          <article class="movie">
            <div class="movie_photo">
              <img src="${film.poster}" alt="poster: ${film.title}" class="movie_img" />
            </div>
            <div class="movie_info">
              <h2 class="movie_title">${film.title}</h2>
              <p class="movie_year">${film.year}</p>
              <p class="movie_description">${film.description}</p>
              <p class="movie_ganre">${film.genre.join(", ")}</p>
              <p class="movie_rating">${film.rating}</p>
            </div>
          </article>
        </li>`,
    )
    .join("")}</ul>`;

  if (container) {
    container.innerHTML = movieMarkup;
  }
};
