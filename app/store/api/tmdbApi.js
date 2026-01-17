import { createApi } from "@reduxjs/toolkit/query/react";
import { tmdbBaseQuery } from "./tmdbBaseQuery";

/**
 * TMDB API endpoints for The Movie Database API v3
 * 
 * 📚 COMPREHENSIVE REFERENCE GUIDE:
 * See: app/services/api/TMDB_API_REFERENCE.md
 * 
 * This document contains detailed information about:
 * - All available TMDB endpoints (Movies, TV, People, Search, Discover, etc.)
 * - Parameters for each endpoint
 * - Response structures
 * - Use cases and implementation recommendations
 * - Quick reference for common operations
 * 
 * Official API Docs: https://developer.themoviedb.org/reference/getting-started
 * 
 * Currently Implemented Endpoints:
 * ✅ Movie Lists: Popular, Now Playing, Upcoming, Top Rated
 * ✅ TV Lists: Popular, Airing Today, On The Air, Top Rated
 * ✅ Details: Movie Details, TV Details
 * 
 * Ready to Implement (see reference guide):
 * ❌ Search (movies, TV, people, multi)
 * ❌ Discover (advanced filtering)
 * ❌ Trending (all, movie, TV, person)
 * ❌ Credits/Cast & Crew
 * ❌ Videos/Trailers
 * ❌ Reviews
 * ❌ Similar/Recommendations
 * ❌ Genres
 * ❌ Person/Actors
 * ❌ TV Seasons/Episodes
 * ❌ Watch Providers
 * ❌ And many more...
 */
export const tmdbApi = createApi({
  reducerPath: "tmdbApi",
  baseQuery: tmdbBaseQuery(),
  tagTypes: ["Movies", "TV", "Trending"],
  endpoints: (builder) => ({
    // Movie endpoints
    getPopularMovies: builder.query({
      query: (page = 1) => ({
        url: "/movie/popular",
        params: { page },
      }),
      providesTags: (result, error, page) => [{ type: "Movies", id: `popular-${page}` }],
    }),
    getNowPlayingMovies: builder.query({
      query: (page = 1) => ({
        url: "/movie/now_playing",
        params: { page },
      }),
      providesTags: (result, error, page) => [{ type: "Movies", id: `now-playing-${page}` }],
    }),
    getUpcomingMovies: builder.query({
      query: (page = 1) => ({
        url: "/movie/upcoming",
        params: { page },
      }),
      providesTags: (result, error, page) => [{ type: "Movies", id: `upcoming-${page}` }],
    }),
    getTopRatedMovies: builder.query({
      query: (page = 1) => ({
        url: "/movie/top_rated",
        params: { page },
      }),
      providesTags: (result, error, page) => [{ type: "Movies", id: `top-rated-${page}` }],
    }),
    getMovieDetails: builder.query({
      query: (movieId) => ({
        url: `/movie/${movieId}`,
        params: {
          append_to_response: "credits,videos,images",
        },
      }),
      providesTags: (result, error, id) => [{ type: "Movies", id }],
    }),
    getMovieCredits: builder.query({
      query: (movieId) => ({
        url: `/movie/${movieId}/credits`,
      }),
    }),
    getMovieVideos: builder.query({
      query: (movieId) => ({
        url: `/movie/${movieId}/videos`,
      }),
    }),

    // TV Series endpoints
    getPopularTV: builder.query({
      query: (page = 1) => ({
        url: "/tv/popular",
        params: { page },
      }),
      providesTags: (result, error, page) => [{ type: "TV", id: `popular-${page}` }],
    }),
    getAiringTodayTV: builder.query({
      query: (page = 1) => ({
        url: "/tv/airing_today",
        params: { page },
      }),
      providesTags: (result, error, page) => [{ type: "TV", id: `airing-today-${page}` }],
    }),
    getOnTheAirTV: builder.query({
      query: (page = 1) => ({
        url: "/tv/on_the_air",
        params: { page },
      }),
      providesTags: (result, error, page) => [{ type: "TV", id: `on-the-air-${page}` }],
    }),
    getTopRatedTV: builder.query({
      query: (page = 1) => ({
        url: "/tv/top_rated",
        params: { page },
      }),
      providesTags: (result, error, page) => [{ type: "TV", id: `top-rated-${page}` }],
    }),
    getTvDetails: builder.query({
      query: (tvId) => ({
        url: `/tv/${tvId}`,
        params: {
          append_to_response: "credits,videos,images",
        },
      }),
      providesTags: (result, error, id) => [{ type: "TV", id }],
    }),

    // Trending endpoints (all media types combined)
    getTrendingAll: builder.query({
      query: (timeWindow = "day") => ({
        url: `/trending/all/${timeWindow}`,
      }),
      providesTags: (result, error, timeWindow) => [
        { type: "Movies", id: `trending-${timeWindow}` },
        { type: "TV", id: `trending-${timeWindow}` },
      ],
    }),

    // Search endpoints
    searchMulti: builder.query({
      query: ({ query, page = 1 }) => ({
        url: "/search/multi",
        params: {
          query,
          page,
          include_adult: false,
        },
      }),
    }),
  }),
});

export const {
  useGetPopularMoviesQuery,
  useGetNowPlayingMoviesQuery,
  useGetUpcomingMoviesQuery,
  useGetTopRatedMoviesQuery,
  useGetMovieDetailsQuery,
  useGetMovieCreditsQuery,
  useGetMovieVideosQuery,
  useGetPopularTVQuery,
  useGetAiringTodayTVQuery,
  useGetOnTheAirTVQuery,
  useGetTopRatedTVQuery,
  useGetTvDetailsQuery,
  useGetTrendingAllQuery,
  useSearchMultiQuery,
} = tmdbApi;

