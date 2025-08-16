import type { Movie } from "../types/movie";

const MovieCard = ({ movie }: { movie: Movie }) => {
  return (
    <div className="movie-card">
      <img
        src={
          movie.poster_path
            ? `https://image.tmdb.org/t/p/w500/${movie.poster_path}`
            : "./no-poster.png"
        }
        alt="Poster"
      />

      <div className="mt-4">
        <h3>{movie.title}</h3>

        <div className="content">
          <div className="rating">
            <img src="./star.png" alt="rating" />
            <p>{movie.vote_average.toFixed(1) || "N/A"}</p>
          </div>

          <span>•</span>
          <p className="lang">{movie.original_language.toUpperCase()}</p>

          <span>•</span>
          <p className="year">{movie.release_date.split("-")[0] || "N/A"}</p>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
