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
import { UIPageHeader, UILoading, UIEmpty } from "../../components/UIKit";
import { designTokens } from "../../theme";

const { Title } = Typography;

// Map category to query hook and category label
const getCategoryConfig = (type, category) => {
  if (type === "movies") {
    switch (category) {
      case "popular":
        return {
          hook: useGetPopularMoviesQuery,
          label: "Popular Movies",
        };
      case "now-playing":
        return {
          hook: useGetNowPlayingMoviesQuery,
          label: "Now Playing Movies",
        };
      case "upcoming":
        return {
          hook: useGetUpcomingMoviesQuery,
          label: "Upcoming Movies",
        };
      case "top-rated":
        return {
          hook: useGetTopRatedMoviesQuery,
          label: "Top Rated Movies",
        };
      default:
        return {
          hook: useGetPopularMoviesQuery,
          label: "Popular Movies",
        };
    }
  } else {
    // TV Series
    switch (category) {
      case "popular":
        return {
          hook: useGetPopularTVQuery,
          label: "Popular TV Series",
        };
      case "airing-today":
        return {
          hook: useGetAiringTodayTVQuery,
          label: "Airing Today",
        };
      case "on-the-air":
        return {
          hook: useGetOnTheAirTVQuery,
          label: "On The Air",
        };
      case "top-rated":
        return {
          hook: useGetTopRatedTVQuery,
          label: "Top Rated TV Series",
        };
      default:
        return {
          hook: useGetPopularTVQuery,
          label: "Popular TV Series",
        };
    }
  }
};

export default function Home() {
  const { type, category } = useMovieContext();
  const [currentPage, setCurrentPage] = useState(1);

  // Reset to page 1 when category or type changes
  useEffect(() => {
    setCurrentPage(1);
  }, [category, type]);

  const { hook: useCategoryQuery, label } = getCategoryConfig(type, category);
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
          Error loading {label.toLowerCase()}
        </Title>
        <Typography.Text type="secondary">
          {error?.data?.message || "Something went wrong. Please try again later."}
        </Typography.Text>
      </div>
    );
  }

  const movies = data?.results || [];
  const totalPages = data?.total_pages || 0;
  const totalResults = data?.total_results || 0;

  return (
    <div className="ui-page-width">
      <UIPageHeader
        title={label}
        subtitle={`${totalResults.toLocaleString()} ${type === "movies" ? "movies" : "TV series"} available`}
        gradient
        className="ui-fade-in"
      />

      {isLoading || isFetching ? (
        <UILoading tip="Loading movies..." />
      ) : movies.length === 0 ? (
        <UIEmpty description="No movies found" />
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
                showQuickJumper
                showTotal={(total, range) =>
                  `${range[0]}-${range[1]} of ${total} ${type === "movies" ? "movies" : "TV series"}`
                }
                onChange={handlePageChange}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}
