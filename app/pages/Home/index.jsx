import { useState, useEffect } from "react";
import { Row, Col, Pagination, Typography } from "antd";
import { useMovieContext } from "../../contexts/MovieContext";
import {
  useGetPopularMoviesQuery,
  useGetNowPlayingMoviesQuery,
  useGetUpcomingMoviesQuery,
  useGetTopRatedMoviesQuery,
  useGetPopularTVQuery,
  useGetAiringTodayTVQuery,
  useGetOnTheAirTVQuery,
  useGetTopRatedTVQuery,
} from "../../store/api/tmdbApi";
import { MovieCard } from "../../components/MovieCard";
import { UIPageHeader, SkeletonMovieGrid, UIEmpty } from "../../components/UIKit";
import { designTokens } from "../../theme";
import { useTranslation } from "../../i18n/hooks";

const { Title } = Typography;

// Map category to query hook and category label
const getCategoryConfig = (type, category, t) => {
  if (type === "movies") {
    switch (category) {
      case "popular":
        return {
          hook: useGetPopularMoviesQuery,
          label: t("media.popularMovies"),
        };
      case "now-playing":
        return {
          hook: useGetNowPlayingMoviesQuery,
          label: t("media.nowPlayingMovies"),
        };
      case "upcoming":
        return {
          hook: useGetUpcomingMoviesQuery,
          label: t("media.upcomingMovies"),
        };
      case "top-rated":
        return {
          hook: useGetTopRatedMoviesQuery,
          label: t("media.topRatedMovies"),
        };
      default:
        return {
          hook: useGetPopularMoviesQuery,
          label: t("media.popularMovies"),
        };
    }
  } else {
    // TV Series
    switch (category) {
      case "popular":
        return {
          hook: useGetPopularTVQuery,
          label: t("media.popularTV"),
        };
      case "airing-today":
        return {
          hook: useGetAiringTodayTVQuery,
          label: t("media.airingToday"),
        };
      case "on-the-air":
        return {
          hook: useGetOnTheAirTVQuery,
          label: t("media.onTheAir"),
        };
      case "top-rated":
        return {
          hook: useGetTopRatedTVQuery,
          label: t("media.topRatedTV"),
        };
      default:
        return {
          hook: useGetPopularTVQuery,
          label: t("media.popularTV"),
        };
    }
  }
};

export default function Home() {
  const { t } = useTranslation();
  const { type, category } = useMovieContext();
  const [currentPage, setCurrentPage] = useState(1);

  // Reset to page 1 when category or type changes
  useEffect(() => {
    setCurrentPage(1);
  }, [category, type]);

  const { hook: useCategoryQuery, label } = getCategoryConfig(type, category, t);
  const { data, isLoading, error, isFetching } = useCategoryQuery(currentPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (error) {
    return (
      <div className="ui-error-container">
        <Title level={4} type="danger">
          {t("media.errorLoading", { label: label.toLowerCase() })}
        </Title>
        <Typography.Text type="secondary">
          {error?.data?.message || t("common.somethingWentWrong")}
        </Typography.Text>
      </div>
    );
  }

  const movies = data?.results || [];
  const totalPages = data?.total_pages || 0;
  const totalResults = data?.total_results || 0;

  if (isLoading || isFetching) {
    return (
      <div className="ui-page-width">
        <SkeletonMovieGrid />
      </div>
    );
  }

  return (
    <div className="ui-page-width">
      <UIPageHeader
        title={label}
        subtitle={`${totalResults.toLocaleString()} ${type === "movies" ? t("media.moviesAvailable") : t("media.tvSeriesAvailable")}`}
        gradient
        className="ui-fade-in"
      />

      {movies.length === 0 ? (
        <UIEmpty description={type === "movies" ? t("media.noMoviesFound") : t("media.noTVFound")} />
      ) : (
        <>
          <Row gutter={[designTokens.spacingMd, designTokens.spacingMd]} className="ui-stagger">
            {movies.map((movie) => (
              <Col key={movie.id} xs={12} sm={8} md={6} lg={4} xl={4}>
                <MovieCard movie={movie} type={type} />
              </Col>
            ))}
          </Row>

          {totalPages > 1 && (
            <div className="ui-pagination-wrapper">
              <Pagination
                current={currentPage}
                total={totalResults}
                pageSize={20}
                showSizeChanger={false}
                onChange={handlePageChange}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}
