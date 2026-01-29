import { useState } from "react";
import { Carousel, Segmented, Typography, Rate } from "antd";
import { CalendarOutlined, StarOutlined, PlayCircleOutlined } from "@ant-design/icons";
import { Link } from "react-router";
import { useGetTrendingAllQuery } from "../../store/api/tmdbApi";
import { getTmdbImageUrl } from "../../services/api/tmdbClient";
import { UILoading } from "../UIKit";
import { useTranslation, useLocalizedPath } from "../../i18n/hooks";
import "./trendingSlider.css";

const { Title, Text } = Typography;

/**
 * TrendingSlider - Slider displaying trending movies and TV series
 * Shows combined trending content with today/week switcher
 */
export function TrendingSlider() {
  const { t } = useTranslation();
  const { getLocalizedPath } = useLocalizedPath();
  const [timeWindow, setTimeWindow] = useState("day");
  // Note: Language change refetching is handled globally by LanguageChangeRefetcher
  const { data, isLoading, error } = useGetTrendingAllQuery(timeWindow);

  if (error) {
    return null;
  }

  const trendingItems = data?.results || [];

  const sliderItems = trendingItems
    .filter((item) => item.media_type === "movie" || item.media_type === "tv")
    .slice(0, 10);

  if (isLoading || sliderItems.length === 0) {
    return <UILoading tip={t("media.loadingDetails")} />;
  }

  return (
    <div className="trending-slider-wrapper">
      <div className="trending-slider-header">
        <Title level={3} className="trending-slider-title">
          {t("media.trendingNow")}
        </Title>
        <Segmented
          value={timeWindow}
          onChange={setTimeWindow}
          options={[
            { label: t("media.today"), value: "day" },
            { label: t("media.thisWeek"), value: "week" },
          ]}
          className="trending-slider-switcher"
        />
      </div>

      <Carousel
          swipeToSlide
          draggable
        autoplay
        autoplaySpeed={5000}
        dots
        infinite
        className="trending-slider-carousel"
      >
        {sliderItems.map((item) => {
          const isMovie = item.media_type === "movie";
          const detailRoute = getLocalizedPath(isMovie ? `/movie/${item.id}` : `/tv/${item.id}`);
          const title = item.title || item.name;
          const releaseDate = item.release_date || item.first_air_date || "";
          const year = releaseDate ? new Date(releaseDate).getFullYear() : null;
          const rating = item.vote_average ? (item.vote_average / 10) * 5 : 0;
          const ratingValue = item.vote_average?.toFixed(1) || "N/A";
          const backdropPath = item.backdrop_path
            ? getTmdbImageUrl(item.backdrop_path, "original")
            : null;

          return (
            <div key={item.id} className="trending-slider-slide">
              <div className="trending-slide-link">
                <div className="trending-slide-backdrop">
                  {backdropPath && (
                    <img
                      src={backdropPath}
                      alt={title}
                      className="trending-slide-backdrop-image"
                      loading="lazy"
                    />
                  )}
                  <div className="trending-slide-gradient-overlay" />
                  <div className="trending-slide-content">
                    <div className="trending-slide-info">
                      <div className="trending-slide-badge">
                        {isMovie ? t("media.movie").toUpperCase() : t("media.tvSeries").toUpperCase()}
                      </div>
                      <Title level={2} className="trending-slide-title">
                        {title}
                      </Title>
                      <div className="trending-slide-meta">
                        {year && (
                          <div className="trending-slide-meta-item">
                            <CalendarOutlined />
                            <Text>{year}</Text>
                          </div>
                        )}
                        <div className="trending-slide-meta-item">
                          <StarOutlined />
                          <Text strong>{ratingValue}</Text>
                        </div>
                        {rating > 0 && (
                          <div className="trending-slide-meta-item">
                            <Rate disabled allowHalf value={rating} count={5} />
                          </div>
                        )}
                      </div>
                      {item.overview && (
                        <Text className="trending-slide-overview" ellipsis={{ rows: 3 }}>
                          {item.overview}
                        </Text>
                      )}
                      <Link to={detailRoute} className="trending-slide-action">
                        <PlayCircleOutlined />
                        <Text>{t("common.viewDetails")}</Text>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </Carousel>
    </div>
  );
}
