import { useState } from "react";
import { Space, Typography, Select, DatePicker, Slider, Button, Divider } from "antd";
import { ClearOutlined } from "@ant-design/icons";
import { designTokens } from "../../theme";
import { useTranslation } from "../../i18n/hooks";
import "./filterSidebar.css";

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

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

  const handleGenreChange = (selectedGenres) => {
    onFilterChange({ genres: selectedGenres });
  };

  const handleDateChange = (dates, dateStrings) => {
    if (dates && dates.length === 2) {
      onFilterChange({
        dateFrom: dateStrings[0] || null,
        dateTo: dateStrings[1] || null,
      });
    } else {
      onFilterChange({
        dateFrom: null,
        dateTo: null,
      });
    }
  };

  const handleRatingChange = (value) => {
    onFilterChange({
      ratingFrom: value[0],
      ratingTo: value[1],
    });
  };

  const handleCountryChange = (country) => {
    onFilterChange({ country: country || null });
  };

  const hasActiveFilters =
    filters.genres.length > 0 ||
    filters.dateFrom ||
    filters.dateTo ||
    filters.ratingFrom > 0 ||
    filters.ratingTo < 10 ||
    filters.country;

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
            options={genres.map((genre) => ({
              label: genre.name,
              value: genre.id,
            }))}
            style={{ width: "100%" }}
            maxTagCount="responsive"
          />
        </div>

        <Divider style={{ margin: "8px 0" }} />

        {/* Date Range Filter */}
        <div className="filter-section">
          <Title level={5} className="filter-section-title">
            {mediaType === "movies" ? t("filter.releaseDate") : t("filter.airDate")}
          </Title>
          <RangePicker
            style={{ width: "100%" }}
            onChange={handleDateChange}
            format="YYYY-MM-DD"
            placeholder={[t("filter.dateFrom"), t("filter.dateTo")]}
          />
        </div>

        <Divider style={{ margin: "8px 0" }} />

        {/* Rating Filter */}
        <div className="filter-section">
          <Title level={5} className="filter-section-title">
            {t("filter.rating")}: {filters.ratingFrom.toFixed(1)} - {filters.ratingTo.toFixed(1)}
          </Title>
          <Slider
            range
            min={0}
            max={10}
            step={0.1}
            value={[filters.ratingFrom, filters.ratingTo]}
            onChange={handleRatingChange}
            marks={{
              0: "0",
              5: "5",
              10: "10",
            }}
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
