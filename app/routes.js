import { index, layout, route } from "@react-router/dev/routes";

export default [
  // Root redirect to default language (Russian)
  route("", "routes/root-redirect.jsx"),
  
  // API routes (no language prefix)
  route("api/kinopoisk", "routes/api.kinopoisk.jsx"),
  
  // Language prefix routes - all routes are wrapped with :locale parameter
  // Pattern: /:locale/...
  // Using route() with nested routes as third parameter - this was working before
  route(":locale", "routes/_locale.$locale.jsx", [
    // Public routes (login, signup) - optional redirect if already authenticated
    layout("routes/_public.jsx", [
      route("login", "routes/login.jsx"),
      route("signup", "routes/signup.jsx"),
    ]),
    
    // All routes are now public (authentication not required)
    // Home route redirects to popular movies
    index("routes/home.jsx"),
    
    // Movie routes
    route("movies/popular", "routes/movies.popular.jsx"),
    route("movies/now-playing", "routes/movies.now-playing.jsx"),
    route("movies/upcoming", "routes/movies.upcoming.jsx"),
    route("movies/top-rated", "routes/movies.top-rated.jsx"),
    route("movie/:id", "routes/movie.$id.jsx"),
    
    // Filter route
    route("filter", "routes/movies.filter.jsx"),
    
    // TV routes
    route("tv/popular", "routes/tv.popular.jsx"),
    route("tv/airing-today", "routes/tv.airing-today.jsx"),
    route("tv/on-the-air", "routes/tv.on-the-air.jsx"),
    route("tv/top-rated", "routes/tv.top-rated.jsx"),
    route("tv/:id", "routes/tv.$id.jsx"),
    
    // Watch together room (join via link)
    route("room/:code", "routes/room.$code.jsx"),
    
    // Other routes
    route("about", "routes/about.jsx"),
    route("about/company", "routes/about.company.jsx"),
    route("about/staff", "routes/about.staff.jsx"),
    route("profile", "routes/profile.jsx"),
  ]),
  
  // Catch-all route for paths without language prefix (must be last)
  // This catches routes like /movies/popular and redirects to /ru/movies/popular
  route("*", "routes/_redirect-locale.jsx"),
];
