import React, { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const storedFavs = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(storedFavs);
  }, []);

  return (
    <div className="bg-[#1C1A17] min-h-screen p-6 text-[#F5F0E6]">
      <h1 className="text-3xl font-bold text-[#D4AF37] mb-6">My Favorites</h1>

      {favorites.length > 0 ? (
        <div className="grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {favorites.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <p className="text-gray-400">No favorite movies yet.</p>
      )}
    </div>
  );
};

export default Favorites;
