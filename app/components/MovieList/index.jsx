import { useState, useRef, useEffect } from "react";
import { Row, Col, Pagination, Typography } from "antd";
import { MovieCard } from "../MovieCard";
import { UIPageHeader, UILoading, UIEmpty } from "../UIKit";
import { designTokens } from "../../theme";
import { useTranslation } from "../../i18n/hooks";

const { Title, Text } = Typography;

/**
 * MovieList - Reusable component for displaying paginated lists of movies/TV shows
 * 
 * @param {string} title - Page title
 * @param {string} subtitle - Page subtitle
 * @param {Function} useQueryHook - RTK Query hook function (e.g., useGetPopularMoviesQuery)
 * @param {string} type - "movies" or "tv"
 */
export function MovieList({ title, subtitle, useQueryHook, type = "movies" }) {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState(1);
  const [shouldScroll, setShouldScroll] = useState(false);
  // The serializeQueryArgs in tmdbApi includes language in cache key,
  // so different languages will get different cache entries and auto-refetch
  const { data, isLoading, error, isFetching } = useQueryHook(currentPage);
  const listContainerRef = useRef(null);
  
  // Note: Language change refetching is handled globally by LanguageChangeRefetcher
  // No need to manually refetch here

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setShouldScroll(true); // Trigger scroll after data loads
  };

  // Scroll to movie list when page changes and data is loaded
  useEffect(() => {
    if (shouldScroll && !isLoading && !isFetching && data && listContainerRef.current) {
      // Small delay to ensure DOM is updated after data loads
      setTimeout(() => {
        if (listContainerRef.current) {
          const headerOffset = 72; // Account for sticky header height (64px) + padding
          const element = listContainerRef.current;
          const elementTop = element.offsetTop;
          const offsetPosition = elementTop - headerOffset;
          
          window.scrollTo({
            top: Math.max(0, offsetPosition), // Ensure we don't scroll to negative position
            behavior: "smooth"
          });
        }
      }, 100);
      
      setShouldScroll(false); // Reset scroll trigger
    }
  }, [shouldScroll, isLoading, isFetching, data]);

  if (error) {
    return (
      <div className="ui-error-container">
        <Title level={4} type="danger">
          {t("common.error")} {t("media.loadingDetails").toLowerCase()}
        </Title>
        <Text type="secondary">
          {error?.data?.message || t("common.somethingWentWrong")}
        </Text>
      </div>
    );
  }

  const items = data?.results || [];
  const totalPages = data?.total_pages || 0;
  const totalResults = data?.total_results || 0;

  // Get translated subtitle
  const translatedSubtitle = subtitle || 
    `${totalResults.toLocaleString()} ${type === "movies" ? t("media.moviesAvailable") : t("media.tvSeriesAvailable")}`;

  return (
    <div className="ui-page-width" ref={listContainerRef}>
      <UIPageHeader
        title={title}
        subtitle={translatedSubtitle}
        gradient
        className="ui-fade-in"
      />

      {isLoading || isFetching ? (
        <UILoading tip={type === "movies" ? t("media.loadingMovies") : t("media.loadingTV")} />
      ) : items.length === 0 ? (
        <UIEmpty description={type === "movies" ? t("media.noMoviesFound") : t("media.noTVFound")} />
      ) : (
        <>
          <Row gutter={[designTokens.spacingMd, designTokens.spacingMd]} className="ui-stagger">
            {items.map((item) => (
              <Col key={item.id} xs={12} sm={8} md={6} lg={4} xl={4}>
                <MovieCard movie={item} type={type} />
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
                  `${range[0]}-${range[1]} ${t("common.of")} ${total} ${type === "movies" ? t("media.movies") : t("media.tvSeries")}`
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

