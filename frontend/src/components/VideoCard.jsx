import { useState } from "react";

// Tarjeta individual para cada video en la grilla
function VideoCard({ video }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      style={styles.card}
      // Efecto hover
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.02)";
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {imgError ? (
        <div style={styles.fallback}>
          <span style={styles.icon}>🖼️</span>
          <p style={styles.fallbackText}>Miniatura no encontrada</p>
        </div>
      ) : (
        <img
          src={video.thumbnail}
          alt={video.title}
          style={styles.image}
          onError={() => setImgError(true)}
        />
      )}

      <div style={styles.content}>
        <h4 style={styles.title}>{video.title}</h4>
        <p style={styles.meta}>{video.author}</p>
        <p style={styles.meta}>{video.publishedAt}</p>
        <p style={styles.hype}>{video.hype}</p>
      </div>
    </div>
  );
}

export default VideoCard;

const styles = {
  card: {
    backgroundColor: "#fff",
    borderRadius: "10px",
    overflow: "hidden",
    cursor: "pointer",
    transition: "transform 0.2s, box-shadow 0.2s",
  },
  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
  },
  fallback: {
    width: "100%",
    height: "150px",
    backgroundColor: "#f0f0f0",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    color: "#777",
    gap: "8px",
  },
  icon: {
    fontSize: "28px",
  },
  fallbackText: {
    fontSize: "12px",
  },
  content: {
    padding: "10px",
  },
  title: {
    fontSize: "14px",
    marginBottom: "6px",
  },
  meta: {
    fontSize: "12px",
    color: "#555",
    marginBottom: "4px",
  },
  hype: {
    fontWeight: "bold",
    fontSize: "13px",
  },
};