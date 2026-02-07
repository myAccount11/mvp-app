import { useParams, Link, useLocation } from "react-router";
import { useEffect, useRef, useState } from "react";
import { Row, Col, Typography, Rate, Tag, Space, Divider, Button, Avatar } from "antd";
import { useTranslation } from "../../i18n/hooks";
import { useAppSelector } from "../../store/hooks";
import { selectIsAuthenticated } from "../../store/slices/authSlice";
import { CreateRoomButton } from "../../features/room/CreateRoomButton";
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
  RightOutlined,
  LeftOutlined,
  CloseOutlined
} from "@ant-design/icons";
import {
  useGetMovieDetailsQuery,
  useGetSimilarMoviesQuery,
  useGetMovieImagesQuery,
  useGetTvDetailsQuery,
  useGetSimilarTVQuery,
  useGetTVImagesQuery
} from "../../store/api/tmdbApi";
import { getTmdbImageUrl } from "../../services/api/tmdbClient";
import { getIframeUrl } from "../../services/api/iframeConfig";
import { SkeletonMovieDetail, UIEmpty } from "../../components/UIKit";
import { designTokens } from "../../theme";
import { YouTubePlayer } from "../../components/YouTubePlayer";
import "./movieDetail.css";

const { Title, Text, Paragraph } = Typography;

