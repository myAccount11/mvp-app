import { useState, useEffect } from "react";
import { Row, Col, Drawer, Button, Space } from "antd";
import { FilterOutlined } from "@ant-design/icons";
import { MovieCard } from "../../components/MovieCard";
import { UIPageHeader, UILoading, UIEmpty } from "../../components/UIKit";
import { FilterSidebar } from "../../components/FilterSidebar";
import {
  useDiscoverMoviesQuery,
  useDiscoverTVQuery,
  useGetMovieGenresQuery,
  useGetTVGenresQuery,
  useGetWatchProviderRegionsQuery,
} from "../../store/api/tmdbApi";
import { useTranslation } from "../../i18n/hooks";
import { Pagination } from "antd";
import "./filterMovies.css";

export default function FilterMovies() {
  const { t } = useTranslation();
  const [mediaType, setMediaType] = useState("movies"); // "movies" or "tv"
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  
  // Filter states
  const [filters, setFilters] = useState({
    genres: [],
    dateFrom: null,
    dateTo: null,
    ratingFrom: 0,
    ratingTo: 10,
    country: null,
  });

  // Fetch genres and countries
  const { data: movieGenres } = useGetMovieGenresQuery();
  const { data: tvGenres } = useGetTVGenresQuery();
  const { data: regions } = useGetWatchProviderRegionsQuery();

  const genres = mediaType === "movies" ? movieGenres?.genres || [] : tvGenres?.genres || [];

  // Build query params for discover API
  const buildQueryParams = () => {
    const params = {
      page: currentPage,
    };

    if (filters.genres.length > 0) {
      params.with_genres = filters.genres;
    }

    if (filters.dateFrom || filters.dateTo) {
      if (mediaType === "movies") {
        if (filters.dateFrom) params.primary_release_date_gte = filters.dateFrom;
        if (filters.dateTo) params.primary_release_date_lte = filters.dateTo;
      } else {
        if (filters.dateFrom) params.first_air_date_gte = filters.dateFrom;
        if (filters.dateTo) params.first_air_date_lte = filters.dateTo;
      }
    }

    if (filters.ratingFrom > 0) {
      params["vote_average.gte"] = filters.ratingFrom;
    }
    if (filters.ratingTo < 10) {
      params["vote_average.lte"] = filters.ratingTo;
    }

    if (filters.country) {
      params.with_origin_country = filters.country;
    }

    return params;
  };

  const queryParams = buildQueryParams();
  
  // Fetch filtered movies or TV
  const { data: moviesData, isLoading: moviesLoading } = useDiscoverMoviesQuery(queryParams, {
    skip: mediaType !== "movies",
  });
  
  const { data: tvData, isLoading: tvLoading } = useDiscoverTVQuery(queryParams, {
    skip: mediaType !== "tv",
  });

  const data = mediaType === "movies" ? moviesData : tvData;
  const isLoading = mediaType === "movies" ? moviesLoading : tvLoading;
  const items = data?.results || [];
  const totalResults = data?.total_results || 0;
  const totalPages = data?.total_pages || 0;

  // Reset to page 1 when filters or media type changes
  useEffect(() => {
    setCurrentPage(1);
  }, [filters, mediaType]);

  const handleFilterChange = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleClearFilters = () => {
    setFilters({
      genres: [],
      dateFrom: null,
      dateTo: null,
      ratingFrom: 0,
      ratingTo: 10,
      country: null,
    });
  };

  const filterSidebar = (
    <FilterSidebar
      mediaType={mediaType}
      onMediaTypeChange={setMediaType}
      genres={genres}
      regions={regions?.results || []}
      filters={filters}
      onFilterChange={handleFilterChange}
      onClearFilters={handleClearFilters}
    />
  );

  return (
    <div className="filter-movies-page">
      <div className="ui-page-width">
        <div className="filter-movies-header">
          <UIPageHeader
            title={mediaType === "movies" ? t("filter.filterMovies") : t("filter.filterTV")}
            subtitle={`${totalResults.toLocaleString()} ${mediaType === "movies" ? t("media.movies") : t("media.tvSeries")} found`}
            gradient
            className="ui-fade-in"
          />
          
          {/* Mobile: Filter button */}
          <Button
            type="primary"
            icon={<FilterOutlined />}
            className="filter-mobile-button"
            onClick={() => setMobileDrawerOpen(true)}
          >
            {t("filter.filters")}
          </Button>
        </div>

        <Row gutter={[24, 24]} className="filter-movies-layout">
          {/* Desktop: Filter Sidebar */}
          <Col xs={0} lg={6} className="filter-sidebar-desktop">
            {filterSidebar}
          </Col>

          {/* Main Content */}
          <Col xs={24} lg={18}>
            {isLoading ? (
              <UILoading tip={mediaType === "movies" ? t("media.loadingMovies") : t("media.loadingTV")} />
            ) : items.length === 0 ? (
              <UIEmpty description={mediaType === "movies" ? t("media.noMoviesFound") : t("media.noTVFound")} />
            ) : (
              <>
                <Row gutter={[16, 16]} className="filter-movies-grid">
                  {items.map((item) => (
                    <Col key={item.id} xs={12} sm={8} md={6} lg={6} xl={4}>
                      <MovieCard movie={item} type={mediaType} />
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
          </Col>
        </Row>

        {/* Mobile: Filter Drawer */}
        <Drawer
          title={t("filter.filters")}
          placement="left"
          onClose={() => setMobileDrawerOpen(false)}
          open={mobileDrawerOpen}
          width={320}
          className="filter-mobile-drawer"
        >
          {filterSidebar}
        </Drawer>
      </div>
    </div>
  );
}
