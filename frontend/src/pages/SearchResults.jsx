import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function SearchResults() {
  const { query } = useParams();
  const [movies, setMovies] = useState([]);
  const apiKey = import.meta.env.VITE_TMDB_API_KEY;

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${query}`
        );
        const data = await res.json();
        setMovies(data.results || []);
      } catch (err) {
        console.error("Error fetching search results:", err);
      }
    };
    fetchMovies();
  }, [query, apiKey]);

  return (
    <div className="bg-yellow-50 min-h-screen p-6">
      <h1 className="text-3xl font-bold text-yellow-900 mb-6">
        Search results for "{query}"
      </h1>

      {movies.length === 0 ? (
        <p className="text-yellow-800">No results found.</p>
      ) : (
        <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {movies.map((movie) => (
            <Link
              to={`/movie/${movie.id}`}
              key={movie.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl hover:scale-105 transition"
            >
              {movie.poster_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                  className="w-full h-80 object-cover"
                />
              ) : (
                <div className="w-full h-80 bg-yellow-200 flex items-center justify-center text-yellow-800">
                  No Image
                </div>
              )}
              <div className="p-4">
                <h2 className="text-lg font-semibold text-yellow-900 truncate">
                  {movie.title}
                </h2>
                <p className="text-sm text-yellow-700">
                  {movie.release_date?.split("-")[0] || "N/A"}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
