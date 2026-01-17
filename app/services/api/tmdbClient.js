import axios from "axios";

// TMDB API Configuration
const TMDB_API_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1YWY3ODcwZTY4YjVmYTNhODZiZTExNmU4MWYxM2EwYiIsIm5iZiI6MTc2ODA1NTYyMS4wNzMsInN1YiI6IjY5NjI2MzQ1OGIzYWEzZDk5ZDU5NWY0NyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.13H0597Tc87bIKB0tAcwIX4oEj_TWf-i2A6AlgB2XTc";
const TMDB_API_KEY = "5af7870e68b5fa3a86be116e81f13a0b";
const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

// Create Axios instance for TMDB API
export const tmdbClient = axios.create({
  baseURL: TMDB_API_BASE_URL,
  headers: {
    Authorization: `Bearer ${TMDB_ACCESS_TOKEN}`,
    Accept: "application/json",
  },
});

// Export image URL helper
export function getTmdbImageUrl(path, size = "w500") {
  if (!path) return null;
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

// Export configuration
export const TMDB_CONFIG = {
  API_BASE_URL: TMDB_API_BASE_URL,
  IMAGE_BASE_URL: TMDB_IMAGE_BASE_URL,
  ACCESS_TOKEN: TMDB_ACCESS_TOKEN,
  API_KEY: TMDB_API_KEY,
};

