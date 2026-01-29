import { useState, useRef, useEffect } from "react";
import { Input, AutoComplete, Typography, Empty, Spin } from "antd";
import { CalendarOutlined, SearchOutlined, PlayCircleOutlined, StarFilled } from "@ant-design/icons";
import { useNavigate } from "react-router";
import { useSearchMultiQuery } from "../../store/api/tmdbApi";
import { getTmdbImageUrl } from "../../services/api/tmdbClient";
import { useTranslation } from "../../i18n/hooks";
import "./searchInput.css";

const { Text } = Typography;

/**
 * SearchInput - Header search component with autocomplete dropdown
 */
export function SearchInput() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const debouncedQuery = useDebounce(searchQuery, 300);
  const navigate = useNavigate();
  const searchInputRef = useRef(null);
  const wrapperRef = useRef(null);

  const { t, locale } = useTranslation();
  const { data, isLoading, isFetching } = useSearchMultiQuery(
    { query: debouncedQuery.trim(), page: 1 },
    { 
      skip: !debouncedQuery || debouncedQuery.trim().length < 2,
      // Refetch when language changes by using locale as a dependency
      refetchOnMountOrArgChange: true,
    }
  );

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Open dropdown when there are results
  useEffect(() => {
    const trimmedQuery = debouncedQuery?.trim() || "";
    if (trimmedQuery.length >= 2) {
      if (isLoading || isFetching) {
        setIsOpen(true);
      } else if (data?.results && data.results.length > 0) {
        setIsOpen(true);
      } else if (data?.results && data.results.length === 0 && trimmedQuery.length >= 2) {
        setIsOpen(true); // Show empty state
      }
    } else {
      setIsOpen(false);
    }
  }, [data, debouncedQuery, isLoading, isFetching]);

  const handleSearch = (value) => {
    setSearchQuery(value || "");
    const trimmedValue = value?.trim() || "";
    if (trimmedValue.length < 2) {
      setIsOpen(false);
    } else {
      // Open dropdown immediately when user types 2+ characters
      setIsOpen(true);
    }
  };

  const handleItemNavigation = (item) => {
    if (!item) return;
    
    // Close dropdown and clear search first
    setSearchQuery("");
    setIsOpen(false);
    searchInputRef.current?.blur();
    
    // Navigate to the detail page
    if (item.media_type === "movie") {
      navigate(`/movie/${item.id}`);
    } else if (item.media_type === "tv") {
      navigate(`/tv/${item.id}`);
    } else if (item.media_type === "person") {
      navigate(`/person/${item.id}`);
    }
  };

  const handleFocus = () => {
    const trimmedQuery = debouncedQuery?.trim() || "";
    if (trimmedQuery.length >= 2) {
      setIsOpen(true);
    }
  };

  const results = data?.results || [];
  // Filter to show only movies and TV (exclude people for now, or include them if you want)
  const filteredResults = results.filter((item) => item.media_type === "movie" || item.media_type === "tv").slice(0, 8);

  const trimmedQuery = debouncedQuery?.trim() || "";
  // Show dropdown when: isOpen is true AND query is at least 2 chars AND (loading OR has results OR has data response)
  const showDropdown = isOpen && trimmedQuery.length >= 2 && (isLoading || isFetching || filteredResults.length > 0 || data !== undefined);

  // Build options array for AutoComplete
  const options = filteredResults.map((item) => {
    const isMovie = item.media_type === "movie";
    const title = item.title || item.name || t("common.unknown");
    const releaseDate = item.release_date || item.first_air_date || "";
    const year = releaseDate ? new Date(releaseDate).getFullYear() : null;
    const posterPath = item.poster_path || item.profile_path;
    const posterUrl = posterPath ? getTmdbImageUrl(posterPath, "w185") : null;
    const rating = item.vote_average ? item.vote_average.toFixed(1) : null;

    return {
      value: `${isMovie ? "movie" : "tv"}-${item.id}`,
      label: (
        <div 
          className="search-result-item"
          onMouseDown={(e) => {
            e.preventDefault(); // Prevent input blur
            e.stopPropagation();
            handleItemNavigation(item);
          }}
        >
          <div className="search-result-content">
            {posterUrl ? (
              <img src={posterUrl} alt={title} className="search-result-poster" />
            ) : (
              <div className="search-result-poster search-result-poster-placeholder">
                <PlayCircleOutlined />
              </div>
            )}
            <div className="search-result-info">
              <div className="search-result-title-wrapper">
                <div className="search-result-title-text">
                  {title}
                </div>
                <span className="search-result-type-badge">
                  {isMovie ? t("media.movie") : t("media.tv")}
                </span>
              </div>
              <div className="search-result-meta-row">
                {year && (
                  <div className="search-result-meta">
                    <CalendarOutlined />
                    <Text type="secondary">{year}</Text>
                  </div>
                )}
                {rating && (
                  <div className="search-result-rating">
                    <StarFilled />
                    <Text>{rating}</Text>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ),
      item,
    };
  });

  return (
    <div ref={wrapperRef} className="search-input-wrapper">
      <AutoComplete
        value={searchQuery}
        options={options}
        onSearch={handleSearch}
        onChange={(value) => {
          setSearchQuery(value || "");
          handleSearch(value || "");
        }}
        onFocus={handleFocus}
        open={showDropdown}
        onSelect={(value, option) => {
          // Handle selection via onSelect as backup (primary is onMouseDown in label)
          const item = option?.item;
          handleItemNavigation(item);
        }}
        className="header-search-autocomplete"
        popupClassName="header-search-dropdown"
        notFoundContent={
          trimmedQuery.length >= 2 ? (
            isLoading || isFetching ? (
              <div className="search-loading">
                <Spin size="small" />
                <Text type="secondary">{t("common.searching")}</Text>
              </div>
            ) : (
              <Empty
                description={<Text type="secondary">{t("common.noResults")}</Text>}
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                className="search-empty"
              />
            )
          ) : null
        }
        allowClear
      >
        <Input
          ref={searchInputRef}
          placeholder={t("common.searchPlaceholder")}
          prefix={<SearchOutlined />}
          className="header-search-input"
          size="large"
          allowClear
          onBlur={(e) => {
            // Delay closing to allow mousedown events on dropdown items to fire first
            setTimeout(() => {
              const relatedTarget = e.relatedTarget || document.activeElement;
              if (!wrapperRef.current?.contains(relatedTarget)) {
                setIsOpen(false);
              }
            }, 200);
          }}
        />
      </AutoComplete>
    </div>
  );
}

/**
 * Simple debounce hook
 */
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

