import { Skeleton, Row, Col } from "antd";
import { designTokens } from "../../theme";
import "./UISkeleton.css";

const CARD_MIN_HEIGHT = 320; // poster ~300 + title/meta

/**
 * Single card skeleton (poster + title + meta) - keeps same height as MovieCard
 */
function SkeletonCard() {
  return (
    <div className="ui-skeleton-card" style={{ minHeight: CARD_MIN_HEIGHT }}>
      <div className="ui-skeleton-poster" aria-hidden />
      <div className="ui-skeleton-card-content">
        <Skeleton title={{ width: "90%" }} paragraph={false} active />
        <Skeleton paragraph={false} active title={{ width: "40%" }} />
      </div>
    </div>
  );
}

/**
 * Skeleton for Home / MovieList - grid of cards with fixed height to prevent jump
 */
export function SkeletonMovieGrid() {
  const cardCount = 20;
  const rowCount = Math.ceil(cardCount / 4); // 4 cols on lg
  const gridMinHeight = 120 + rowCount * (CARD_MIN_HEIGHT + designTokens.spacingMd);

  return (
    <div className="ui-skeleton-movie-grid" style={{ minHeight: gridMinHeight }}>
      <div className="ui-skeleton-page-header">
        <Skeleton paragraph={{ rows: 1, width: "40%" }} active />
      </div>
      <Row gutter={[designTokens.spacingMd, designTokens.spacingMd]}>
        {Array.from({ length: cardCount }).map((_, i) => (
          <Col key={i} xs={12} sm={8} md={6} lg={4} xl={4}>
            <SkeletonCard />
          </Col>
        ))}
      </Row>
      <div className="ui-skeleton-pagination">
        <Skeleton.Button active block={false} className="ui-skeleton-pagination-btn" />
      </div>
    </div>
  );
}

/**
 * Skeleton for MovieDetail / TVDetail - hero + sidebar + content, fixed height
 */
export function SkeletonMovieDetail() {
  return (
    <div className="ui-skeleton-detail-page">
      {/* Hero - same height as real hero (600px) */}
      <div className="ui-skeleton-hero">
        <div className="ui-skeleton-hero-image" aria-hidden />
        <div className="ui-skeleton-hero-bottom">
          <Skeleton.Input active className="ui-skeleton-hero-title" />
          <div className="ui-skeleton-hero-actions">
            <Skeleton.Button active size="small" />
            <Skeleton.Button active size="small" />
          </div>
        </div>
      </div>

      {/* Main container - two column */}
      <div className="ui-skeleton-detail-container">
        {/* Sidebar - poster + buttons */}
        <div className="ui-skeleton-sidebar">
          <div className="ui-skeleton-detail-poster" aria-hidden />
          <Skeleton.Button active block className="ui-skeleton-detail-btn" />
          <Skeleton.Button active block className="ui-skeleton-detail-btn" />
          <Skeleton.Button active block className="ui-skeleton-detail-btn" />
        </div>

        {/* Main content */}
        <div className="ui-skeleton-main">
          <Skeleton title={{ width: "60%" }} paragraph={{ rows: 2 }} active />
          <Skeleton paragraph={{ rows: 1, width: "80%" }} active />
          <div className="ui-skeleton-details">
            <Skeleton title paragraph={{ rows: 6 }} active />
          </div>
          <div className="ui-skeleton-cast">
            <Skeleton title={{ width: 80 }} active />
            <div className="ui-skeleton-cast-row">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Skeleton.Avatar active key={i} size={64} shape="circle" />
              ))}
            </div>
          </div>
          <div className="ui-skeleton-gallery">
            <Skeleton title={{ width: 80 }} active />
            <div className="ui-skeleton-gallery-grid">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="ui-skeleton-gallery-item" aria-hidden />
              ))}
            </div>
          </div>
          <div className="ui-skeleton-similar">
            <Skeleton title={{ width: 140 }} active />
            <div className="ui-skeleton-similar-row">
              {[1, 2, 3, 4, 5].map((i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Skeleton for FilterMovies - header + sidebar + grid (full page)
 */
export function SkeletonFilterPage() {
  const cardCount = 12;
  const gridMinHeight = 100 + Math.ceil(cardCount / 4) * (CARD_MIN_HEIGHT + designTokens.spacingMd);

  return (
    <div className="ui-skeleton-filter-page">
      <div className="ui-skeleton-page-header">
        <Skeleton.Input active className="ui-skeleton-title" />
        <Skeleton paragraph={{ rows: 1, width: "35%" }} active />
      </div>
      <Row gutter={[designTokens.spacingLg, designTokens.spacingLg]} className="ui-skeleton-filter-layout">
        <Col xs={24} lg={6} className="ui-skeleton-filter-sidebar-col">
          <div className="ui-skeleton-sidebar-block">
            <Skeleton title={{ width: "70%" }} active />
            <Skeleton paragraph={{ rows: 4 }} active />
            <Skeleton title={{ width: "60%" }} active />
            <Skeleton paragraph={{ rows: 2 }} active />
          </div>
        </Col>
        <Col xs={24} lg={18}>
          <div className="ui-skeleton-filter-grid" style={{ minHeight: gridMinHeight }}>
            <Row gutter={[designTokens.spacingMd, designTokens.spacingMd]}>
              {Array.from({ length: cardCount }).map((_, i) => (
                <Col key={i} xs={12} sm={8} md={6}>
                  <SkeletonCard />
                </Col>
              ))}
            </Row>
          </div>
        </Col>
      </Row>
    </div>
  );
}

/**
 * Skeleton for filter page content only (grid + pagination) - use when header/sidebar are already rendered
 */
export function SkeletonFilterGrid() {
  const cardCount = 12;
  const gridMinHeight = Math.ceil(cardCount / 4) * (CARD_MIN_HEIGHT + designTokens.spacingMd);

  return (
    <div className="ui-skeleton-filter-grid-only" style={{ minHeight: gridMinHeight }}>
      <Row gutter={[designTokens.spacingMd, designTokens.spacingMd]}>
        {Array.from({ length: cardCount }).map((_, i) => (
          <Col key={i} xs={12} sm={8} md={6} lg={6} xl={6}>
            <SkeletonCard />
          </Col>
        ))}
      </Row>
      <div className="ui-skeleton-pagination">
        <Skeleton.Button active block={false} className="ui-skeleton-pagination-btn" />
      </div>
    </div>
  );
}

/**
 * Skeleton for TrendingSlider - header + one slide
 */
export function SkeletonTrendingSlider() {
  return (
    <div className="ui-skeleton-trending">
      <div className="ui-skeleton-trending-header">
        <Skeleton.Input active className="ui-skeleton-trending-title" />
        <Skeleton.Button active size="small" className="ui-skeleton-trending-segmented" />
      </div>
      <div className="ui-skeleton-trending-slide">
        <div className="ui-skeleton-trending-backdrop" aria-hidden />
        <div className="ui-skeleton-trending-content">
          <Skeleton title={{ width: "50%" }} paragraph={{ rows: 3 }} active />
        </div>
      </div>
    </div>
  );
}
