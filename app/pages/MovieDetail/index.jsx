import { useParams, Link } from "react-router";
import { useEffect, useRef, useState } from "react";
import { Row, Col, Typography, Rate, Tag, Space, Divider, Button, Avatar } from "antd";
import {
  CalendarOutlined,
  ClockCircleOutlined,
  StarOutlined,
  PlayCircleOutlined,
  HeartOutlined,
  ShareAltOutlined,
  SoundOutlined,
  PlusOutlined,
  UserOutlined,
  RightOutlined
} from "@ant-design/icons";
import {
  useGetMovieDetailsQuery,
  useGetSimilarMoviesQuery,
  useGetMovieImagesQuery
} from "../../store/api/tmdbApi";
import { getTmdbImageUrl } from "../../services/api/tmdbClient";
import { getIframeUrl } from "../../services/api/iframeConfig";
import { UILoading, UIEmpty } from "../../components/UIKit";
import { designTokens } from "../../theme";
import { YouTubePlayer } from "../../components/YouTubePlayer";
import "./movieDetail.css";

const { Title, Text, Paragraph } = Typography;

export default function MovieDetail() {
  const { id } = useParams();
  const movieId = parseInt(id, 10);
  const hasScrapedRef = useRef(false);
  const [kinopoiskId, setKinopoiskId] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);

  const { data: movie, isLoading, error } = useGetMovieDetailsQuery(movieId, {
    skip: !movieId || isNaN(movieId),
  });

  const { data: similarMovies } = useGetSimilarMoviesQuery(movieId, {
    skip: !movieId || isNaN(movieId),
  });

  const { data: movieImages } = useGetMovieImagesQuery(movieId, {
    skip: !movieId || isNaN(movieId),
  });

  // Run Kinopoisk scraper when movie data is loaded
  useEffect(() => {
    if (hasScrapedRef.current || !movie || isLoading) {
      return;
    }

    // Get original title from movie data
    const originalTitle = movie.original_title || movie.title;

    if (originalTitle) {
      hasScrapedRef.current = true;

      // Call API endpoint to run scraper server-side
      const fetchKinopoiskId = async () => {
        try {
          const response = await fetch(`/api/kinopoisk?title=${encodeURIComponent(originalTitle)}`);
          const data = await response.json();

          if (data.success && data.dataId) {
            console.log(`✅ Kinopoisk ID for "${originalTitle}": ${data.dataId}`);
            setKinopoiskId(data.dataId);
          } else {
            console.log(`⚠️  No Kinopoisk ID found for "${originalTitle}"`);
          }
        } catch (error) {
          console.error(`❌ Error fetching Kinopoisk ID for "${originalTitle}":`, error);
        }
      };

      fetchKinopoiskId();
    }
  }, [movie, isLoading]);

  if (isLoading) {
    return <UILoading tip="Loading movie details..." />;
  }

  if (error || !movie) {
    return (
      <div className="ui-error-container">
        <UIEmpty description="Movie not found" />
      </div>
    );
  }

  // Extract data
  const title = movie.title || "Unknown";
  const overview = movie.overview || "";
  const releaseDate = movie.release_date || "";
  const year = releaseDate ? new Date(releaseDate).getFullYear() : null;
  const runtime = movie.runtime || 0;
  const rating = movie.vote_average ? (movie.vote_average / 10) * 5 : 0;
  const ratingValue = movie.vote_average?.toFixed(1) || "N/A";
  const genres = movie.genres || [];
  const tagline = movie.tagline || "";
  const budget = movie.budget || 0;
  const revenue = movie.revenue || 0;

  // Images
  const backdropPath = movie.backdrop_path
    ? getTmdbImageUrl(movie.backdrop_path, "original")
    : null;
  const posterPath = movie.poster_path
    ? getTmdbImageUrl(movie.poster_path, "w500")
    : null;

  // Credits (from append_to_response or separate call)
  const credits = movie.credits || {};
  const cast = credits.cast || [];
  const crew = credits.crew || [];

  // Get director, writer, and producers
  const director = crew.find((person) => person.job === "Director");
  const writer = crew.find((person) => person.job === "Writer" || person.job === "Screenplay");
  const producers = crew.filter((person) => person.job === "Producer").slice(0, 3);
  const topCast = cast.slice(0, 6); // Top 6 cast members for main display

  // Videos (from append_to_response)
  const videos = movie.videos?.results || [];
  const trailer = videos.find(
    (video) => video.type === "Trailer" && video.site === "YouTube"
  );
  const teaser = videos.find(
    (video) => video.type === "Teaser" && video.site === "YouTube"
  );
  const mainVideo = trailer || teaser || videos[0];

  // Gallery images
  const galleryImages = movieImages?.backdrops?.slice(0, 4) || [];

  // Similar movies
  const similarMoviesList = similarMovies?.results?.slice(0, 5) || [];

  // Production companies
  const productionCompanies = movie.production_companies?.slice(0, 3) || [];

  return (
    <div className="movie-detail-page">
      {/* Hero Section with Backdrop and Play Button */}
      <div className="movie-detail-hero">
        {backdropPath && (
          <>
            <img
              src={backdropPath}
              alt={title}
              className="movie-detail-backdrop-image"
            />
            <div className="movie-detail-backdrop-overlay" />
          </>
        )}

        {/* Play Button Overlay */}
        <div className="movie-detail-play-overlay">
          <button
            className="movie-detail-play-button"
            onClick={() => setShowTrailer(!showTrailer)}
            aria-label="Play Trailer"
          >
            <PlayCircleOutlined />
          </button>
        </div>

        {/* Hero Bottom Bar */}
        <div className="movie-detail-hero-bottom">
          <div className="movie-detail-hero-title">
            <h1>{title} {year && `(${year})`}</h1>
          </div>
          <div className="movie-detail-hero-actions">
            <Button className="movie-detail-hero-btn" icon={<StarOutlined />}>
              IMDB ID
            </Button>
            <Button className="movie-detail-hero-btn" icon={<PlayCircleOutlined />}>
              Watch Trailer
            </Button>
            <Button className="movie-detail-hero-btn" icon={<HeartOutlined />}>
              Sub/Favorites
            </Button>
          </div>
        </div>
      </div>

      {/* Trailer Modal */}
      {showTrailer && mainVideo && (
        <div className="movie-detail-trailer-modal" onClick={() => setShowTrailer(false)}>
          <div className="movie-detail-trailer-content" onClick={(e) => e.stopPropagation()}>
            <YouTubePlayer videoId={mainVideo.key} />
            <button className="movie-detail-close-btn" onClick={() => setShowTrailer(false)}>
              ×
            </button>
          </div>
        </div>
      )}

      {/* Main Content Section */}
      <div className="movie-detail-content">
        <div className="movie-detail-container">
          {/* Left Sidebar */}
          <div className="movie-detail-sidebar">
            {/* Poster */}
            <div className="movie-detail-poster-wrapper">
              {posterPath ? (
                <img src={posterPath} alt={title} className="movie-detail-poster" />
              ) : (
                <div className="movie-detail-poster-placeholder">
                  <Text>No Poster</Text>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="movie-detail-sidebar-actions">
              <Button
                type="primary"
                block
                size="large"
                icon={<PlayCircleOutlined />}
                onClick={() => setShowTrailer(true)}
                className="movie-detail-action-btn"
              >
                Watch Trailer
              </Button>
              <Button
                block
                size="large"
                icon={<PlusOutlined />}
                className="movie-detail-action-btn"
              >
                Add To rent
              </Button>
              <Button
                block
                size="large"
                icon={<SoundOutlined />}
                className="movie-detail-action-btn"
              >
                Soundtrack
              </Button>
            </div>
          </div>

          {/* Right Content Area */}
          <div className="movie-detail-main">
            {/* Title and Badge */}
            <div className="movie-detail-header">
              <div className="movie-detail-title-row">
                <h2 className="movie-detail-main-title">{title}</h2>
                <Tag className="movie-detail-badge">CINEMA</Tag>
              </div>
              {tagline && <p className="movie-detail-subtitle">{tagline}</p>}
            </div>

            {/* Rating and Info */}
            <div className="movie-detail-rating-section">
              <div className="movie-detail-rating">
                <StarOutlined className="movie-detail-star-icon" />
                <span className="movie-detail-rating-value">{ratingValue}</span>
                <span className="movie-detail-rating-max">/10</span>
                <Rate disabled allowHalf value={rating} className="movie-detail-stars" />
                <span className="movie-detail-imdb-badge">IMDB</span>
              </div>
              <div className="movie-detail-meta-info">
                <span>{runtime} min</span>
                {genres.slice(0, 3).map((genre, idx) => (
                  <span key={genre.id}>
                    {idx > 0 && " · "}
                    {genre.name}
                  </span>
                ))}
                <Tag className="movie-detail-od-caps">OD-CAPS</Tag>
              </div>
            </div>

            {/* Details Section */}
            <div className="movie-detail-details">
              <Title level={4}>Details</Title>
              <div className="movie-detail-details-grid">
                {director && (
                  <div className="movie-detail-detail-item">
                    <Text strong>Director:</Text>
                    <Text>{director.name}</Text>
                  </div>
                )}
                {writer && (
                  <div className="movie-detail-detail-item">
                    <Text strong>Writer:</Text>
                    <Text>{writer.name}</Text>
                  </div>
                )}
                {productionCompanies.length > 0 && (
                  <div className="movie-detail-detail-item">
                    <Text strong>Companies:</Text>
                    <Text>{productionCompanies.map(c => c.name).join(", ")}</Text>
                  </div>
                )}
                {releaseDate && (
                  <div className="movie-detail-detail-item">
                    <Text strong>Release Date:</Text>
                    <Text>{new Date(releaseDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</Text>
                  </div>
                )}
                {revenue > 0 && (
                  <div className="movie-detail-detail-item">
                    <Text strong>Box Office:</Text>
                    <Text>${revenue.toLocaleString()} USD</Text>
                  </div>
                )}
                {movie.original_language && (
                  <div className="movie-detail-detail-item">
                    <Text strong>TrafilmNet:</Text>
                    <Text>{movie.original_language.toUpperCase()}</Text>
                  </div>
                )}
              </div>
            </div>

            {/* Storyline Section */}
            {overview && (
                <div className="movie-detail-storyline">
                  <Title level={4}>Storyline</Title>
                  <Paragraph className="movie-detail-storyline-text">
                    {overview}
                  </Paragraph>
                </div>
            )}

            {/* Cast Section */}
            <div className="movie-detail-cast-section">
              <Title level={4}>Cast</Title>
              <div className="movie-detail-cast-grid">
                {topCast.map((actor) => {
                  const profilePath = actor.profile_path
                    ? getTmdbImageUrl(actor.profile_path, "w185")
                    : null;
                  return (
                    <div key={actor.id} className="movie-detail-cast-item">
                      <Avatar
                        size={64}
                        src={profilePath}
                        icon={!profilePath && <UserOutlined />}
                        className="movie-detail-cast-avatar"
                      />
                      <div className="movie-detail-cast-text">
                        <Text strong className="movie-detail-cast-name">{actor.name}</Text>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Gallery Section */}
            {galleryImages.length > 0 && (
              <div className="movie-detail-gallery-section">
                <Title level={4}>Gallery</Title>
                <div className="movie-detail-gallery-grid">
                  {galleryImages.map((image, idx) => (
                    <div key={idx} className="movie-detail-gallery-item">
                      <img
                        src={getTmdbImageUrl(image.file_path, "w300")}
                        alt={`${title} screenshot ${idx + 1}`}
                        className="movie-detail-gallery-image"
                      />
                    </div>
                  ))}
                  <div className="movie-detail-gallery-more">
                    <PlusOutlined />
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Similar Movies Section */}
      {similarMoviesList.length > 0 && (
        <div className="movie-detail-similar-section">
          <div className="movie-detail-similar-header">
            <Title level={3} className="movie-detail-similar-title">
              <PlayCircleOutlined /> Similar Movies
            </Title>
            <Link to="/movies/popular" className="movie-detail-similar-link">
              Item for Species <RightOutlined />
            </Link>
          </div>
          <div className="movie-detail-similar-grid">
            {similarMoviesList.map((similarMovie) => {
              const similarPoster = similarMovie.poster_path
                ? getTmdbImageUrl(similarMovie.poster_path, "w300")
                : null;
              const similarYear = similarMovie.release_date
                ? new Date(similarMovie.release_date).getFullYear()
                : null;
              const similarRating = similarMovie.vote_average?.toFixed(1) || "N/A";

              return (
                <Link
                  key={similarMovie.id}
                  to={`/movie/${similarMovie.id}`}
                  className="movie-detail-similar-card"
                >
                  {similarPoster ? (
                    <img
                      src={similarPoster}
                      alt={similarMovie.title}
                      className="movie-detail-similar-poster"
                    />
                  ) : (
                    <div className="movie-detail-similar-poster-placeholder">
                      No Image
                    </div>
                  )}
                  <div className="movie-detail-similar-info">
                    <h4 className="movie-detail-similar-movie-title">
                      {similarMovie.title}
                    </h4>
                    <div className="movie-detail-similar-meta">
                      <span className="movie-detail-similar-year">
                        {similarYear || "N/A"}
                      </span>
                      <div className="movie-detail-similar-rating">
                        <StarOutlined />
                        <span>IMDB {similarRating}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Iframe Player Section */}
      {kinopoiskId && (
        <div className="movie-detail-player-section">
          <div className="movie-detail-container">
            <div className="movie-detail-iframe-wrapper">
              <iframe
                src={getIframeUrl(kinopoiskId)}
                allowFullScreen
                className="movie-detail-iframe"
                title={`${title} - Player`}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

