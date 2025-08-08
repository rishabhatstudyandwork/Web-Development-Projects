import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [crew, setCrew] = useState([]);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const movieRes = await axios.get(
          `https://api.themoviedb.org/3/movie/${id}`,
          {
            params: {
              api_key: import.meta.env.VITE_TMDB_API_KEY,
              append_to_response: "videos",
            },
          }
        );
        setMovie(movieRes.data);

        const creditsRes = await axios.get(
          `https://api.themoviedb.org/3/movie/${id}/credits`,
          {
            params: { api_key: import.meta.env.VITE_TMDB_API_KEY },
          }
        );
        setCast(creditsRes.data.cast);
        setCrew(creditsRes.data.crew);
      } catch (error) {
        console.error("Error fetching movie details", error);
      }
    };

    fetchMovie();
  }, [id]);

  if (!movie) return <div className="text-white p-6">Loading...</div>;

  const director = crew.find((member) => member.job === "Director");

  return (
    <div className="bg-[#1C1A17] min-h-screen text-[#F5F0E6] p-6">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Poster */}
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="w-full md:w-1/3 rounded-xl shadow-lg border border-[#D4AF37]"
        />

        {/* Info */}
        <div>
          <h1 className="text-4xl font-bold text-[#D4AF37]">{movie.title}</h1>
          <p className="mt-4 text-gray-300">{movie.overview}</p>
          <p className="mt-2">⭐ {movie.vote_average.toFixed(1)}</p>
          {director && (
            <p className="mt-2 text-sm">
              🎬 Directed by: <span className="text-[#D4AF37]">{director.name}</span>
            </p>
          )}
        </div>
      </div>

      {/* Cast Section */}
      <div className="mt-12">
        <h2 className="text-2xl font-semibold text-[#D4AF37] mb-4">Cast</h2>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {cast.slice(0, 10).map((actor) => (
            <div
              key={actor.cast_id}
              className="flex flex-col items-center min-w-[120px]"
            >
              <img
                src={
                  actor.profile_path
                    ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
                    : "https://via.placeholder.com/185x278?text=No+Image"
                }
                alt={actor.name}
                className="rounded-lg border border-[#D4AF37] shadow-md"
              />
              <p className="mt-2 text-sm text-center">{actor.name}</p>
              <p className="text-xs text-gray-400">{actor.character}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
