import React, { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

const Home = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/popular?api_key=${import.meta.env.VITE_TMDB_API_KEY}&language=en-US&page=1`
        );
        const data = await res.json();
        setMovies(data.results || []);
      } catch (err) {
        console.error(err);
        setMovies([
          {
            id: 1,
            title: "Luxury Drama",
            poster_path: "/6DrHO1jr3qVrViUO6s6kFiAGM7.jpg",
            release_date: "2025-08-08",
          },
          {
            id: 2,
            title: "Golden Era",
            poster_path: "/nLBRD7UPR6GjmWQp6ASAfCTaWKX.jpg",
            release_date: "2025-08-01",
          },
        ]);
      }
    };
    fetchMovies();
  }, []);

  return (
    <div className="bg-[#1C1C1C] min-h-screen p-8">
      <h1 className="text-3xl font-bold text-[#D4AF37] mb-6">
        🎬 Popular Movies
      </h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Home;
