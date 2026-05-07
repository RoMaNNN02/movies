export const searchFilm = (query, movies) => {
  const moviesfilter = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(query) ||
      movie.description.toLowerCase().includes(query),
  );

  return moviesfilter;
};
