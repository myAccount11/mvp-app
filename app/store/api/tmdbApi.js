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
    getSimilarMovies: builder.query({
      query: (movieId) => ({
        url: `/movie/${movieId}/similar`,
        params: { page: 1 },
      }),
    }),
    getMovieRecommendations: builder.query({
      query: (movieId) => ({
        url: `/movie/${movieId}/recommendations`,
        params: { page: 1 },
      }),
    }),
    getMovieImages: builder.query({
      query: (movieId) => ({
        url: `/movie/${movieId}/images`,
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
    getSimilarTV: builder.query({
      query: (tvId) => ({
        url: `/tv/${tvId}/similar`,
        params: { page: 1 },
      }),
    }),
    getTVRecommendations: builder.query({
      query: (tvId) => ({
        url: `/tv/${tvId}/recommendations`,
        params: { page: 1 },
      }),
    }),
    getTVImages: builder.query({
      query: (tvId) => ({
        url: `/tv/${tvId}/images`,
      }),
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
    searchPerson: builder.query({
      query: ({ query, page = 1 }) => ({
        url: "/search/person",
        params: {
          query,
          page,
          include_adult: false,
        },
      }),
    }),

    // Discover endpoints with filters
    discoverMovies: builder.query({
      query: (params = {}) => {
        const { page = 1, with_genres, primary_release_date_gte, primary_release_date_lte, "vote_average.gte": voteGte, "vote_average.lte": voteLte, with_origin_country, with_cast, with_crew, sort_by, ...rest } = params;
        const queryParams = { page, include_adult: false, ...rest };
        
        if (with_genres) queryParams.with_genres = Array.isArray(with_genres) ? with_genres.join(",") : with_genres;
        if (primary_release_date_gte) queryParams["primary_release_date.gte"] = primary_release_date_gte;
        if (primary_release_date_lte) queryParams["primary_release_date.lte"] = primary_release_date_lte;
        if (voteGte) queryParams["vote_average.gte"] = voteGte;
        if (voteLte) queryParams["vote_average.lte"] = voteLte;
        if (with_origin_country) queryParams.with_origin_country = Array.isArray(with_origin_country) ? with_origin_country.join(",") : with_origin_country;
        if (with_cast) queryParams.with_cast = Array.isArray(with_cast) ? with_cast.join(",") : with_cast;
        if (with_crew) queryParams.with_crew = Array.isArray(with_crew) ? with_crew.join(",") : with_crew;
        if (sort_by) queryParams.sort_by = sort_by;
        
        return {
          url: "/discover/movie",
          params: queryParams,
        };
      },
      providesTags: (result, error, params) => [{ type: "Movies", id: `discover-${JSON.stringify(params)}` }],
    }),

    discoverTV: builder.query({
      query: (params = {}) => {
        const { page = 1, with_genres, first_air_date_gte, first_air_date_lte, "vote_average.gte": voteGte, "vote_average.lte": voteLte, with_origin_country, with_cast, with_crew, sort_by, ...rest } = params;
        const queryParams = { page, include_adult: false, ...rest };
        
        if (with_genres) queryParams.with_genres = Array.isArray(with_genres) ? with_genres.join(",") : with_genres;
        if (first_air_date_gte) queryParams["first_air_date.gte"] = first_air_date_gte;
        if (first_air_date_lte) queryParams["first_air_date.lte"] = first_air_date_lte;
        if (voteGte) queryParams["vote_average.gte"] = voteGte;
        if (voteLte) queryParams["vote_average.lte"] = voteLte;
        if (with_origin_country) queryParams.with_origin_country = Array.isArray(with_origin_country) ? with_origin_country.join(",") : with_origin_country;
        if (with_cast) queryParams.with_cast = Array.isArray(with_cast) ? with_cast.join(",") : with_cast;
        if (with_crew) queryParams.with_crew = Array.isArray(with_crew) ? with_crew.join(",") : with_crew;
        if (sort_by) queryParams.sort_by = sort_by;
        
        return {
          url: "/discover/tv",
          params: queryParams,
        };
      },
      providesTags: (result, error, params) => [{ type: "TV", id: `discover-${JSON.stringify(params)}` }],
    }),

    // Genres endpoints
    getMovieGenres: builder.query({
      query: () => ({
        url: "/genre/movie/list",
      }),
    }),
    getTVGenres: builder.query({
      query: () => ({
        url: "/genre/tv/list",
      }),
    }),

    // Countries/Regions endpoint (using watch providers for countries list)
    getWatchProviderRegions: builder.query({
      query: () => ({
        url: "/watch/providers/regions",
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
  useGetSimilarMoviesQuery,
  useGetMovieRecommendationsQuery,
  useGetMovieImagesQuery,
  useGetPopularTVQuery,
  useGetAiringTodayTVQuery,
  useGetOnTheAirTVQuery,
  useGetTopRatedTVQuery,
  useGetTvDetailsQuery,
  useGetSimilarTVQuery,
  useGetTVRecommendationsQuery,
  useGetTVImagesQuery,
  useGetTrendingAllQuery,
  useSearchMultiQuery,
  useSearchPersonQuery,
  useDiscoverMoviesQuery,
  useDiscoverTVQuery,
  useGetMovieGenresQuery,
  useGetTVGenresQuery,
  useGetWatchProviderRegionsQuery,
} = tmdbApi;

