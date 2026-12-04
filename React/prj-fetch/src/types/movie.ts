export type Movie = {
  id: number;
  title: string;
  overview: string;
  relase_date: string;
  poster_path: string;
  vote_average: number;
};

export type MoviesResponse = {
  total: number;
  results: Movie[];
};
