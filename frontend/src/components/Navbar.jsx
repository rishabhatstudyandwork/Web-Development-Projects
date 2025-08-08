import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();
  const apiKey = import.meta.env.VITE_TMDB_API_KEY;

  // Fetch suggestions from TMDB
  useEffect(() => {
    if (query.trim() === "") {
      setSuggestions([]);
      return;
    }

    const fetchSuggestions = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${query}`
        );
        const data = await res.json();
        setSuggestions(data.results.slice(0, 5)); // show top 5
      } catch (err) {
        console.error(err);
      }
    };

    const delayDebounce = setTimeout(() => {
      fetchSuggestions();
    }, 400);

    return () => clearTimeout(delayDebounce);
  }, [query, apiKey]);

  // Handle search submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() !== "") {
      navigate(`/search/${query}`);
      setQuery("");
      setSuggestions([]);
    }
  };

  return (
    <nav className="bg-gradient-to-r from-yellow-900 via-yellow-800 to-yellow-900 text-white shadow-md p-4">
      <div className="container mx-auto flex justify-between items-center relative">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-gray-200 bg-clip-text text-transparent"
        >
          SilverScreened
        </Link>

        {/* Search */}
        <form onSubmit={handleSubmit} className="relative w-64">
          <input
            type="text"
            placeholder="Search movies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full px-4 py-2 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />

          {/* Suggestions Dropdown */}
          {suggestions.length > 0 && (
            <ul className="absolute top-12 left-0 w-full bg-yellow-50 border border-yellow-300 rounded-lg shadow-lg z-50">
              {suggestions.map((movie) => (
                <li
                  key={movie.id}
                  onClick={() => {
                    navigate(`/movie/${movie.id}`);
                    setQuery("");
                    setSuggestions([]);
                  }}
                  className="px-4 py-2 cursor-pointer hover:bg-yellow-200 transition"
                >
                  {movie.title}
                </li>
              ))}
            </ul>
          )}
        </form>

        {/* Nav Links */}
        <div className="hidden md:flex gap-6">
          <Link to="/" className="hover:text-yellow-400">
            Home
          </Link>
          <Link to="/reviews" className="hover:text-yellow-400">
            Reviews
          </Link>
          <Link to="/favorites" className="hover:text-[#D4AF37] transition">
            Favorites
          </Link>
        </div>
      </div>
    </nav>
  );
}
