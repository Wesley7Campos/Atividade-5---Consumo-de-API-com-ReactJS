import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function SearchPage() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "db6dc020a1185db8302eb29f8121a890";

  useEffect(() => {
    if (!query) {
      setMovies([]);
      return;
    }

    setLoading(true);
    setError("");

    axios
      .get("https://api.themoviedb.org/3/search/movie", {
        params: { api_key: API_KEY, query, page, language: "pt-BR" },
      })
      .then((res) => {
        console.log(res.data); 
        setMovies(res.data.results || []);
      })
      .catch(() => setError("Erro ao buscar filmes"))
      .finally(() => setLoading(false));
  }, [query, page]);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Buscar Filmes</h1>
      <input
        className="border p-2 w-full mb-4"
        type="text"
        placeholder="Digite o nome do filme"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setPage(1);
        }}
      />

      {loading && <p>Carregando...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!loading && movies.length === 0 && query && <p>Nenhum filme encontrado.</p>}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
        {movies.map((m) => (
          <div key={m.id} className="border p-2">
            <img
              src={
                m.poster_path
                  ? `https://image.tmdb.org/t/p/w200${m.poster_path}`
                  : "/sem-poster.png"
              }
              alt={m.title}
            />
            <h2 className="font-semibold">
              {m.title} ({m.release_date?.slice(0, 4)})
            </h2>
            <Link to={`/details/${m.id}`} className="text-blue-500">
              Ver detalhes
            </Link>
          </div>
        ))}
      </div>

      {movies.length > 0 && (
        <div className="flex gap-4 mt-4">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="border px-2 py-1"
          >
            Anterior
          </button>
          <button
            onClick={() => setPage(page + 1)}
            className="border px-2 py-1"
          >
            Próxima
          </button>
        </div>
      )}
    </div>
  );
}

export default SearchPage;