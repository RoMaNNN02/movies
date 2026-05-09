export const sortedMovies = (query, movies) => {
  const result = [...movies].sort((a, b) => {
    if (query === "rating") {
      return b.rating - a.rating;
    }
    if (query === "year") {
      return b.year - a.year;
    }
    return 0;
  });
  return result;
};
