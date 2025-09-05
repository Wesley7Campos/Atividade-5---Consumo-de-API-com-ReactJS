import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function DetailsPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );

  const API_KEY = "db6dc020a1185db8302eb29f8121a890"; 

  useEffect(() => {
    axios
      .get(`https://api.themoviedb.org/3/movie/${id}`, {
        params: { api_key: API_KEY, language: "pt-BR", append_to_response: "credits" },
      })
      .then((res) => setMovie(res.data));
  }, [id]);

  const toggleFavorite = () => {
    let updated;
    if (favorites.find((f) => f.id === movie.id)) {
      updated = favorites.filter((f) => f.id !== movie.id);
    } else {
      updated = [...favorites, movie];
    }
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  if (!movie) return <p>Carregando...</p>;

  return (
    <div className="p-4">
      <h1>{movie.title}</h1>
      <img
        src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
        alt={movie.title}
      />
      <p>{movie.overview}</p>
      <p>Nota: {movie.vote_average}</p>
      <button onClick={toggleFavorite}>
        {favorites.find((f) => f.id === movie.id)
          ? "Remover dos Favoritos"
          : "Adicionar aos Favoritos"}
      </button>
    </div>
  );
}

export default DetailsPage;