export default function MovieDetail() {
  const { id, locale } = useParams();
  const location = useLocation();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const itemId = parseInt(id, 10);
  const hasScrapedRef = useRef(false);
  const [kinopoiskId, setKinopoiskId] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  const { t } = useTranslation();

  // Detect if we're on a TV or Movie page
  const isTV = location.pathname.includes('/tv/');

  // Conditionally use Movie or TV API hooks
  const { data: movieData, isLoading: movieLoading, error: movieError } = useGetMovieDetailsQuery(itemId, {
    skip: !itemId || isNaN(itemId) || isTV,
  });

  const { data: tvData, isLoading: tvLoading, error: tvError } = useGetTvDetailsQuery(itemId, {
    skip: !itemId || isNaN(itemId) || !isTV,
  });

  const { data: similarMovies } = useGetSimilarMoviesQuery(itemId, {
    skip: !itemId || isNaN(itemId) || isTV,
  });

  const { data: similarTV } = useGetSimilarTVQuery(itemId, {
    skip: !itemId || isNaN(itemId) || !isTV,
  });

  const { data: movieImages } = useGetMovieImagesQuery(itemId, {
    skip: !itemId || isNaN(itemId) || isTV,
  });

  const { data: tvImages } = useGetTVImagesQuery(itemId, {
    skip: !itemId || isNaN(itemId) || !isTV,
  });

  // Use the appropriate data based on type
  const data = isTV ? tvData : movieData;
  const isLoading = isTV ? tvLoading : movieLoading;
  const error = isTV ? tvError : movieError;
  const images = isTV ? tvImages : movieImages;
  const similarItems = isTV ? similarTV : similarMovies;

  // Run Kinopoisk scraper when data is loaded
  useEffect(() => {
    if (hasScrapedRef.current || !data || isLoading) {
      return;
    }

    // Get original title from data (works for both movie and TV)
    const originalTitle = data.original_title || data.title || data.original_name || data.name;

    if (originalTitle) {
      hasScrapedRef.current = true;

      // Call API endpoint to run scraper server-side
      const fetchKinopoiskId = async () => {
        try {
          const response = await fetch(`/api/kinopoisk?title=${encodeURIComponent(originalTitle)}`);
          const result = await response.json();

          if (result.success && result.dataId) {
            console.log(`✅ Kinopoisk ID for "${originalTitle}": ${result.dataId}`);
            setKinopoiskId(result.dataId);
          } else {
            console.log(`⚠️  No Kinopoisk ID found for "${originalTitle}"`);
          }
        } catch (err) {
          console.error(`❌ Error fetching Kinopoisk ID for "${originalTitle}":`, err);
        }
      };

      fetchKinopoiskId();
    }
  }, [data, isLoading]);

  // Keyboard navigation for gallery - must be before any conditional returns
  useEffect(() => {
    if (!showGallery) return;

    const allImages = images?.backdrops || [];
    if (allImages.length === 0) return;

    const handleKeyPress = (e) => {
      if (e.key === 'ArrowRight') {
        setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
      }
      if (e.key === 'ArrowLeft') {
        setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
      }
      if (e.key === 'Escape') {
        setShowGallery(false);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [showGallery, images]);

  // Scroll animation for backdrop image
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    // Throttle scroll events for better performance
    let ticking = false;
    const scrollListener = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', scrollListener, { passive: true });
    return () => window.removeEventListener('scroll', scrollListener);
  }, []);

  if (isLoading) {
    return <SkeletonMovieDetail />;
  }

  if (error || !data) {
    return (
      <div className="ui-error-container">
        <UIEmpty description={isTV ? t("media.tvNotFound") : t("media.movieNotFound")} />
      </div>
    );
  }

  // Extract data (works for both movie and TV)
  const title = data.title || data.name || t("common.unknown");
  const overview = data.overview || "";

  // Date handling
  const releaseDate = data.release_date || data.first_air_date || "";
  const lastAirDate = data.last_air_date || "";
  const year = releaseDate ? new Date(releaseDate).getFullYear() : null;
  const endYear = lastAirDate && isTV ? new Date(lastAirDate).getFullYear() : null;

  // Runtime
  const runtime = data.runtime || data.episode_run_time?.[0] || 0;

  // Rating
  const rating = data.vote_average ? (data.vote_average / 10) * 5 : 0;
  const ratingValue = data.vote_average?.toFixed(1) || t("common.na");

  // Common fields
  const genres = data.genres || [];
  const tagline = data.tagline || "";

  // Movie-specific fields
  const budget = data.budget || 0;
  const revenue = data.revenue || 0;

  // TV-specific fields
  const numberOfSeasons = data.number_of_seasons || 0;
  const numberOfEpisodes = data.number_of_episodes || 0;
  const status = data.status || "";
  const creators = data.created_by || [];

  // Images
  const backdropPath = data.backdrop_path
    ? getTmdbImageUrl(data.backdrop_path, "original")
    : null;
  const posterPath = data.poster_path
    ? getTmdbImageUrl(data.poster_path, "w500")
    : null;

  // Credits (from append_to_response or separate call)
  const credits = data.credits || {};
  const cast = credits.cast || [];
  const crew = credits.crew || [];

  // Get director/creator, writer, and producers
  const director = crew.find((person) => person.job === "Director");
  const writer = crew.find((person) => person.job === "Writer" || person.job === "Screenplay");
  const producers = crew.filter((person) => person.job === "Producer").slice(0, 3);
  const topCast = cast.slice(0, 6); // Top 6 cast members for main display

  // Videos (from append_to_response)
  const videos = data.videos?.results || [];
  const trailer = videos.find(
    (video) => video.type === "Trailer" && video.site === "YouTube"
  );
  const teaser = videos.find(
    (video) => video.type === "Teaser" && video.site === "YouTube"
  );
  const mainVideo = trailer || teaser || videos[0];

  // Gallery images
  const galleryImages = images?.backdrops?.slice(0, 4) || [];
  const allGalleryImages = images?.backdrops || [];

  // Similar items - show all
  const similarItemsList = similarItems?.results || [];

  // Production companies
  const productionCompanies = data.production_companies?.slice(0, 3) || [];

  // Gallery handlers
  const openGallery = (index) => {
    setCurrentImageIndex(index);
    setShowGallery(true);
  };

  const closeGallery = () => {
    setShowGallery(false);
  };

  // Calculate scroll-based transforms
  const parallaxOffset = scrollY * 0.5; // Parallax effect
  const scale = 1 + scrollY * 0.0003; // Zoom effect
  const backdropOpacity = Math.max(0, 1 - scrollY / 600); // Fade out effect
  const contentSlideUp = -scrollY * 0.8; // Content moves up faster
  const contentOpacity = Math.max(0, 1 - scrollY / 400); // Content fades out sooner

  return (
    <div className="movie-detail-page">
      {/* Hero Section with Backdrop and Play Button */}
      <div className="movie-detail-hero movie-detail-page-animate-hero">
        {backdropPath && (
          <>
            <img
              src={backdropPath}
              alt={title}
              className="movie-detail-backdrop-image"
              style={{
                transform: `translateY(${parallaxOffset}px) scale(${scale})`,
                opacity: backdropOpacity,
              }}
            />
            <div className="movie-detail-backdrop-overlay" />
          </>
        )}

        {/* Hero Bottom Bar */}
        <div
          className="movie-detail-hero-bottom"
          style={{
            transform: `translateX(-50%) translateY(${contentSlideUp}px)`,
            opacity: contentOpacity,
          }}
        >
          <div className="movie-detail-hero-title">
            <h1>{title} {year && `(${year}${isTV && endYear && endYear !== year ? ` - ${endYear}` : ""})`}</h1>
          </div>
          <div className="movie-detail-hero-actions">
            <Button className="movie-detail-hero-btn" icon={<StarOutlined />}>
              {t("detail.imdbId")}
            </Button>
            <Button onClick={() => setShowTrailer(!showTrailer)} className="movie-detail-hero-btn" icon={<PlayCircleOutlined />}>
              {t("detail.watchTrailer")}
            </Button>
            <Button className="movie-detail-hero-btn" icon={<HeartOutlined />}>
              {t("detail.subFavorites")}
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
              {t("common.close")}
            </button>
          </div>
        </div>
      )}

      {/* Gallery Slideshow Modal */}
      {showGallery && allGalleryImages.length > 0 && (
        <div className="movie-detail-gallery-modal" onClick={closeGallery}>
          <div className="movie-detail-gallery-modal-content" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button className="movie-detail-gallery-close" onClick={closeGallery}>
              <CloseOutlined />
            </button>

            {/* Previous Button */}
            {allGalleryImages.length > 1 && (
              <button
                className="movie-detail-gallery-prev"
                onClick={() => setCurrentImageIndex((prev) => (prev - 1 + allGalleryImages.length) % allGalleryImages.length)}
              >
                <LeftOutlined />
              </button>
            )}

            {/* Image */}
            <div className="movie-detail-gallery-image-wrapper">
              <img
                src={getTmdbImageUrl(allGalleryImages[currentImageIndex].file_path, "original")}
                alt={`${title} screenshot ${currentImageIndex + 1}`}
                className="movie-detail-gallery-modal-image"
              />
            </div>

            {/* Next Button */}
            {allGalleryImages.length > 1 && (
              <button
                className="movie-detail-gallery-next"
                onClick={() => setCurrentImageIndex((prev) => (prev + 1) % allGalleryImages.length)}
              >
                <RightOutlined />
              </button>
            )}

            {/* Image Counter */}
            <div className="movie-detail-gallery-counter">
              {currentImageIndex + 1} / {allGalleryImages.length}
            </div>
          </div>
        </div>
      )}

      {/* Main Content Section */}
      <div className="movie-detail-content">
        <div className="movie-detail-container">
          {/* Left Sidebar */}
          <div className="movie-detail-sidebar movie-detail-page-animate-sidebar">
            {/* Poster */}
            <div className="movie-detail-poster-wrapper">
              {posterPath ? (
                <img src={posterPath} alt={title} className="movie-detail-poster" />
              ) : (
                <div className="movie-detail-poster-placeholder">
                  <Text>{t("detail.noPoster")}</Text>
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
                {t("detail.watchTrailer")}
              </Button>
              {isAuthenticated && (
                <CreateRoomButton
                  mediaType={isTV ? "tv" : "movie"}
                  tmdbId={itemId}
                  kinopoiskId={kinopoiskId}
                  title={title}
                  frontendBaseUrl={typeof window !== "undefined" && locale ? `${window.location.origin}/${locale}` : undefined}
                  className="movie-detail-action-btn"
                />
              )}
              <Button
                block
                size="large"
                icon={<PlusOutlined />}
                className="movie-detail-action-btn"
              >
                {t("detail.addToRent")}
              </Button>
              <Button
                block
                size="large"
                icon={<SoundOutlined />}
                className="movie-detail-action-btn"
              >
                {t("detail.soundtrack")}
              </Button>
            </div>
          </div>

          {/* Right Content Area */}
          <div className="movie-detail-main movie-detail-page-animate-content">
            {/* Title and Badge */}
            <div className="movie-detail-header">
              <div className="movie-detail-title-row">
                <h2 className="movie-detail-main-title">{title}</h2>
                <Tag className="movie-detail-badge">{isTV ? t("media.tvSeries").toUpperCase() : t("media.cinema")}</Tag>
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
                <span className="movie-detail-imdb-badge">{t("detail.imdb")}</span>
              </div>
              <div className="movie-detail-meta-info">
                {runtime > 0 && <span>{runtime} {isTV ? t("detail.runtimeEpisodeShort") : t("detail.runtimeMinutesShort")}</span>}
                {isTV && numberOfSeasons > 0 && <span>{numberOfSeasons} {numberOfSeasons === 1 ? t("detail.season") : t("detail.seasons")}</span>}
                {genres.slice(0, 3).map((genre, idx) => (
                  <span key={genre.id}>
                    {idx > 0 && " · "}
                    {genre.name}
                  </span>
                ))}
                <Tag className="movie-detail-od-caps">{t("detail.odCaps")}</Tag>
              </div>
            </div>

            {/* Details Section */}
            <div className="movie-detail-details">
              <Title level={4}>{t("detail.details")}</Title>
              <div className="movie-detail-details-grid">
                {!isTV && director && (
                  <div className="movie-detail-detail-item">
                    <Text strong>{t("detail.director")}:</Text>
                    <Text>{director.name}</Text>
                  </div>
                )}
                {isTV && creators.length > 0 && (
                  <div className="movie-detail-detail-item">
                    <Text strong>{t("detail.creator")}:</Text>
                    <Text>{creators.map(c => c.name).join(", ")}</Text>
                  </div>
                )}
                {writer && (
                  <div className="movie-detail-detail-item">
                    <Text strong>{t("detail.writer")}:</Text>
                    <Text>{writer.name}</Text>
                  </div>
                )}
                {productionCompanies.length > 0 && (
                  <div className="movie-detail-detail-item">
                    <Text strong>{t("detail.companies")}:</Text>
                    <Text>{productionCompanies.map(c => c.name).join(", ")}</Text>
                  </div>
                )}
                {releaseDate && (
                  <div className="movie-detail-detail-item">
                    <Text strong>{isTV ? t("detail.firstAirDate") + ":" : t("detail.releaseDate") + ":"}</Text>
                    <Text>{new Date(releaseDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</Text>
                  </div>
                )}
                {!isTV && revenue > 0 && (
                  <div className="movie-detail-detail-item">
                    <Text strong>{t("detail.boxOffice")}:</Text>
                    <Text>${revenue.toLocaleString()} USD</Text>
                  </div>
                )}
                {isTV && status && (
                  <div className="movie-detail-detail-item">
                    <Text strong>{t("detail.status")}:</Text>
                    <Text>{status}</Text>
                  </div>
                )}
                {data.original_language && (
                  <div className="movie-detail-detail-item">
                    <Text strong>{isTV ? t("detail.language") + ":" : t("detail.trafilmNet") + ":"}</Text>
                    <Text>{data.original_language.toUpperCase()}</Text>
                  </div>
                )}
              </div>
            </div>

            {/* Storyline Section */}
            {overview && (
                <div className="movie-detail-storyline">
                  <Title level={4}>{t("detail.storyline")}</Title>
                  <Paragraph className="movie-detail-storyline-text">
                    {overview}
                  </Paragraph>
                </div>
            )}

            {/* Iframe Player Section */}
            <div className="movie-detail-storyline">
              <div className="movie-detail-iframe-wrapper">
                {kinopoiskId ? (
                    <iframe
                        src={getIframeUrl(kinopoiskId)}
                        allowFullScreen
                        className="movie-detail-iframe"
                        title={`${title} - Player`}
                    />
                ) : (
                    <div className="movie-detail-iframe-skeleton" aria-hidden />
                )}
              </div>
            </div>

            {/* Cast Section */}
            <div className="movie-detail-cast-section movie-detail-page-animate-section movie-detail-page-animate-delay-1">
              <Title level={4}>{t("detail.cast")}</Title>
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
              <div className="movie-detail-gallery-section movie-detail-page-animate-section movie-detail-page-animate-delay-2">
                <Title level={4}>{t("detail.gallery")}</Title>
                <div className="movie-detail-gallery-grid">
                  {galleryImages.map((image, idx) => (
                    <div
                      key={idx}
                      className="movie-detail-gallery-item"
                      onClick={() => openGallery(idx)}
                    >
                      <img
                        src={getTmdbImageUrl(image.file_path, "w300")}
                        alt={`${title} screenshot ${idx + 1}`}
                        className="movie-detail-gallery-image"
                      />
                    </div>
                  ))}
                  {allGalleryImages.length > 4 && (
                    <div
                      className="movie-detail-gallery-more"
                      onClick={() => openGallery(4)}
                    >
                      <PlusOutlined />
                      <span>{allGalleryImages.length - 4} {t("common.more")}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Similar Movies/TV Shows Section */}
      {similarItemsList.length > 0 && (
        <div className="movie-detail-similar-section movie-detail-page-animate-section movie-detail-page-animate-delay-3">
          <div className="movie-detail-similar-header">
            <Title level={3} className="movie-detail-similar-title">
              <PlayCircleOutlined /> {isTV ? t("media.similarTVShows") : t("media.similarMovies")}
            </Title>
          </div>
          <div className="movie-detail-similar-grid">
            {similarItemsList.map((similarItem) => {
              const similarPoster = similarItem.poster_path
                ? getTmdbImageUrl(similarItem.poster_path, "w300")
                : null;
              const similarYear = (isTV ? similarItem.first_air_date : similarItem.release_date)
                ? new Date(isTV ? similarItem.first_air_date : similarItem.release_date).getFullYear()
                : null;
              const similarRating = similarItem.vote_average?.toFixed(1) || t("common.na");
              const similarTitle = similarItem.title || similarItem.name;

              return (
                <Link
                  key={similarItem.id}
                  to={`/${isTV ? 'tv' : 'movie'}/${similarItem.id}`}
                  className="movie-detail-similar-card"
                >
                  {similarPoster ? (
                    <img
                      src={similarPoster}
                      alt={similarTitle}
                      className="movie-detail-similar-poster"
                    />
                  ) : (
                    <div className="movie-detail-similar-poster-placeholder">
                      {t("media.noImage")}
                    </div>
                  )}
                  <div className="movie-detail-similar-info">
                    <h4 className="movie-detail-similar-movie-title">
                      {similarTitle}
                    </h4>
                    <div className="movie-detail-similar-meta">
                      <span className="movie-detail-similar-year">
                        {similarYear || t("common.na")}
                      </span>
                      <div className="movie-detail-similar-rating">
                        <StarOutlined />
                        <span>{t("detail.imdb")} {similarRating}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

