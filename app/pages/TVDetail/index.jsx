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
  useGetTvDetailsQuery, 
  useGetSimilarTVQuery,
  useGetTVImagesQuery 
} from "../../store/api/tmdbApi";
import { getTmdbImageUrl } from "../../services/api/tmdbClient";
import { getIframeUrl } from "../../services/api/iframeConfig";
import { UILoading, UIEmpty } from "../../components/UIKit";
import { designTokens } from "../../theme";
import { YouTubePlayer } from "../../components/YouTubePlayer";
import "./tvDetail.css";

const { Title, Text, Paragraph } = Typography;

export default function TVDetail() {
  const { id } = useParams();
  const tvId = parseInt(id, 10);
  const hasScrapedRef = useRef(false);
  const [kinopoiskId, setKinopoiskId] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);

  const { data: tv, isLoading, error } = useGetTvDetailsQuery(tvId, {
    skip: !tvId || isNaN(tvId) || !id,
  });

  const { data: similarTV } = useGetSimilarTVQuery(tvId, {
    skip: !tvId || isNaN(tvId),
  });

  const { data: tvImages } = useGetTVImagesQuery(tvId, {
    skip: !tvId || isNaN(tvId),
  });

  // Run Kinopoisk scraper when TV data is loaded
  useEffect(() => {
    if (hasScrapedRef.current || !tv || isLoading) {
      return;
    }

    // Get original name from TV data
    const originalTitle = tv.original_name || tv.name;
    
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
  }, [tv, isLoading]);

  if (isLoading) {
    return <UILoading tip="Loading TV series details..." />;
  }

  if (error || !tv) {
    return (
      <div className="ui-error-container">
        <UIEmpty description="TV series not found" />
      </div>
    );
  }

  // Extract data
  const title = tv.name || "Unknown";
  const overview = tv.overview || "";
  const firstAirDate = tv.first_air_date || "";
  const lastAirDate = tv.last_air_date || "";
  const year = firstAirDate ? new Date(firstAirDate).getFullYear() : null;
  const endYear = lastAirDate ? new Date(lastAirDate).getFullYear() : null;
  const runtime = tv.episode_run_time?.[0] || tv.runtime || 0;
  const rating = tv.vote_average ? (tv.vote_average / 10) * 5 : 0;
  const ratingValue = tv.vote_average?.toFixed(1) || "N/A";
  const genres = tv.genres || [];
  const tagline = tv.tagline || "";
  const numberOfSeasons = tv.number_of_seasons || 0;
  const numberOfEpisodes = tv.number_of_episodes || 0;
  const status = tv.status || "";
  const type = tv.type || "";

  // Images
  const backdropPath = tv.backdrop_path
    ? getTmdbImageUrl(tv.backdrop_path, "original")
    : null;
  const posterPath = tv.poster_path
    ? getTmdbImageUrl(tv.poster_path, "w500")
    : null;

  // Credits (from append_to_response or separate call)
  const credits = tv.credits || {};
  const cast = credits.cast || [];
  const crew = credits.crew || [];

  // Get creator, writer, and producers
  const creators = tv.created_by || [];
  const writer = crew.find((person) => person.job === "Writer" || person.job === "Screenplay");
  const producers = crew.filter((person) => person.job === "Producer").slice(0, 3);
  const topCast = cast.slice(0, 6); // Top 6 cast members for main display

  // Videos (from append_to_response)
  const videos = tv.videos?.results || [];
  const trailer = videos.find(
    (video) => video.type === "Trailer" && video.site === "YouTube"
  );
  const teaser = videos.find(
    (video) => video.type === "Teaser" && video.site === "YouTube"
  );
  const mainVideo = trailer || teaser || videos[0];

  // Gallery images
  const galleryImages = tvImages?.backdrops?.slice(0, 4) || [];

  // Similar TV shows
  const similarTVList = similarTV?.results?.slice(0, 5) || [];

  // Networks and production companies
  const networks = tv.networks || [];
  const productionCompanies = tv.production_companies?.slice(0, 3) || [];

  return (
    <div className="tv-detail-page">
      {/* Hero Section with Backdrop and Play Button */}
      <div className="tv-detail-hero">
        {backdropPath && (
          <>
            <img
              src={backdropPath}
              alt={title}
              className="tv-detail-backdrop-image"
            />
            <div className="tv-detail-backdrop-overlay" />
          </>
        )}
        
        {/* Play Button Overlay */}
        <div className="tv-detail-play-overlay">
          <button 
            className="tv-detail-play-button"
            onClick={() => setShowTrailer(!showTrailer)}
            aria-label="Play Trailer"
          >
            <PlayCircleOutlined />
          </button>
        </div>

        {/* Hero Bottom Bar */}
        <div className="tv-detail-hero-bottom">
          <div className="tv-detail-hero-title">
            <h1>{title} {year && `(${year}${endYear && endYear !== year ? ` - ${endYear}` : ""})`}</h1>
          </div>
          <div className="tv-detail-hero-actions">
            <Button className="tv-detail-hero-btn" icon={<StarOutlined />}>
              IMDB ID
            </Button>
            <Button className="tv-detail-hero-btn" icon={<PlayCircleOutlined />}>
              Watch Trailer
            </Button>
            <Button className="tv-detail-hero-btn" icon={<HeartOutlined />}>
              Sub/Favorites
            </Button>
          </div>
        </div>
      </div>

      {/* Trailer Modal */}
      {showTrailer && mainVideo && (
        <div className="tv-detail-trailer-modal" onClick={() => setShowTrailer(false)}>
          <div className="tv-detail-trailer-content" onClick={(e) => e.stopPropagation()}>
            <YouTubePlayer videoId={mainVideo.key} />
            <button className="tv-detail-close-btn" onClick={() => setShowTrailer(false)}>
              ×
            </button>
          </div>
        </div>
      )}

      {/* Main Content Section */}
      <div className="tv-detail-content">
        <div className="tv-detail-container">
          {/* Left Sidebar */}
          <div className="tv-detail-sidebar">
            {/* Poster */}
            <div className="tv-detail-poster-wrapper">
              {posterPath ? (
                <img src={posterPath} alt={title} className="tv-detail-poster" />
              ) : (
                <div className="tv-detail-poster-placeholder">
                  <Text>No Poster</Text>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="tv-detail-sidebar-actions">
              <Button 
                type="primary" 
                block 
                size="large" 
                icon={<PlayCircleOutlined />}
                onClick={() => setShowTrailer(true)}
                className="tv-detail-action-btn"
              >
                Watch Trailer
              </Button>
              <Button 
                block 
                size="large" 
                icon={<PlusOutlined />}
                className="tv-detail-action-btn"
              >
                Add To rent
              </Button>
              <Button 
                block 
                size="large" 
                icon={<SoundOutlined />}
                className="tv-detail-action-btn"
              >
                Soundtrack
              </Button>
            </div>
          </div>

          {/* Right Content Area */}
          <div className="tv-detail-main">
            {/* Title and Badge */}
            <div className="tv-detail-header">
              <div className="tv-detail-title-row">
                <h2 className="tv-detail-main-title">{title}</h2>
                <Tag className="tv-detail-badge">TV SERIES</Tag>
              </div>
              {tagline && <p className="tv-detail-subtitle">{tagline}</p>}
            </div>

            {/* Rating and Info */}
            <div className="tv-detail-rating-section">
              <div className="tv-detail-rating">
                <StarOutlined className="tv-detail-star-icon" />
                <span className="tv-detail-rating-value">{ratingValue}</span>
                <span className="tv-detail-rating-max">/10</span>
                <Rate disabled allowHalf value={rating} className="tv-detail-stars" />
                <span className="tv-detail-imdb-badge">IMDB</span>
              </div>
              <div className="tv-detail-meta-info">
                {runtime > 0 && <span>{runtime} min/ep</span>}
                {numberOfSeasons > 0 && <span>{numberOfSeasons} {numberOfSeasons === 1 ? "Season" : "Seasons"}</span>}
                {genres.slice(0, 3).map((genre, idx) => (
                  <span key={genre.id}>
                    {idx > 0 && " · "}
                    {genre.name}
                  </span>
                ))}
                <Tag className="tv-detail-od-caps">OD-CAPS</Tag>
              </div>
            </div>

            {/* Details Section */}
            <div className="tv-detail-details">
              <Title level={4}>Details</Title>
              <div className="tv-detail-details-grid">
                {creators.length > 0 && (
                  <div className="tv-detail-detail-item">
                    <Text strong>Creator:</Text>
                    <Text>{creators.map(c => c.name).join(", ")}</Text>
                  </div>
                )}
                {writer && (
                  <div className="tv-detail-detail-item">
                    <Text strong>Writer:</Text>
                    <Text>{writer.name}</Text>
                  </div>
                )}
                {productionCompanies.length > 0 && (
                  <div className="tv-detail-detail-item">
                    <Text strong>Companies:</Text>
                    <Text>{productionCompanies.map(c => c.name).join(", ")}</Text>
                  </div>
                )}
                {firstAirDate && (
                  <div className="tv-detail-detail-item">
                    <Text strong>First Air Date:</Text>
                    <Text>{new Date(firstAirDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</Text>
                  </div>
                )}
                {status && (
                  <div className="tv-detail-detail-item">
                    <Text strong>Status:</Text>
                    <Text>{status}</Text>
                  </div>
                )}
                {tv.original_language && (
                  <div className="tv-detail-detail-item">
                    <Text strong>Language:</Text>
                    <Text>{tv.original_language.toUpperCase()}</Text>
                  </div>
                )}
              </div>
            </div>

            {/* Cast Section */}
            {topCast.length > 0 && (
              <div className="tv-detail-cast-section">
                <Title level={4}>Cast</Title>
                <div className="tv-detail-cast-grid">
                  {topCast.map((actor) => {
                    const profilePath = actor.profile_path
                      ? getTmdbImageUrl(actor.profile_path, "w185")
                      : null;
                    return (
                      <div key={actor.id} className="tv-detail-cast-item">
                        <Avatar
                          size={64}
                          src={profilePath}
                          icon={!profilePath && <UserOutlined />}
                          className="tv-detail-cast-avatar"
                        />
                        <div className="tv-detail-cast-text">
                          <Text strong className="tv-detail-cast-name">{actor.name}</Text>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Gallery Section */}
            {galleryImages.length > 0 && (
              <div className="tv-detail-gallery-section">
                <Title level={4}>Gallery</Title>
                <div className="tv-detail-gallery-grid">
                  {galleryImages.map((image, idx) => (
                    <div key={idx} className="tv-detail-gallery-item">
                      <img
                        src={getTmdbImageUrl(image.file_path, "w300")}
                        alt={`${title} screenshot ${idx + 1}`}
                        className="tv-detail-gallery-image"
                      />
                    </div>
                  ))}
                  <div className="tv-detail-gallery-more">
                    <PlusOutlined />
                  </div>
                </div>
              </div>
            )}

            {/* Soundtrack Button */}
            <Button 
              icon={<SoundOutlined />}
              className="tv-detail-soundtrack-btn"
            >
              Soundtrack
            </Button>

            {/* Storyline Section */}
            {overview && (
              <div className="tv-detail-storyline">
                <Title level={4}>Storyline</Title>
                <Paragraph className="tv-detail-storyline-text">
                  {overview}
                </Paragraph>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Similar TV Shows Section */}
      {similarTVList.length > 0 && (
        <div className="tv-detail-similar-section">
          <div className="tv-detail-similar-header">
            <Title level={3} className="tv-detail-similar-title">
              <PlayCircleOutlined /> Similar TV Shows
            </Title>
            <Link to="/tv/popular" className="tv-detail-similar-link">
              Item for Species <RightOutlined />
            </Link>
          </div>
          <div className="tv-detail-similar-grid">
            {similarTVList.map((similarShow) => {
              const similarPoster = similarShow.poster_path
                ? getTmdbImageUrl(similarShow.poster_path, "w300")
                : null;
              const similarYear = similarShow.first_air_date
                ? new Date(similarShow.first_air_date).getFullYear()
                : null;
              const similarRating = similarShow.vote_average?.toFixed(1) || "N/A";

              return (
                <Link
                  key={similarShow.id}
                  to={`/tv/${similarShow.id}`}
                  className="tv-detail-similar-card"
                >
                  {similarPoster ? (
                    <img
                      src={similarPoster}
                      alt={similarShow.name}
                      className="tv-detail-similar-poster"
                    />
                  ) : (
                    <div className="tv-detail-similar-poster-placeholder">
                      No Image
                    </div>
                  )}
                  <div className="tv-detail-similar-info">
                    <h4 className="tv-detail-similar-show-title">
                      {similarShow.name}
                    </h4>
                    <div className="tv-detail-similar-meta">
                      <span className="tv-detail-similar-year">
                        {similarYear || "N/A"}
                      </span>
                      <div className="tv-detail-similar-rating">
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
        <div className="tv-detail-player-section">
          <div className="tv-detail-container">
            <div className="tv-detail-iframe-wrapper">
              <iframe
                src={getIframeUrl(kinopoiskId)}
                allowFullScreen
                className="tv-detail-iframe"
                title={`${title} - Player`}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

