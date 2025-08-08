import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";

const MovieCard = ({ movie }) => {
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    const storedFavs = JSON.parse(localStorage.getItem("favorites")) || [];
    setIsFav(storedFavs.some((fav) => fav.id === movie.id));
  }, [movie.id]);

  const toggleFavorite = () => {
    const storedFavs = JSON.parse(localStorage.getItem("favorites")) || [];
    let updatedFavs;

    if (isFav) {
      updatedFavs = storedFavs.filter((fav) => fav.id !== movie.id);
    } else {
      updatedFavs = [...storedFavs, movie];
    }

    localStorage.setItem("favorites", JSON.stringify(updatedFavs));
    setIsFav(!isFav);
  };

  return (
    <div className="bg-[#1C1A17] rounded-xl shadow-lg border border-[#D4AF37] overflow-hidden relative group">
      {/* Heart Icon */}
      <button
        onClick={toggleFavorite}
        className="absolute top-3 right-3 z-10 text-2xl"
      >
        <FaHeart className={isFav ? "text-red-500" : "text-gray-400"} />
      </button>

      <Link to={`/movie/${movie.id}`}>
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="w-full h-96 object-cover group-hover:opacity-80 transition-all"
        />
      </Link>

      <div className="p-4">
        <h3 className="text-lg font-bold text-[#D4AF37]">{movie.title}</h3>
        <p className="text-sm text-gray-400">
          ⭐ {movie.vote_average.toFixed(1)}
        </p>
      </div>
    </div>
  );
};

export default MovieCard;
