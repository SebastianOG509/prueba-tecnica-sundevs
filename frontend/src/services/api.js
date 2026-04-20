import axios from "axios";

// Cliente HTTP configurado para el backend
const API = axios.create({
  baseURL: "http://localhost:3000/api",
});

// Consume el endpoint de videos
export const getVideos = async () => {
  const response = await API.get("/videos");
  return response.data;
};