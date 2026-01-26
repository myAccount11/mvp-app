import { useState, useEffect } from "react";
import { Space, Typography, Select, Slider, Button, Divider } from "antd";
import { ClearOutlined } from "@ant-design/icons";
import { designTokens } from "../../theme";
import { useTranslation } from "../../i18n/hooks";
import { PersonSearch } from "../PersonSearch";
import "./filterSidebar.css";

const { Title, Text } = Typography;

// Simple debounce hook
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

/**
 * FilterSidebar - Filter component for movies/TV with genres, date, rating, and country
 */
export function FilterSidebar({
  mediaType,
  onMediaTypeChange,
  genres = [],
  regions = [],
  filters,
  onFilterChange,
  onClearFilters,
}) {
  const { t } = useTranslation();

  // Local state for rating slider (for immediate UI updates)
  const [localRating, setLocalRating] = useState([filters.ratingFrom, filters.ratingTo]);
  
  // Debounce the rating values before updating filters
  const debouncedRating = useDebounce(localRating, 500);

  // Sync local rating state when filters change externally (e.g., clear filters)
  useEffect(() => {
    setLocalRating([filters.ratingFrom, filters.ratingTo]);
  }, [filters.ratingFrom, filters.ratingTo]);

  // Update filters when debounced rating changes
  useEffect(() => {
    // Only update if debounced values differ from current filter values
    // This prevents unnecessary updates and potential loops
    const ratingChanged = 
      Math.abs(debouncedRating[0] - filters.ratingFrom) > 0.01 ||
      Math.abs(debouncedRating[1] - filters.ratingTo) > 0.01;
    
    if (ratingChanged) {
      onFilterChange({
        ratingFrom: debouncedRating[0],
        ratingTo: debouncedRating[1],
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedRating]);

  const handleGenreChange = (selectedGenres) => {
    onFilterChange({ genres: selectedGenres });
  };

  // Generate years list (from 1900 to current year + 1)
  const currentYear = new Date().getFullYear();
  const years = [];
  for (let year = 1900; year <= currentYear + 1; year++) {
    years.push({ label: year.toString(), value: year });
  }
  // Reverse to show most recent years first
  years.reverse();

  const handleYearChange = (selectedYears) => {
    onFilterChange({ years: selectedYears || [] });
  };

  const handleRatingChange = (value) => {
    // Update local state immediately for smooth UI
    setLocalRating(value);
  };

  const handleCountryChange = (country) => {
    onFilterChange({ country: country || null });
  };

  const handleActorsChange = (actorIds) => {
    onFilterChange({ actors: actorIds || [] });
  };

  const handleDirectorsChange = (directorIds) => {
    onFilterChange({ directors: directorIds || [] });
  };

  const handleSortChange = (sortBy) => {
    onFilterChange({ sortBy });
  };

  // Sort options based on media type
  const sortOptions = mediaType === "movies"
    ? [
        { label: t("filter.sort.popularityDesc"), value: "popularity.desc" },
        { label: t("filter.sort.popularityAsc"), value: "popularity.asc" },
        { label: t("filter.sort.ratingDesc"), value: "vote_average.desc" },
        { label: t("filter.sort.ratingAsc"), value: "vote_average.asc" },
        { label: t("filter.sort.releaseDateDesc"), value: "primary_release_date.desc" },
        { label: t("filter.sort.releaseDateAsc"), value: "primary_release_date.asc" },
        { label: t("filter.sort.titleAZ"), value: "title.asc" },
        { label: t("filter.sort.titleZA"), value: "title.desc" },
      ]
    : [
        { label: t("filter.sort.popularityDesc"), value: "popularity.desc" },
        { label: t("filter.sort.popularityAsc"), value: "popularity.asc" },
        { label: t("filter.sort.ratingDesc"), value: "vote_average.desc" },
        { label: t("filter.sort.ratingAsc"), value: "vote_average.asc" },
        { label: t("filter.sort.releaseDateDesc"), value: "first_air_date.desc" },
        { label: t("filter.sort.releaseDateAsc"), value: "first_air_date.asc" },
        { label: t("filter.sort.titleAZ"), value: "name.asc" },
        { label: t("filter.sort.titleZA"), value: "name.desc" },
      ];

  const hasActiveFilters =
    filters.genres.length > 0 ||
    (filters.years && filters.years.length > 0) ||
    filters.ratingFrom > 0 ||
    filters.ratingTo < 10 ||
    filters.country ||
    (filters.actors && filters.actors.length > 0) ||
    (filters.directors && filters.directors.length > 0);

  return (
    <div className="filter-sidebar">
      <Space direction="vertical" size="large" style={{ width: "100%" }}>
        {/* Media Type Toggle */}
        <div className="filter-section">
          <Title level={5} className="filter-section-title">
            {t("filter.mediaType")}
          </Title>
          <Select
            value={mediaType}
            onChange={onMediaTypeChange}
            options={[
              { label: t("media.movies"), value: "movies" },
              { label: t("media.tvSeries"), value: "tv" },
            ]}
            style={{ width: "100%" }}
          />
        </div>

        <Divider style={{ margin: "8px 0" }} />

        {/* Sort Filter */}
        <div className="filter-section">
          <Title level={5} className="filter-section-title">
            {t("filter.sortBy")}
          </Title>
          <Select
            value={filters.sortBy || "popularity.desc"}
            onChange={handleSortChange}
            options={sortOptions}
            style={{ width: "100%" }}
          />
        </div>

        <Divider style={{ margin: "8px 0" }} />

        {/* Genres Filter */}
        <div className="filter-section">
          <Title level={5} className="filter-section-title">
            {t("filter.genres")}
          </Title>
          <Select
            mode="multiple"
            placeholder={t("filter.selectGenres")}
            value={filters.genres}
            onChange={handleGenreChange}
            options={Array.isArray(genres) && genres.length > 0 ? genres.map((genre) => ({
              label: genre.name,
              value: genre.id,
            })) : []}
            style={{ width: "100%" }}
            maxTagCount="responsive"
            loading={!genres || genres.length === 0}
          />
        </div>

        <Divider style={{ margin: "8px 0" }} />

        {/* Year Filter */}
        <div className="filter-section">
          <Title level={5} className="filter-section-title">
            {mediaType === "movies" ? t("filter.releaseDate") : t("filter.airDate")}
          </Title>
          <Select
            mode="multiple"
            placeholder={t("filter.selectYears")}
            value={filters.years || []}
            onChange={handleYearChange}
            options={years}
            style={{ width: "100%" }}
            maxTagCount="responsive"
            showSearch
            filterOption={(input, option) =>
              option.label.toLowerCase().includes(input.toLowerCase())
            }
          />
        </div>

        <Divider style={{ margin: "8px 0" }} />

        {/* Rating Filter */}
        <div className="filter-section">
          <Title level={5} className="filter-section-title">
            {t("filter.rating")}: {localRating[0].toFixed(1)} - {localRating[1].toFixed(1)}
          </Title>
          <Slider
            range
            min={0}
            max={10}
            step={0.1}
            value={localRating}
            onChange={handleRatingChange}
            marks={{
              0: "0",
              5: "5",
              10: "10",
            }}
          />
        </div>

        <Divider style={{ margin: "8px 0" }} />

        {/* Actors Filter */}
        <div className="filter-section">
          <Title level={5} className="filter-section-title">
            {t("filter.actors")}
          </Title>
          <PersonSearch
            value={filters.actors || []}
            onChange={handleActorsChange}
            placeholder={t("filter.searchActors")}
            multiple={true}
          />
        </div>

        <Divider style={{ margin: "8px 0" }} />

        {/* Directors Filter */}
        <div className="filter-section">
          <Title level={5} className="filter-section-title">
            {t("filter.directors")}
          </Title>
          <PersonSearch
            value={filters.directors || []}
            onChange={handleDirectorsChange}
            placeholder={t("filter.searchDirectors")}
            multiple={true}
          />
        </div>

        <Divider style={{ margin: "8px 0" }} />

        {/* Country Filter */}
        <div className="filter-section">
          <Title level={5} className="filter-section-title">
            {t("filter.country")}
          </Title>
          <Select
            placeholder={t("filter.selectCountry")}
            value={filters.country}
            onChange={handleCountryChange}
            allowClear
            showSearch
            optionFilterProp="label"
            options={regions.map((region) => ({
              label: region.native_name || region.english_name || region.iso_3166_1,
              value: region.iso_3166_1,
            }))}
            style={{ width: "100%" }}
          />
        </div>

        <Divider style={{ margin: "8px 0" }} />

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <Button
            type="default"
            icon={<ClearOutlined />}
            onClick={onClearFilters}
            block
            className="filter-clear-button"
          >
            {t("filter.clearFilters")}
          </Button>
        )}
      </Space>
    </div>
  );
}
