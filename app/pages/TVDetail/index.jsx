import { useParams } from "react-router";
import { useEffect, useRef, useState } from "react";
import { Row, Col, Typography, Rate, Tag, Space, Divider } from "antd";
import { CalendarOutlined, ClockCircleOutlined, StarOutlined, TeamOutlined, GlobalOutlined, CheckCircleOutlined, UserOutlined, PlaySquareOutlined, AppstoreOutlined, PlayCircleOutlined } from "@ant-design/icons";
import { useGetTvDetailsQuery } from "../../store/api/tmdbApi";
import { getTmdbImageUrl } from "../../services/api/tmdbClient";
import { getIframeUrl } from "../../services/api/iframeConfig";
import { UILoading, UIEmpty, UIPageHeader, UIAvatar } from "../../components/UIKit";
import { designTokens } from "../../theme";
import { YouTubePlayer } from "../../components/YouTubePlayer";
import "./tvDetail.css";

const { Title, Text, Paragraph } = Typography;

export default function TVDetail() {
  const { id } = useParams();
  const tvId = parseInt(id, 10);
  const hasScrapedRef = useRef(false);
  const [kinopoiskId, setKinopoiskId] = useState(null);

  const { data: tv, isLoading, error } = useGetTvDetailsQuery(tvId, {
    skip: !tvId || isNaN(tvId) || !id,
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

  // Get creator and producers
  const creators = tv.created_by || [];
  const producers = crew.filter((person) => person.job === "Producer").slice(0, 5);
  const topCast = cast.slice(0, 12); // Top 12 cast members

  // Videos (from append_to_response)
  const videos = tv.videos?.results || [];
  const trailer = videos.find(
    (video) => video.type === "Trailer" && video.site === "YouTube"
  );
  const teaser = videos.find(
    (video) => video.type === "Teaser" && video.site === "YouTube"
  );
  const mainVideo = trailer || teaser || videos[0];

  // Networks and production companies
  const networks = tv.networks || [];
  const productionCompanies = tv.production_companies || [];

  return (
    <div className="tv-detail-page">
      {/* Hero Section with Backdrop */}
      <div className={`tv-detail-hero ${backdropPath ? "tv-detail-hero-with-backdrop" : "tv-detail-hero-no-backdrop"}`}>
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
        <div className="tv-detail-hero-content">
          <div className="ui-container-lg">
            <Row gutter={[designTokens.spacingXl, designTokens.spacingXl]}>
              {/* Poster */}
              <Col xs={24} sm={8} md={6}>
                {posterPath ? (
                  <img
                    src={posterPath}
                    alt={title}
                    className="tv-detail-poster ui-fade-in"
                  />
                ) : (
                  <div className="tv-detail-poster tv-detail-poster-placeholder ui-fade-in">
                    <Text type="secondary">No Poster</Text>
                  </div>
                )}
              </Col>

              {/* TV Info */}
              <Col xs={24} sm={16} md={18}>
                <div className="tv-detail-info ui-fade-in ui-fade-in-delay">
                  {tagline && (
                    <Text className="tv-detail-tagline">{tagline}</Text>
                  )}
                  <Title level={1} className="tv-detail-title">
                    {title}
                  </Title>

                  {/* Meta Info */}
                  <Space wrap size="middle" className="tv-detail-meta">
                    {year && (
                      <div className="tv-detail-meta-item">
                        <CalendarOutlined />
                        <Text>{year}{endYear && endYear !== year ? ` - ${endYear}` : ""}</Text>
                      </div>
                    )}
                    {runtime > 0 && (
                      <div className="tv-detail-meta-item">
                        <ClockCircleOutlined />
                        <Text>{runtime} min/episode</Text>
                      </div>
                    )}
                    <div className="tv-detail-meta-item">
                      <StarOutlined />
                      <Text strong>{ratingValue}</Text>
                      <Text type="secondary"> / 10</Text>
                    </div>
                    {rating > 0 && (
                      <div className="tv-detail-meta-item">
                        <Rate disabled allowHalf value={rating} count={5} />
                      </div>
                    )}
                    {numberOfSeasons > 0 && (
                      <div className="tv-detail-meta-item">
                        <PlayCircleOutlined />
                        <Text>{numberOfSeasons} {numberOfSeasons === 1 ? "Season" : "Seasons"}</Text>
                      </div>
                    )}
                    {numberOfEpisodes > 0 && (
                      <div className="tv-detail-meta-item">
                        <Text>{numberOfEpisodes} {numberOfEpisodes === 1 ? "Episode" : "Episodes"}</Text>
                      </div>
                    )}
                  </Space>

                  {/* Genres */}
                  {genres.length > 0 && (
                    <div className="tv-detail-genres">
                      <Space wrap size="small">
                        {genres.map((genre) => (
                          <Tag key={genre.id} className="tv-detail-genre-tag">
                            {genre.name}
                          </Tag>
                        ))}
                      </Space>
                    </div>
                  )}

                  {/* Overview */}
                  {overview && (
                    <div className="tv-detail-overview ui-fade-in-delay">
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
      <div className="tv-detail-content">
        <div className="ui-container-lg">
          {/* Iframe Section */}
          {kinopoiskId && (
            <div className="tv-detail-section ui-fade-in ui-fade-in-delay-2">
              <div className="tv-detail-iframe-wrapper">
                <iframe
                  src={getIframeUrl(kinopoiskId)}
                  allowFullScreen
                  className="tv-detail-iframe"
                  title={`${title} - Player`}
                />
              </div>
            </div>
          )}

          {/* Trailer Section */}
          {mainVideo && (
            <div className="tv-detail-section ui-fade-in ui-fade-in-delay-2">
              <Title level={2} className="tv-detail-section-title">
                Trailer
              </Title>
              <div className="tv-detail-trailer-wrapper">
                <YouTubePlayer videoId={mainVideo.key} />
              </div>
            </div>
          )}

          {/* Cast Section */}
          {topCast.length > 0 && (
            <div className="tv-detail-section ui-fade-in ui-fade-in-delay-3">
              <Title level={2} className="tv-detail-section-title">
                Cast
              </Title>
              <Row gutter={[designTokens.spacingMd, designTokens.spacingMd]} className="ui-stagger">
                {topCast.map((actor) => {
                  const profilePath = actor.profile_path
                    ? getTmdbImageUrl(actor.profile_path, "w185")
                    : null;
                  return (
                    <Col key={actor.id} xs={12} sm={8} md={6} lg={4} xl={3}>
                      <div className="tv-detail-cast-card">
                        {profilePath ? (
                          <img
                            src={profilePath}
                            alt={actor.name}
                            className="tv-detail-cast-image"
                          />
                        ) : (
                          <div className="tv-detail-cast-image tv-detail-cast-placeholder">
                            <TeamOutlined />
                          </div>
                        )}
                        <div className="tv-detail-cast-info">
                          <Text strong className="tv-detail-cast-name">
                            {actor.name}
                          </Text>
                          <Text type="secondary" className="tv-detail-cast-character">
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

          {/* Creators and Crew Section */}
          <Row gutter={[designTokens.spacingXl, designTokens.spacingXl]} className="ui-stagger">
            {/* Creators */}
            {creators.length > 0 && (
              <Col xs={24} md={12}>
                <div className="tv-detail-section ui-fade-in ui-fade-in-delay-4">
                  <Title level={3} className="tv-detail-section-title">
                    Creators
                  </Title>
                  <Space direction="vertical" size="middle" className="tv-detail-crew-list ui-stagger">
                    {creators.map((creator) => (
                      <div key={creator.id} className="tv-detail-crew-item">
                        {creator.profile_path ? (
                          <img
                            src={getTmdbImageUrl(creator.profile_path, "w185")}
                            alt={creator.name}
                            className="tv-detail-crew-image"
                          />
                        ) : (
                          <div className="tv-detail-crew-image tv-detail-crew-placeholder">
                            <TeamOutlined />
                          </div>
                        )}
                        <div className="tv-detail-crew-info">
                          <Text strong className="tv-detail-crew-name">
                            {creator.name}
                          </Text>
                          <Text type="secondary">Creator</Text>
                        </div>
                      </div>
                    ))}
                  </Space>
                </div>
              </Col>
            )}

            {/* Producers */}
            {producers.length > 0 && (
              <Col xs={24} md={12}>
                <div className="tv-detail-section ui-fade-in ui-fade-in-delay-4">
                  <Title level={3} className="tv-detail-section-title">
                    Producers
                  </Title>
                  <Space direction="vertical" size="middle" className="tv-detail-crew-list ui-stagger">
                    {producers.map((producer) => (
                      <div key={producer.id} className="tv-detail-crew-item">
                        {producer.profile_path ? (
                          <img
                            src={getTmdbImageUrl(producer.profile_path, "w185")}
                            alt={producer.name}
                            className="tv-detail-crew-image"
                          />
                        ) : (
                          <div className="tv-detail-crew-image tv-detail-crew-placeholder">
                            <TeamOutlined />
                          </div>
                        )}
                        <div className="tv-detail-crew-info">
                          <Text strong className="tv-detail-crew-name">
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
          <div className="tv-detail-section ui-fade-in ui-fade-in-delay-5">
            <Title level={3} className="tv-detail-section-title">
              Additional Information
            </Title>
            <Row gutter={[designTokens.spacingXl, designTokens.spacingMd]} className="ui-stagger">
              {status && (
                <Col xs={24} sm={12} md={6}>
                  <div className="tv-detail-info-item">
                    <div>
                      <Text type="secondary" className="tv-detail-info-label">
                        Status
                      </Text>
                      <div className="tv-detail-info-value">{status}</div>
                    </div>
                  </div>
                </Col>
              )}
              {type && (
                <Col xs={24} sm={12} md={6}>
                  <div className="tv-detail-info-item">
                    <div>
                      <Text type="secondary" className="tv-detail-info-label">
                        Type
                      </Text>
                      <div className="tv-detail-info-value">{type}</div>
                    </div>
                  </div>
                </Col>
              )}
              {tv.original_language && (
                <Col xs={24} sm={12} md={6}>
                  <div className="tv-detail-info-item">
                    <div>
                      <Text type="secondary" className="tv-detail-info-label">
                        Language
                      </Text>
                      <div className="tv-detail-info-value">
                        {tv.original_language.toUpperCase()}
                      </div>
                    </div>
                  </div>
                </Col>
              )}
              {firstAirDate && (
                <Col xs={24} sm={12} md={6}>
                  <div className="tv-detail-info-item">
                    <CalendarOutlined className="tv-detail-info-icon" />
                    <div>
                      <Text type="secondary" className="tv-detail-info-label">
                        First Air Date
                      </Text>
                      <div className="tv-detail-info-value">
                        {new Date(firstAirDate).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </div>
                    </div>
                  </div>
                </Col>
              )}
            </Row>

            {/* Networks */}
            {networks.length > 0 && (
              <div className="tv-detail-section ui-fade-in ui-fade-in-delay-6">
                <Title level={4} className="tv-detail-section-title">
                  Networks
                </Title>
                <Space wrap size="middle" className="ui-stagger">
                  {networks.map((network) => (
                    <div key={network.id} className="tv-detail-network-item">
                      {network.logo_path ? (
                        <img
                          src={getTmdbImageUrl(network.logo_path, "w154")}
                          alt={network.name}
                          className="tv-detail-network-logo"
                        />
                      ) : (
                        <Text>{network.name}</Text>
                      )}
                    </div>
                  ))}
                </Space>
              </div>
            )}

            {/* Production Companies */}
            {productionCompanies.length > 0 && (
              <div className="tv-detail-section ui-fade-in ui-fade-in-delay-6">
                <Title level={4} className="tv-detail-section-title">
                  Production Companies
                </Title>
                <Space wrap size="middle" className="ui-stagger">
                  {productionCompanies.map((company) => (
                    <div key={company.id} className="tv-detail-network-item">
                      {company.logo_path ? (
                        <img
                          src={getTmdbImageUrl(company.logo_path, "w154")}
                          alt={company.name}
                          className="tv-detail-network-logo"
                        />
                      ) : (
                        <Text>{company.name}</Text>
                      )}
                    </div>
                  ))}
                </Space>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

