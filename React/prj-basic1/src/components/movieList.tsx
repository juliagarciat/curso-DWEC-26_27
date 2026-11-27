import type { Movie } from "../types/movie";
import MovieCard from "./MovieCard";

type MovieListProp = {
  movies: Movie[];
};

function MovieList({ movies }: MovieListProp) {
  if (movies.length === 0) {
    return <p className="text-slate-500"> No hay peliculas que mostrar </p>;
  }

  return (
    <section className="grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {
        movies.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))
      }
    </section>
  );
}

export default MovieList;
