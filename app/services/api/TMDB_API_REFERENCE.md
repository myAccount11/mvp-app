# TMDB API Reference Guide

Complete reference for The Movie Database (TMDB) API v3 endpoints. This document serves as a knowledge base for implementing features using TMDB API.

**Base URL:** `https://api.themoviedb.org/3`  
**Authentication:** Bearer Token (Access Token)  
**API Key:** `5af7870e68b5fa3a86be116e81f13a0b`  
**Access Token:** `eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1YWY3ODcwZTY4YjVmYTNhODZiZTExNmU4MWYxM2EwYiIsIm5iZiI6MTc2ODA1NTYyMS4wNzMsInN1YiI6IjY5NjI2MzQ1OGIzYWEzZDk5ZDU5NWY0NyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.13H0597Tc87bIKB0tAcwIX4oEj_TWf-i2A6AlgB2XTc`

**Image Base URL:** `https://image.tmdb.org/t/p`  
**Image Sizes:** `w92`, `w154`, `w185`, `w342`, `w500`, `w780`, `original`

---

## 📋 Table of Contents

1. [Movies Endpoints](#movies-endpoints)
2. [TV Series Endpoints](#tv-series-endpoints)
3. [Person/Cast Endpoints](#personcast-endpoints)
4. [Search Endpoints](#search-endpoints)
5. [Discover Endpoints](#discover-endpoints)
6. [Trending Endpoints](#trending-endpoints)
7. [Genre Endpoints](#genre-endpoints)
8. [Collection Endpoints](#collection-endpoints)
9. [Company Endpoints](#company-endpoints)
10. [Review & Rating Endpoints](#review--rating-endpoints)
11. [Video Endpoints](#video-endpoints)
12. [Common Parameters](#common-parameters)
13. [Response Structures](#response-structures)

---

## 🎬 Movies Endpoints

### Movie Lists

#### 1. Get Popular Movies
**Endpoint:** `GET /movie/popular`  
**Current Implementation:** ✅ `getPopularMovies`  
**Description:** Get a list of movies ordered by popularity  
**Parameters:**
- `page` (integer, optional, default: 1): Page number (1-500)
- `language` (string, optional, default: "en-US"): ISO 639-1 language code
- `region` (string, optional): ISO 3166-1 alpha-2 country code

**Response:** Returns `page`, `results` (array of movies), `total_pages`, `total_results`

#### 2. Get Now Playing Movies
**Endpoint:** `GET /movie/now_playing`  
**Current Implementation:** ✅ `getNowPlayingMovies`  
**Description:** Get a list of movies that are currently in theatres  
**Parameters:**
- `page` (integer, optional): Page number
- `language` (string, optional)
- `region` (string, optional): Filter by region (ISO 3166-1)

**Response:** Same as Popular Movies

#### 3. Get Upcoming Movies
**Endpoint:** `GET /movie/upcoming`  
**Current Implementation:** ✅ `getUpcomingMovies`  
**Description:** Get a list of upcoming movies in theatres  
**Parameters:**
- `page` (integer, optional)
- `language` (string, optional)
- `region` (string, optional): Filter by region

**Response:** Same as Popular Movies

#### 4. Get Top Rated Movies
**Endpoint:** `GET /movie/top_rated`  
**Current Implementation:** ✅ `getTopRatedMovies`  
**Description:** Get a list of top rated movies  
**Parameters:**
- `page` (integer, optional)
- `language` (string, optional)
- `region` (string, optional)

**Response:** Same as Popular Movies

#### 5. Get Latest Movie
**Endpoint:** `GET /movie/latest`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get the most newly created movie (rarely useful)  
**Parameters:**
- `language` (string, optional)

**Use Case:** Getting the most recently added movie to TMDB

---

### Movie Details

#### 6. Get Movie Details
**Endpoint:** `GET /movie/{movie_id}`  
**Current Implementation:** ✅ `getMovieDetails`  
**Description:** Get the primary information about a movie  
**Parameters:**
- `movie_id` (integer, required): TMDB movie ID
- `language` (string, optional)
- `append_to_response` (string, optional): Comma-separated list of sub-requests (e.g., "credits,videos,images")

**Response:** Full movie object with details like:
- `id`, `title`, `overview`, `release_date`, `runtime`
- `genres`, `production_companies`, `budget`, `revenue`
- `vote_average`, `vote_count`, `poster_path`, `backdrop_path`
- `status`, `tagline`, `homepage`, etc.

**Use Cases:**
- Movie detail pages
- Full movie information display
- Use with `append_to_response` to get credits, videos, images in one call

#### 7. Get Movie Account States
**Endpoint:** `GET /movie/{movie_id}/account_states`  
**Current Implementation:** ❌ Not implemented (requires user authentication)  
**Description:** Get the status of whether a movie has been rated or added to favorites/watchlist  
**Authentication:** Required (Bearer Token)  
**Use Case:** Showing user's rating, favorite status, watchlist status

#### 8. Get Movie Alternative Titles
**Endpoint:** `GET /movie/{movie_id}/alternative_titles`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get all alternative titles for a movie  
**Parameters:**
- `movie_id` (required)
- `country` (string, optional): ISO 3166-1 alpha-2 code

**Use Case:** Displaying alternate titles for a movie

#### 9. Get Movie Changes
**Endpoint:** `GET /movie/{movie_id}/changes`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get recent changes for a movie  
**Parameters:**
- `movie_id` (required)
- `start_date` (string, optional): YYYY-MM-DD
- `end_date` (string, optional): YYYY-MM-DD

**Use Case:** Tracking changes to movie data over time

#### 10. Get Movie Credits
**Endpoint:** `GET /movie/{movie_id}/credits`  
**Current Implementation:** ❌ Not implemented (can use append_to_response)  
**Description:** Get the cast and crew for a movie  
**Response:**
- `cast`: Array of cast members with `name`, `character`, `profile_path`, `order`
- `crew`: Array of crew members with `name`, `job`, `department`, `profile_path`

**Use Cases:**
- Movie detail page showing cast and crew
- Actor/actress profiles
- Director/producer information

#### 11. Get Movie External IDs
**Endpoint:** `GET /movie/{movie_id}/external_ids`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get external IDs for a movie (IMDB, Facebook, Instagram, Twitter, etc.)  
**Use Case:** Linking to external movie databases

#### 12. Get Movie Images
**Endpoint:** `GET /movie/{movie_id}/images`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get images (posters, backdrops) for a movie  
**Parameters:**
- `movie_id` (required)
- `include_image_language` (string, optional): Comma-separated language codes
- `language` (string, optional)

**Response:**
- `backdrops`: Array of backdrop images
- `posters`: Array of poster images
- `logos`: Array of logo images

**Use Cases:**
- Gallery of movie images
- Multiple poster options
- Background images for detail pages

#### 13. Get Movie Keywords
**Endpoint:** `GET /movie/{movie_id}/keywords`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get keywords associated with a movie  
**Use Case:** Tag-based filtering, related content discovery

#### 14. Get Movie Lists
**Endpoint:** `GET /movie/{movie_id}/lists`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get lists that contain a movie  
**Parameters:**
- `movie_id` (required)
- `page` (integer, optional)
- `language` (string, optional)

**Use Case:** Showing which lists/collections contain a movie

#### 15. Get Movie Recommendations
**Endpoint:** `GET /movie/{movie_id}/recommendations`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get a list of recommended movies for a movie  
**Parameters:**
- `movie_id` (required)
- `page` (integer, optional)
- `language` (string, optional)

**Use Cases:**
- "You might also like" sections
- Related movies recommendation
- Similar content discovery

#### 16. Get Movie Release Dates
**Endpoint:** `GET /movie/{movie_id}/release_dates`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get release dates and certifications by country  
**Use Case:** Showing release dates by country, age ratings

#### 17. Get Movie Reviews
**Endpoint:** `GET /movie/{movie_id}/reviews`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get user reviews for a movie  
**Parameters:**
- `movie_id` (required)
- `page` (integer, optional)
- `language` (string, optional)

**Response:**
- `results`: Array of review objects with `author`, `content`, `created_at`, `rating`

**Use Cases:**
- Review section on movie detail page
- User reviews display
- Rating aggregation

#### 18. Get Similar Movies
**Endpoint:** `GET /movie/{movie_id}/similar`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get a list of similar movies (based on keywords and genres)  
**Parameters:**
- `movie_id` (required)
- `page` (integer, optional)
- `language` (string, optional)

**Use Cases:**
- Similar movies section
- Content discovery
- "More like this" feature

#### 19. Get Movie Translations
**Endpoint:** `GET /movie/{movie_id}/translations`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get translations for a movie  
**Use Case:** Multi-language support

#### 20. Get Movie Videos
**Endpoint:** `GET /movie/{movie_id}/videos`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get videos (trailers, teasers, clips) for a movie  
**Parameters:**
- `movie_id` (required)
- `language` (string, optional)

**Response:**
- `results`: Array of video objects with `key` (YouTube/Vimeo ID), `name`, `type` (Trailer, Teaser, Clip), `site` (YouTube, Vimeo)

**Use Cases:**
- Trailer display
- Video gallery
- YouTube/Vimeo integration

#### 21. Get Movie Watch Providers
**Endpoint:** `GET /movie/{movie_id}/watch/providers`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get watch providers (streaming services) where movie is available  
**Response:**
- `results`: Object keyed by country code, containing `flatrate` (subscription), `rent`, `buy` arrays

**Use Cases:**
- "Where to watch" section
- Streaming availability
- Purchase/rental options

---

## 📺 TV Series Endpoints

### TV Lists

#### 22. Get Popular TV Shows
**Endpoint:** `GET /tv/popular`  
**Current Implementation:** ✅ `getPopularTV`  
**Description:** Get a list of TV shows ordered by popularity  
**Parameters:**
- `page` (integer, optional)
- `language` (string, optional)

**Response:** Same structure as movies (with TV-specific fields)

#### 23. Get Airing Today TV Shows
**Endpoint:** `GET /tv/airing_today`  
**Current Implementation:** ✅ `getAiringTodayTV`  
**Description:** Get a list of TV shows airing today  
**Parameters:**
- `page` (integer, optional)
- `language` (string, optional)
- `timezone` (string, optional): Timezone for air dates

**Use Case:** "Shows airing today" section

#### 24. Get On The Air TV Shows
**Endpoint:** `GET /tv/on_the_air`  
**Current Implementation:** ✅ `getOnTheAirTV`  
**Description:** Get a list of TV shows that are currently on the air  
**Parameters:**
- `page` (integer, optional)
- `language` (string, optional)
- `timezone` (string, optional)

**Use Case:** "Currently airing" section

#### 25. Get Top Rated TV Shows
**Endpoint:** `GET /tv/top_rated`  
**Current Implementation:** ✅ `getTopRatedTV`  
**Description:** Get a list of top rated TV shows  
**Parameters:**
- `page` (integer, optional)
- `language` (string, optional)

**Response:** Same structure as movies

#### 26. Get Latest TV Show
**Endpoint:** `GET /tv/latest`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get the most newly created TV show

---

### TV Details

#### 27. Get TV Show Details
**Endpoint:** `GET /tv/{tv_id}`  
**Current Implementation:** ✅ `getTVDetails`  
**Description:** Get the primary information about a TV show  
**Parameters:**
- `tv_id` (integer, required)
- `language` (string, optional)
- `append_to_response` (string, optional)

**Response:** Full TV show object with:
- `id`, `name`, `overview`, `first_air_date`, `last_air_date`
- `number_of_seasons`, `number_of_episodes`
- `genres`, `production_companies`, `networks`
- `vote_average`, `vote_count`, `poster_path`, `backdrop_path`
- `status` (Returning Series, Planned, In Production, Ended, Canceled, Pilot)
- `episode_run_time`, `origin_country`, etc.

**Similar sub-endpoints as movies:**
- `/tv/{tv_id}/account_states` - User's rating/favorite/watchlist status
- `/tv/{tv_id}/alternative_titles` - Alternative titles
- `/tv/{tv_id}/changes` - Recent changes
- `/tv/{tv_id}/content_ratings` - Content ratings by country
- `/tv/{tv_id}/credits` - Cast and crew
- `/tv/{tv_id}/episode_groups` - Episode groups
- `/tv/{tv_id}/external_ids` - External IDs (IMDB, etc.)
- `/tv/{tv_id}/images` - Images (posters, backdrops)
- `/tv/{tv_id}/keywords` - Keywords
- `/tv/{tv_id}/recommendations` - Recommended TV shows
- `/tv/{tv_id}/reviews` - User reviews
- `/tv/{tv_id}/screened_theatrically` - Theatrical screenings
- `/tv/{tv_id}/similar` - Similar TV shows
- `/tv/{tv_id}/translations` - Translations
- `/tv/{tv_id}/videos` - Videos (trailers, clips)
- `/tv/{tv_id}/watch/providers` - Watch providers

---

### TV Seasons & Episodes

#### 28. Get TV Season Details
**Endpoint:** `GET /tv/{tv_id}/season/{season_number}`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get the details of a TV season  
**Parameters:**
- `tv_id` (required)
- `season_number` (integer, required)
- `language` (string, optional)
- `append_to_response` (string, optional)

**Response:**
- `_id`, `air_date`, `episodes` (array), `name`, `overview`
- `poster_path`, `season_number`, `credits`, `images`, `videos`

**Use Cases:**
- Season detail pages
- Episode listings
- Season overview

#### 29. Get TV Season Credits
**Endpoint:** `GET /tv/{tv_id}/season/{season_number}/credits`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get credits for a TV season

#### 30. Get TV Season External IDs
**Endpoint:** `GET /tv/{tv_id}/season/{season_number}/external_ids`  
**Current Implementation:** ❌ Not implemented

#### 31. Get TV Season Images
**Endpoint:** `GET /tv/{tv_id}/season/{season_number}/images`  
**Current Implementation:** ❌ Not implemented

#### 32. Get TV Season Videos
**Endpoint:** `GET /tv/{tv_id}/season/{season_number}/videos`  
**Current Implementation:** ❌ Not implemented

---

#### 33. Get TV Episode Details
**Endpoint:** `GET /tv/{tv_id}/season/{season_number}/episode/{episode_number}`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get details of a TV episode  
**Parameters:**
- `tv_id` (required)
- `season_number` (integer, required)
- `episode_number` (integer, required)
- `language` (string, optional)
- `append_to_response` (string, optional)

**Response:**
- `air_date`, `episode_number`, `name`, `overview`
- `production_code`, `runtime`, `season_number`, `still_path`
- `vote_average`, `vote_count`, `crew`, `guest_stars`, `images`, `videos`

**Use Cases:**
- Episode detail pages
- Episode information
- Guest stars display

#### 34. Get TV Episode Credits
**Endpoint:** `GET /tv/{tv_id}/season/{season_number}/episode/{episode_number}/credits`  
**Current Implementation:** ❌ Not implemented

#### 35. Get TV Episode External IDs
**Endpoint:** `GET /tv/{tv_id}/season/{season_number}/episode/{episode_number}/external_ids`  
**Current Implementation:** ❌ Not implemented

#### 36. Get TV Episode Images
**Endpoint:** `GET /tv/{tv_id}/season/{season_number}/episode/{episode_number}/images`  
**Current Implementation:** ❌ Not implemented

#### 37. Get TV Episode Translations
**Endpoint:** `GET /tv/{tv_id}/season/{season_number}/episode/{episode_number}/translations`  
**Current Implementation:** ❌ Not implemented

#### 38. Get TV Episode Videos
**Endpoint:** `GET /tv/{tv_id}/season/{season_number}/episode/{episode_number}/videos`  
**Current Implementation:** ❌ Not implemented

---

## 👥 Person/Cast Endpoints

#### 39. Get Person Details
**Endpoint:** `GET /person/{person_id}`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get the primary person details (actor, director, etc.)  
**Parameters:**
- `person_id` (integer, required)
- `language` (string, optional)
- `append_to_response` (string, optional)

**Response:**
- `id`, `name`, `biography`, `birthday`, `deathday`
- `place_of_birth`, `profile_path`, `known_for_department`
- `gender` (0: not set, 1: female, 2: male, 3: non-binary)
- `popularity`, `also_known_as` (array)

**Use Cases:**
- Actor/actress profile pages
- Director pages
- Biography display

#### 40. Get Person Changes
**Endpoint:** `GET /person/{person_id}/changes`  
**Current Implementation:** ❌ Not implemented

#### 41. Get Person Combined Credits
**Endpoint:** `GET /person/{person_id}/combined_credits`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get all movie and TV credits combined for a person  
**Response:**
- `cast`: Array of movies/TV shows person appeared in
- `crew`: Array of movies/TV shows person worked on (as crew)

**Use Cases:**
- Filmography display
- All appearances
- Career overview

#### 42. Get Person Movie Credits
**Endpoint:** `GET /person/{person_id}/movie_credits`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get only movie credits for a person

#### 43. Get Person TV Credits
**Endpoint:** `GET /person/{person_id}/tv_credits`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get only TV credits for a person

#### 44. Get Person External IDs
**Endpoint:** `GET /person/{person_id}/external_ids`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get external IDs (IMDB, Facebook, Instagram, Twitter, etc.)

#### 45. Get Person Images
**Endpoint:** `GET /person/{person_id}/images`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get profile pictures for a person

#### 46. Get Person Tagged Images
**Endpoint:** `GET /person/{person_id}/tagged_images`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get images where person has been tagged

#### 47. Get Person Translations
**Endpoint:** `GET /person/{person_id}/translations`  
**Current Implementation:** ❌ Not implemented

---

### Person Lists

#### 48. Get Popular People
**Endpoint:** `GET /person/popular`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get a list of popular people  
**Parameters:**
- `page` (integer, optional)
- `language` (string, optional)

**Use Cases:**
- Popular actors/actresses page
- Trending people
- Celebrity showcase

---

## 🔍 Search Endpoints

#### 49. Search Movies
**Endpoint:** `GET /search/movie`  
**Current Implementation:** ❌ Not implemented  
**Description:** Search for movies by query  
**Parameters:**
- `query` (string, required): Search query
- `page` (integer, optional)
- `language` (string, optional)
- `include_adult` (boolean, optional, default: false)
- `region` (string, optional)
- `year` (integer, optional)
- `primary_release_year` (integer, optional)

**Use Cases:**
- Movie search functionality
- Search bar
- Query-based movie discovery

#### 50. Search TV Shows
**Endpoint:** `GET /search/tv`  
**Current Implementation:** ❌ Not implemented  
**Description:** Search for TV shows by query  
**Parameters:**
- `query` (string, required)
- `page` (integer, optional)
- `language` (string, optional)
- `first_air_date_year` (integer, optional)

**Use Cases:**
- TV show search
- Search functionality
- Query-based discovery

#### 51. Search People
**Endpoint:** `GET /search/person`  
**Current Implementation:** ❌ Not implemented  
**Description:** Search for people by query  
**Parameters:**
- `query` (string, required)
- `page` (integer, optional)
- `include_adult` (boolean, optional)

**Use Cases:**
- Actor/actress search
- People search
- Celebrity search

#### 52. Multi Search
**Endpoint:** `GET /search/multi`  
**Current Implementation:** ❌ Not implemented  
**Description:** Search across movies, TV shows, and people in a single request  
**Parameters:**
- `query` (string, required)
- `page` (integer, optional)
- `include_adult` (boolean, optional)
- `language` (string, optional)

**Response:**
- `results`: Array of mixed media types, each with `media_type` field ("movie", "tv", "person")

**Use Cases:**
- Global search
- Unified search results
- "Search everything" functionality

#### 53. Search Companies
**Endpoint:** `GET /search/company`  
**Current Implementation:** ❌ Not implemented  
**Description:** Search for production companies

#### 54. Search Collections
**Endpoint:** `GET /search/collection`  
**Current Implementation:** ❌ Not implemented  
**Description:** Search for movie collections (e.g., "The Lord of the Rings Collection")

#### 55. Search Keywords
**Endpoint:** `GET /search/keyword`  
**Current Implementation:** ❌ Not implemented  
**Description:** Search for keywords

---

## 🎯 Discover Endpoints

#### 56. Discover Movies
**Endpoint:** `GET /discover/movie`  
**Current Implementation:** ❌ Not implemented  
**Description:** Discover movies by different types of data (genre, rating, year, etc.) - **MOST POWERFUL ENDPOINT**  
**Parameters (all optional):**
- `sort_by` (string): `popularity.asc`, `popularity.desc`, `release_date.asc`, `release_date.desc`, `revenue.asc`, `revenue.desc`, `primary_release_date.asc`, `primary_release_date.desc`, `original_title.asc`, `original_title.desc`, `vote_average.asc`, `vote_average.desc`, `vote_count.asc`, `vote_count.desc`
- `page` (integer)
- `language` (string)
- `region` (string)
- `with_genres` (string): Comma-separated genre IDs
- `without_genres` (string): Exclude genres
- `with_keywords` (string): Comma-separated keyword IDs
- `without_keywords` (string): Exclude keywords
- `primary_release_year` (integer)
- `primary_release_date.gte` (string): YYYY-MM-DD
- `primary_release_date.lte` (string): YYYY-MM-DD
- `release_date.gte` (string)
- `release_date.lte` (string)
- `with_release_type` (integer): Release type IDs
- `year` (integer)
- `vote_count.gte` (integer): Minimum vote count
- `vote_count.lte` (integer): Maximum vote count
- `vote_average.gte` (number): Minimum rating
- `vote_average.lte` (number): Maximum rating
- `with_cast` (string): Comma-separated person IDs
- `with_crew` (string): Comma-separated person IDs
- `with_companies` (string): Comma-separated company IDs
- `with_runtime.gte` (integer): Minimum runtime in minutes
- `with_runtime.lte` (integer): Maximum runtime
- `with_original_language` (string): ISO 639-1 code
- `with_watch_providers` (string): Comma-separated provider IDs
- `watch_region` (string): ISO 3166-1 code
- `with_watch_monetization_types` (string): `flatrate`, `free`, `ads`, `rent`, `buy`

**Use Cases:**
- Advanced filtering (genre, year, rating, etc.)
- Custom movie discovery
- Filtered browsing
- Recommendation engines
- **This is the endpoint to use for complex filtering!**

#### 57. Discover TV Shows
**Endpoint:** `GET /discover/tv`  
**Current Implementation:** ❌ Not implemented  
**Description:** Discover TV shows with advanced filtering  
**Similar parameters to discover/movie:**
- `sort_by`, `page`, `language`, `timezone`
- `with_genres`, `without_genres`, `with_keywords`, `without_keywords`
- `first_air_date_year`, `first_air_date.gte`, `first_air_date.lte`
- `vote_count.gte`, `vote_count.lte`, `vote_average.gte`, `vote_average.lte`
- `with_cast`, `with_crew`, `with_companies`
- `with_runtime.gte`, `with_runtime.lte`
- `with_original_language`
- `with_watch_providers`, `watch_region`, `with_watch_monetization_types`
- `with_status` (Returning Series, Planned, In Production, Ended, Canceled, Pilot)
- `with_type` (Documentary, News, Miniseries, Reality, Scripted, Talk Show, Video)

**Use Cases:**
- Advanced TV filtering
- Custom TV discovery
- Filtered browsing

---

## 🔥 Trending Endpoints

#### 58. Get Trending All
**Endpoint:** `GET /trending/{media_type}/{time_window}`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get trending items (all, movies, TV, people)  
**Parameters:**
- `media_type` (string, required): `all`, `movie`, `tv`, `person`
- `time_window` (string, required): `day`, `week`
- `language` (string, optional)

**Examples:**
- `/trending/all/day` - Trending across all media types today
- `/trending/movie/week` - Trending movies this week
- `/trending/tv/day` - Trending TV shows today
- `/trending/person/week` - Trending people this week

**Use Cases:**
- Trending section
- "What's hot" feature
- Home page highlights
- Real-time popularity tracking

---

## 🎭 Genre Endpoints

#### 59. Get Movie Genres
**Endpoint:** `GET /genre/movie/list`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get the list of official genres for movies  
**Response:**
- `genres`: Array of genre objects with `id` and `name`

**Example Genres:**
- Action (28), Adventure (12), Animation (16), Comedy (35), Crime (80), Documentary (99), Drama (18), Family (10751), Fantasy (14), History (36), Horror (27), Music (10402), Mystery (9648), Romance (10749), Science Fiction (878), TV Movie (10770), Thriller (53), War (10752), Western (37)

**Use Cases:**
- Genre filter dropdowns
- Genre-based navigation
- Filter menus

#### 60. Get TV Genres
**Endpoint:** `GET /genre/tv/list`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get the list of official genres for TV shows

**Use Cases:**
- TV genre filters
- Category navigation

---

## 📦 Collection Endpoints

#### 61. Get Collection Details
**Endpoint:** `GET /collection/{collection_id}`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get collection details (e.g., "The Lord of the Rings Collection")  
**Parameters:**
- `collection_id` (integer, required)
- `language` (string, optional)

**Response:**
- `id`, `name`, `overview`, `poster_path`, `backdrop_path`
- `parts`: Array of movies in the collection

**Use Cases:**
- Collection pages
- Movie series display
- Franchise information

#### 62. Get Collection Images
**Endpoint:** `GET /collection/{collection_id}/images`  
**Current Implementation:** ❌ Not implemented

#### 63. Get Collection Translations
**Endpoint:** `GET /collection/{collection_id}/translations`  
**Current Implementation:** ❌ Not implemented

---

## 🏢 Company Endpoints

#### 64. Get Company Details
**Endpoint:** `GET /company/{company_id}`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get company details (production companies)  
**Response:**
- `id`, `name`, `description`, `headquarters`, `homepage`
- `logo_path`, `origin_country`, `parent_company`

**Use Cases:**
- Production company pages
- Company information
- Studio pages

#### 65. Get Company Alternative Names
**Endpoint:** `GET /company/{company_id}/alternative_names`  
**Current Implementation:** ❌ Not implemented

#### 66. Get Company Images
**Endpoint:** `GET /company/{company_id}/images`  
**Current Implementation:** ❌ Not implemented

---

## ⭐ Review & Rating Endpoints

#### 67. Get Review Details
**Endpoint:** `GET /review/{review_id}`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get review details by review ID

#### 68. Add Movie Rating (Authenticated)
**Endpoint:** `POST /movie/{movie_id}/rating`  
**Current Implementation:** ❌ Not implemented (requires auth)  
**Description:** Rate a movie (requires user authentication)  
**Authentication:** Required  
**Body:** `{ "value": 8.5 }` (0.5 to 10.0)

#### 69. Delete Movie Rating (Authenticated)
**Endpoint:** `DELETE /movie/{movie_id}/rating`  
**Current Implementation:** ❌ Not implemented (requires auth)  
**Description:** Remove a movie rating

#### 70. Add TV Rating (Authenticated)
**Endpoint:** `POST /tv/{tv_id}/rating`  
**Current Implementation:** ❌ Not implemented (requires auth)

#### 71. Delete TV Rating (Authenticated)
**Endpoint:** `DELETE /tv/{tv_id}/rating`  
**Current Implementation:** ❌ Not implemented (requires auth)

#### 72. Add TV Episode Rating (Authenticated)
**Endpoint:** `POST /tv/{tv_id}/season/{season_number}/episode/{episode_number}/rating`  
**Current Implementation:** ❌ Not implemented (requires auth)

#### 73. Delete TV Episode Rating (Authenticated)
**Endpoint:** `DELETE /tv/{tv_id}/season/{season_number}/episode/{episode_number}/rating`  
**Current Implementation:** ❌ Not implemented (requires auth)

---

## 🎥 Video Endpoints

Videos are typically retrieved via:
- `/movie/{movie_id}/videos`
- `/tv/{tv_id}/videos`
- `/tv/{tv_id}/season/{season_number}/episode/{episode_number}/videos`

**Video Types:**
- `Trailer` - Official trailers
- `Teaser` - Teaser videos
- `Clip` - Clips from the media
- `Featurette` - Behind-the-scenes
- `Opening Credits` - Opening credits
- `Behind the Scenes` - BTS content
- `Bloopers` - Bloopers

**Video Sites:**
- `YouTube` - YouTube (most common)
- `Vimeo` - Vimeo

**Use Cases:**
- Trailer display
- Video galleries
- YouTube integration
- Preview content

---

## 🌐 Configuration Endpoints

#### 74. Get API Configuration
**Endpoint:** `GET /configuration`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get system-wide configuration information  
**Response:**
- `images`: Base URLs, secure base URL, backdrop sizes, logo sizes, poster sizes, profile sizes, still sizes
- `change_keys`: Array of change keys

**Use Case:** Getting image base URLs and available sizes (already hardcoded, but useful for dynamic setup)

#### 75. Get Countries
**Endpoint:** `GET /configuration/countries`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get list of countries (ISO 3166-1)

#### 76. Get Jobs
**Endpoint:** `GET /configuration/jobs`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get list of jobs/departments in the film industry

#### 77. Get Languages
**Endpoint:** `GET /configuration/languages`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get list of languages (ISO 639-1)

#### 78. Get Primary Translations
**Endpoint:** `GET /configuration/primary_translations`  
**Current Implementation:** ❌ Not implemented

#### 79. Get Timezones
**Endpoint:** `GET /configuration/timezones`  
**Current Implementation:** ❌ Not implemented

---

## 🎬 Watch Providers

#### 80. Get Available Regions
**Endpoint:** `GET /watch/providers/regions`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get list of regions where watch providers are available

#### 81. Get Movie Providers
**Endpoint:** `GET /watch/providers/movie`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get list of all movie watch providers  
**Parameters:**
- `watch_region` (string, optional): ISO 3166-1 code

#### 82. Get TV Providers
**Endpoint:** `GET /watch/providers/tv`  
**Current Implementation:** ❌ Not implemented  
**Description:** Get list of all TV watch providers

---

## 🔍 Find Endpoint

#### 83. Find by External ID
**Endpoint:** `GET /find/{external_id}`  
**Current Implementation:** ❌ Not implemented  
**Description:** Find media by external ID (IMDB, TVDB, etc.)  
**Parameters:**
- `external_id` (string, required): External ID
- `external_source` (string, required): `imdb_id`, `facebook_id`, `instagram_id`, `twitter_id`, `wikidata_id`, `tiktok_id`, `youtube_id`

**Use Case:** Finding TMDB ID from IMDB ID or other external IDs

---

## 📝 Common Parameters

### Pagination
- `page` (integer): Page number (usually 1-500, default: 1)

### Language
- `language` (string): ISO 639-1 code (e.g., "en-US", "fr-FR", "es-ES")
- Default: "en-US"

### Region
- `region` (string): ISO 3166-1 alpha-2 country code (e.g., "US", "GB", "FR")

### Append to Response
- `append_to_response` (string): Comma-separated list of sub-requests
- Example: `"credits,videos,images"` returns all in one request
- Available: `credits`, `videos`, `images`, `similar`, `recommendations`, `reviews`, `keywords`, `external_ids`, `release_dates`, `watch/providers`, etc.

**Usage Example:**
```
GET /movie/550?append_to_response=credits,videos,images
```
Returns movie details + credits + videos + images in one response

---

## 📊 Response Structures

### Movie Object (Simplified)
```json
{
  "id": 550,
  "title": "Fight Club",
  "overview": "A ticking-time-bomb...",
  "release_date": "1999-10-15",
  "poster_path": "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
  "backdrop_path": "/87hTDiay2N2qWyX4ymmHL5z1xQZ.jpg",
  "vote_average": 8.433,
  "vote_count": 27847,
  "popularity": 87.437,
  "adult": false,
  "video": false,
  "genre_ids": [18],
  "original_language": "en",
  "original_title": "Fight Club",
  "runtime": 139,
  "budget": 63000000,
  "revenue": 100853753,
  "status": "Released",
  "tagline": "Mischief. Mayhem. Soap.",
  "homepage": "https://www.foxmovies.com/movies/fight-club"
}
```

### TV Show Object (Simplified)
```json
{
  "id": 1396,
  "name": "Breaking Bad",
  "overview": "When Walter White...",
  "first_air_date": "2008-01-20",
  "last_air_date": "2013-09-29",
  "poster_path": "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
  "backdrop_path": "/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg",
  "vote_average": 9.275,
  "vote_count": 8749,
  "popularity": 494.627,
  "genre_ids": [80, 18],
  "original_language": "en",
  "original_name": "Breaking Bad",
  "number_of_seasons": 5,
  "number_of_episodes": 62,
  "status": "Ended",
  "in_production": false,
  "episode_run_time": [47, 45]
}
```

### Paginated Response
```json
{
  "page": 1,
  "results": [...],
  "total_pages": 500,
  "total_results": 10000
}
```

### Person Object (Simplified)
```json
{
  "id": 819,
  "name": "Edward Norton",
  "biography": "Edward Harrison Norton...",
  "birthday": "1969-08-18",
  "deathday": null,
  "place_of_birth": "Boston, Massachusetts, USA",
  "profile_path": "/5XBzD5WuTyVQZeS4VI25z2moMeY.jpg",
  "known_for_department": "Acting",
  "gender": 2,
  "popularity": 27.789,
  "also_known_as": ["Ed Norton", "Edward Harrison Norton"]
}
```

---

## 🎯 Quick Reference: Most Used Endpoints

### For Movie Lists:
1. **Popular Movies**: `/movie/popular` ✅
2. **Now Playing**: `/movie/now_playing` ✅
3. **Upcoming**: `/movie/upcoming` ✅
4. **Top Rated**: `/movie/top_rated` ✅
5. **Trending**: `/trending/movie/day` or `/trending/movie/week` ❌
6. **Discover (Filtered)**: `/discover/movie?with_genres=28&sort_by=popularity.desc` ❌

### For Movie Details:
1. **Details**: `/movie/{id}` ✅
2. **Details + Credits + Videos**: `/movie/{id}?append_to_response=credits,videos,images` ✅ (with append)
3. **Cast & Crew**: `/movie/{id}/credits` (or via append_to_response) ❌
4. **Videos/Trailers**: `/movie/{id}/videos` ❌
5. **Similar Movies**: `/movie/{id}/similar` ❌
6. **Recommendations**: `/movie/{id}/recommendations` ❌
7. **Reviews**: `/movie/{id}/reviews` ❌
8. **Watch Providers**: `/movie/{id}/watch/providers` ❌

### For TV Lists:
1. **Popular TV**: `/tv/popular` ✅
2. **Airing Today**: `/tv/airing_today` ✅
3. **On The Air**: `/tv/on_the_air` ✅
4. **Top Rated**: `/tv/top_rated` ✅
5. **Trending**: `/trending/tv/day` or `/trending/tv/week` ❌

### For TV Details:
1. **Details**: `/tv/{id}` ✅
2. **Seasons**: `/tv/{id}/season/{season_number}` ❌
3. **Episodes**: `/tv/{id}/season/{season_number}/episode/{episode_number}` ❌
4. **Cast & Crew**: `/tv/{id}/credits` ❌
5. **Similar TV**: `/tv/{id}/similar` ❌

### For Search:
1. **Search Movies**: `/search/movie?query=batman` ❌
2. **Search TV**: `/search/tv?query=breaking` ❌
3. **Search People**: `/search/person?query=leonardo` ❌
4. **Multi Search**: `/search/multi?query=batman` ❌ (searches all)

### For Filtering/Discovery:
1. **Discover Movies**: `/discover/movie?with_genres=28&year=2020&sort_by=popularity.desc` ❌
2. **Discover TV**: `/discover/tv?with_genres=18&sort_by=popularity.desc` ❌

### For People:
1. **Person Details**: `/person/{id}` ❌
2. **Person Credits**: `/person/{id}/combined_credits` ❌
3. **Popular People**: `/person/popular` ❌

### For Genres:
1. **Movie Genres**: `/genre/movie/list` ❌
2. **TV Genres**: `/genre/tv/list` ❌

---

## 💡 Implementation Recommendations

### Priority 1 (Essential Features):
- ✅ Movie/TV listing (already done)
- ❌ Search functionality (`/search/movie`, `/search/tv`, `/search/multi`)
- ❌ Movie/TV detail pages (`/movie/{id}`, `/tv/{id}` with `append_to_response`)
- ❌ Cast & Crew display (`/movie/{id}/credits` or via append)
- ❌ Similar/Recommended content (`/movie/{id}/similar`, `/movie/{id}/recommendations`)

### Priority 2 (Enhanced Features):
- ❌ Trending section (`/trending/all/day`, `/trending/movie/week`)
- ❌ Genre filtering (`/genre/movie/list`, `/discover/movie?with_genres=28`)
- ❌ Advanced discovery/filtering (`/discover/movie` with multiple filters)
- ❌ Person/actor pages (`/person/{id}`, `/person/{id}/combined_credits`)
- ❌ Reviews display (`/movie/{id}/reviews`)

### Priority 3 (Advanced Features):
- ❌ TV seasons/episodes (`/tv/{id}/season/{season_number}`)
- ❌ Watch providers ("Where to watch") (`/movie/{id}/watch/providers`)
- ❌ Collections (`/collection/{collection_id}`)
- ❌ Video galleries (`/movie/{id}/videos`)
- ❌ Images galleries (`/movie/{id}/images`)

### Priority 4 (User Features - Requires Auth):
- ❌ User ratings (POST/DELETE `/movie/{id}/rating`)
- ❌ Favorites (requires auth session)
- ❌ Watchlist (requires auth session)

---

## 🔑 Key Notes

1. **Always use `append_to_response`** when you need multiple sub-resources (credits, videos, images) to reduce API calls
2. **Discover endpoint is powerful** - use it for filtering, sorting, and custom discovery
3. **Search vs Discover**: Use Search for query-based results, Discover for filtered browsing
4. **Pagination**: Most list endpoints return 20 items per page, max 500 pages
5. **Image URLs**: Use `getTmdbImageUrl(path, size)` helper function with sizes: `w92`, `w154`, `w185`, `w342`, `w500`, `w780`, `original`
6. **Rate Limiting**: TMDB API has rate limits, cache responses when possible
7. **Authentication**: Some endpoints require user authentication (ratings, favorites, watchlist)
8. **Language & Region**: Use these parameters for internationalization

---

**Last Updated:** 2026-01-10  
**API Version:** v3  
**Documentation:** https://developer.themoviedb.org/reference/getting-started

