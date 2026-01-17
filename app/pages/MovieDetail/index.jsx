import { useParams } from "react-router";
import { useEffect, useRef, useState } from "react";
import { Row, Col, Typography, Rate, Tag, Space, Divider } from "antd";
import { CalendarOutlined, ClockCircleOutlined, StarOutlined, DollarOutlined, TeamOutlined, GlobalOutlined, CheckCircleOutlined, UserOutlined } from "@ant-design/icons";
import { useGetMovieDetailsQuery } from "../../store/api/tmdbApi";
import { getTmdbImageUrl } from "../../services/api/tmdbClient";
import { getIframeUrl } from "../../services/api/iframeConfig";
import { UILoading, UIEmpty, UIPageHeader, UIAvatar } from "../../components/UIKit";
import { designTokens } from "../../theme";
import { YouTubePlayer } from "../../components/YouTubePlayer";
import "./movieDetail.css";

const { Title, Text, Paragraph } = Typography;

export default function MovieDetail() {
  const { id } = useParams();
  const movieId = parseInt(id, 10);
  const hasScrapedRef = useRef(false);
  const [kinopoiskId, setKinopoiskId] = useState(null);

  const { data: movie, isLoading, error } = useGetMovieDetailsQuery(movieId, {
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

  // Get director and producers
  const director = crew.find((person) => person.job === "Director");
  const producers = crew.filter((person) => person.job === "Producer").slice(0, 5);
  const topCast = cast.slice(0, 12); // Top 12 cast members

  // Videos (from append_to_response)
  const videos = movie.videos?.results || [];
  const trailer = videos.find(
    (video) => video.type === "Trailer" && video.site === "YouTube"
  );
  const teaser = videos.find(
    (video) => video.type === "Teaser" && video.site === "YouTube"
  );
  const mainVideo = trailer || teaser || videos[0];

  return (
    <div className="movie-detail-page">
      {/* Hero Section with Backdrop */}
      <div className={`movie-detail-hero ${backdropPath ? "movie-detail-hero-with-backdrop" : "movie-detail-hero-no-backdrop"}`}>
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
        <div className="movie-detail-hero-content">
          <div className="ui-container-lg">
            <Row gutter={[designTokens.spacingXl, designTokens.spacingXl]}>
              {/* Poster */}
              <Col xs={24} sm={8} md={6}>
                {posterPath ? (
                  <img
                    src={posterPath}
                    alt={title}
                    className="movie-detail-poster ui-fade-in"
                  />
                ) : (
                  <div className="movie-detail-poster movie-detail-poster-placeholder ui-fade-in">
                    <Text type="secondary">No Poster</Text>
                  </div>
                )}
              </Col>

              {/* Movie Info */}
              <Col xs={24} sm={16} md={18}>
                <div className="movie-detail-info ui-fade-in ui-fade-in-delay">
                  {tagline && (
                    <Text className="movie-detail-tagline">{tagline}</Text>
                  )}
                  <Title level={1} className="movie-detail-title">
                    {title}
                  </Title>

                  {/* Meta Info */}
                  <Space wrap size="middle" className="movie-detail-meta">
                    {year && (
                      <div className="movie-detail-meta-item">
                        <CalendarOutlined />
                        <Text>{year}</Text>
                      </div>
                    )}
                    {runtime > 0 && (
                      <div className="movie-detail-meta-item">
                        <ClockCircleOutlined />
                        <Text>{runtime} min</Text>
                      </div>
                    )}
                    <div className="movie-detail-meta-item">
                      <StarOutlined />
                      <Text strong>{ratingValue}</Text>
                      <Text type="secondary"> / 10</Text>
                    </div>
                    {rating > 0 && (
                      <div className="movie-detail-meta-item">
                        <Rate disabled allowHalf value={rating} count={5} />
                      </div>
                    )}
                  </Space>

                  {/* Genres */}
                  {genres.length > 0 && (
                    <div className="movie-detail-genres">
                      <Space wrap size="small">
                        {genres.map((genre) => (
                          <Tag key={genre.id} className="movie-detail-genre-tag">
                            {genre.name}
                          </Tag>
                        ))}
                      </Space>
                    </div>
                  )}

                  {/* Overview */}
                  {overview && (
                    <div className="movie-detail-overview">
                      <Title level={4}>Overview</Title>
                      <Paragraph>{overview}</Paragraph>
                    </div>
                  )}
                </div>
              </Col>
            </Row>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="movie-detail-content">
        <div className="ui-container-lg">
          {/* Iframe Section */}
          {kinopoiskId && (
            <div className="movie-detail-section ui-fade-in ui-fade-in-delay-2">
              <div className="movie-detail-iframe-wrapper">
                <iframe
                  src={getIframeUrl(kinopoiskId)}
                  allowFullScreen
                  className="movie-detail-iframe"
                  title={`${title} - Player`}
                />
              </div>
            </div>
          )}

          {/* Trailer Section */}
          {mainVideo && (
            <div className="movie-detail-section ui-fade-in ui-fade-in-delay-2">
              <Title level={2} className="movie-detail-section-title">
                Trailer
              </Title>
              <div className="movie-detail-trailer-wrapper">
                <YouTubePlayer videoId={mainVideo.key} />
              </div>
            </div>
          )}

          {/* Cast Section */}
          {topCast.length > 0 && (
            <div className="movie-detail-section ui-fade-in ui-fade-in-delay-3">
              <Title level={2} className="movie-detail-section-title">
                Cast
              </Title>
              <Row gutter={[designTokens.spacingMd, designTokens.spacingMd]} className="ui-stagger">
                {topCast.map((actor) => {
                  const profilePath = actor.profile_path
                    ? getTmdbImageUrl(actor.profile_path, "w185")
                    : null;
                  return (
                    <Col key={actor.id} xs={12} sm={8} md={6} lg={4} xl={3}>
                      <div className="movie-detail-cast-card">
                        {profilePath ? (
                          <img
                            src={profilePath}
                            alt={actor.name}
                            className="movie-detail-cast-image"
                          />
                        ) : (
                          <div className="movie-detail-cast-image movie-detail-cast-placeholder">
                            <TeamOutlined />
                          </div>
                        )}
                        <div className="movie-detail-cast-info">
                          <Text strong className="movie-detail-cast-name">
                            {actor.name}
                          </Text>
                          <Text type="secondary" className="movie-detail-cast-character">
                            {actor.character}
                          </Text>
                        </div>
                      </div>
                    </Col>
                  );
                })}
              </Row>
            </div>
          )}

          {/* Crew Section */}
          <Row gutter={[designTokens.spacingXl, designTokens.spacingXl]} className="ui-stagger">
            {/* Director */}
            {director && (
              <Col xs={24} md={12}>
                <div className="movie-detail-section ui-fade-in ui-fade-in-delay-4">
                  <Title level={3} className="movie-detail-section-title">
                    Director
                  </Title>
                  <div className="movie-detail-crew-item">
                    {director.profile_path ? (
                      <img
                        src={getTmdbImageUrl(director.profile_path, "w185")}
                        alt={director.name}
                        className="movie-detail-crew-image"
                      />
                    ) : (
                      <div className="movie-detail-crew-image movie-detail-crew-placeholder">
                        <TeamOutlined />
                      </div>
                    )}
                    <div className="movie-detail-crew-info">
                      <Text strong className="movie-detail-crew-name">
                        {director.name}
                      </Text>
                      <Text type="secondary">{director.job}</Text>
                    </div>
                  </div>
                </div>
              </Col>
            )}

            {/* Producers */}
            {producers.length > 0 && (
              <Col xs={24} md={12}>
                <div className="movie-detail-section ui-fade-in ui-fade-in-delay-4">
                  <Title level={3} className="movie-detail-section-title">
                    Producers
                  </Title>
                  <Space direction="vertical" size="middle" className="movie-detail-crew-list ui-stagger">
                    {producers.map((producer) => (
                      <div key={producer.id} className="movie-detail-crew-item">
                        {producer.profile_path ? (
                          <img
                            src={getTmdbImageUrl(producer.profile_path, "w185")}
                            alt={producer.name}
                            className="movie-detail-crew-image"
                          />
                        ) : (
                          <div className="movie-detail-crew-image movie-detail-crew-placeholder">
                            <TeamOutlined />
                          </div>
                        )}
                        <div className="movie-detail-crew-info">
                          <Text strong className="movie-detail-crew-name">
                            {producer.name}
                          </Text>
                          <Text type="secondary">{producer.job}</Text>
                        </div>
                      </div>
                    ))}
                  </Space>
                </div>
              </Col>
            )}
          </Row>

          {/* Additional Info */}
          <div className="movie-detail-section ui-fade-in ui-fade-in-delay-5">
            <Title level={3} className="movie-detail-section-title">
              Additional Information
            </Title>
            <Row gutter={[designTokens.spacingXl, designTokens.spacingMd]} className="ui-stagger">
              {budget > 0 && (
                <Col xs={24} sm={12} md={6}>
                  <div className="movie-detail-info-item">
                    <DollarOutlined className="movie-detail-info-icon" />
                    <div>
                      <Text type="secondary" className="movie-detail-info-label">
                        Budget
                      </Text>
                      <div className="movie-detail-info-value">
                        ${budget.toLocaleString()}
                      </div>
                    </div>
                  </div>
                </Col>
              )}
              {revenue > 0 && (
                <Col xs={24} sm={12} md={6}>
                  <div className="movie-detail-info-item">
                    <DollarOutlined className="movie-detail-info-icon" />
                    <div>
                      <Text type="secondary" className="movie-detail-info-label">
                        Revenue
                      </Text>
                      <div className="movie-detail-info-value">
                        ${revenue.toLocaleString()}
                      </div>
                    </div>
                  </div>
                </Col>
              )}
              {movie.status && (
                <Col xs={24} sm={12} md={6}>
                  <div className="movie-detail-info-item">
                    <div>
                      <Text type="secondary" className="movie-detail-info-label">
                        Status
                      </Text>
                      <div className="movie-detail-info-value">{movie.status}</div>
                    </div>
                  </div>
                </Col>
              )}
              {movie.original_language && (
                <Col xs={24} sm={12} md={6}>
                  <div className="movie-detail-info-item">
                    <div>
                      <Text type="secondary" className="movie-detail-info-label">
                        Language
                      </Text>
                      <div className="movie-detail-info-value">
                        {movie.original_language.toUpperCase()}
                      </div>
                    </div>
                  </div>
                </Col>
              )}
            </Row>
          </div>
        </div>
      </div>
    </div>
  );
}

