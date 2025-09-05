import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(stored);
  }, []);

  return (
    <div className="p-4">
      <h1>Meus Favoritos</h1>
      {favorites.length === 0 ? (
        <p>Nenhum filme favoritado ainda.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          {favorites.map((m) => (
            <div key={m.id} className="border p-2">
              <img
                src={`https://image.tmdb.org/t/p/w200${m.poster_path}`}
                alt={m.title}
              />
              <h2>{m.title}</h2>
              <Link to={`/details/${m.id}`} className="text-blue-500">
                Ver detalhes
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FavoritesPage;
