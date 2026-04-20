import { useEffect, useState } from "react";
import { getVideos } from "./services/api";
import FeaturedVideo from "./components/FeaturedVideo";
import VideoCard from "./components/VideoCard";

function App() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Carga videos al iniciar
  useEffect(() => {
    getVideos()
      .then((data) => setVideos(data || []))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  // Estados de carga y error
  if (loading) return <p className="center">Cargando...</p>;
  if (error) return <p className="center">Error al cargar los videos</p>;
  if (videos.length === 0) return <p className="center">No hay videos</p>;

  // Primer video = Joya de la Corona
  const featured = videos[0];
  const rest = videos.slice(1);

  return (
    <div className="app">
      <header className="header">
        <h1>Cartelera de Hype</h1>
      </header>

      <main className="content">
        <h2>Lo mejor de lo mejor</h2>
        {/* Video destacado (mayor hype) */}
        <FeaturedVideo video={featured} />

        {/* Grilla de demás videos */}
        <section className="grid">
          {rest.map((video, i) => (
            <VideoCard key={i} video={video} />
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;