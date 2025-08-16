import { useEffect, useState } from "react";
import Search from "./components/Search";
import type { Movie, MovieApiResponse } from "./types/movie";
import Spinner from "./components/Spinner";
import MovieCard from "./components/MovieCard";
import { useDebounce } from "react-use";

const API_BASE_URL = "https://api.themoviedb.org/3";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

function App() {
  const [search, setSearch] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [movieList, setMovieList] = useState<Movie[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const fetchMovies = async (query: string): Promise<void> => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const e2e = query
        ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;
      const response = await fetch(e2e, API_OPTIONS);
      if (response) {
        const result: MovieApiResponse = await response.json();
        setMovieList(result.results);
        console.log(result);
      }
    } catch (error) {
      console.error(`Error fetching movies: ${error}`);
      setErrorMessage("An error occurred while fetching movies.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies(debouncedSearch);
  }, [debouncedSearch]);

  useDebounce(
    () => {
      setDebouncedSearch(search);
    },
    500,
    [search]
  );

  return (
    <main>
      <div className="pattern"></div>

      <div className="wrapper">
        <header>
          <img src="./hero-img.png" alt="hero-img" />
          <h1>
            Your Gateway to Amazing{" "}
            <span className="text-gradient">Movies</span>
          </h1>
          <Search search={search} setSearch={setSearch} />
        </header>

        <section className="all-movies  md:mt-0 mt-4">
          <h2>All Movies</h2>

          {isLoading ? (
            <Spinner />
          ) : errorMessage ? (
            <p className="text-red-500">{errorMessage}</p>
          ) : (
            <ul>
              {movieList?.map((movie) => {
                return <MovieCard key={movie.id} movie={movie} />;
              })}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}

export default App;
