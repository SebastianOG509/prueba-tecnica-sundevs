import { useState } from "react";

// Video destacado (La Joya de la Corona)
function FeaturedVideo({ video }) {
  const [imgError, setImgError] = useState(false);
  const [hover, setHover] = useState(false);

  return (
    <div
      style={{
        ...styles.wrapper,
        // Efecto hover con brillo rojo
        transform: hover ? "scale(1.02)" : "scale(1)",
        boxShadow: hover
          ? "0 0 0 2px rgba(255,0,0,0.6), 0 12px 35px rgba(0,0,0,0.3), 0 0 25px rgba(255,0,0,0.5)"
          : "0 0 0 1px rgba(255,0,0,0.3), 0 6px 20px rgba(0,0,0,0.15)",
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* Imagen o fallback si falla */}
      {imgError ? (
        <div style={styles.fallback}>
          <span style={styles.icon}>🖼️</span>
          <p>Miniatura no encontrada</p>
        </div>
      ) : (
        <img
          src={video.thumbnail}
          alt={video.title}
          style={styles.image}
          onError={() => setImgError(true)}
        />
      )}

      {/* Overlay */}
      <div
        style={{
          ...styles.overlay,
          background: hover
            ? "linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.3))"
            : "linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0.2))",
        }}
      />

      {/* Contenido */}
      <div style={styles.content}>
        <span style={styles.badge}>Destacado</span>

        <h2 style={styles.title}>{video.title}</h2>

        <p style={styles.meta}>
          {video.author} • {video.publishedAt}
        </p>

        <p style={styles.hype}>Hype: {video.hype}</p>
      </div>
    </div>
  );
}

export default FeaturedVideo;

const styles = {
  wrapper: {
    position: "relative",
    width: "100%",
    height: "320px",
    borderRadius: "12px",
    overflow: "hidden",
    marginBottom: "24px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  fallback: {
    width: "100%",
    height: "100%",
    backgroundColor: "#f0f0f0",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    color: "#777",
  },
  icon: {
    fontSize: "40px",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
  },
  content: {
    position: "absolute",
    bottom: "20px",
    left: "20px",
    color: "#fff",
    maxWidth: "70%",
  },
  badge: {
    backgroundColor: "#ff0000",
    color: "#fff",
    padding: "4px 8px",
    borderRadius: "4px",
    fontSize: "12px",
    marginBottom: "10px",
    display: "inline-block",
  },
  title: {
    margin: "0 0 10px 0",
    fontSize: "22px",
    lineHeight: "1.3",
  },
  meta: {
    fontSize: "13px",
    opacity: 0.85,
    marginBottom: "6px",
  },
  hype: {
    fontWeight: "bold",
    fontSize: "14px",
  },
};