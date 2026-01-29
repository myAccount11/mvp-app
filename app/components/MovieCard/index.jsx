import { Rate, Typography } from "antd";
import { CalendarOutlined, StarOutlined } from "@ant-design/icons";
import { Link } from "react-router";
import { getTmdbImageUrl } from "../../services/api/tmdbClient";
import { UICard } from "../UIKit";
import { useLocalizedPath, useTranslation } from "../../i18n/hooks";
import "./movieCard.css";

const { Text, Title } = Typography;

/**
 * MovieCard - Displays movie/TV poster, title, year, and rating
 */
export function MovieCard({ movie, type = "movies" }) {
  const { getLocalizedPath } = useLocalizedPath();
  const { t } = useTranslation();
  // Determine the route based on type (type can be "movies" or "tv")
  const detailRoute = getLocalizedPath(type === "movies" ? `/movie/${movie.id}` : `/tv/${movie.id}`);

  // Extract year from release_date or first_air_date
  const releaseDate = movie.release_date || movie.first_air_date || "";
  const year = releaseDate ? new Date(releaseDate).getFullYear() : t("common.na");

  // Get poster image URL (fallback to placeholder)
  const noPosterText = encodeURIComponent(t("detail.noPoster"));
  const posterPath = movie.poster_path
    ? getTmdbImageUrl(movie.poster_path, "w500")
    : `https://via.placeholder.com/500x750?text=${noPosterText}`;

  // Calculate rating out of 10 (TMDB returns out of 10)
  const rating = movie.vote_average ? (movie.vote_average / 10) * 5 : 0;
  const ratingValue = movie.vote_average?.toFixed(1) || t("common.na");

  return (
    <Link to={detailRoute} className="movie-card-link">
      <UICard
        hoverable
        variant="elevated"
        className="ui-hover-lift movie-card-container"
        cover={
          <div className="movie-card-poster-wrapper">
            <img
              src={posterPath}
              alt={movie.title || movie.name}
              className="movie-card-poster"
              loading="lazy"
            />
          </div>
        }
      >
        <div className="movie-card-content">
          <Title level={5} ellipsis={{ rows: 2 }} className="movie-card-title">
            {movie.title || movie.name}
          </Title>

          <div className="movie-card-meta">
            <div className="movie-card-meta-item">
              <CalendarOutlined className="movie-card-icon" />
              <Text type="secondary" className="movie-card-text-sm">
                {year}
              </Text>
            </div>

            <div className="movie-card-meta-item">
              <StarOutlined className="movie-card-icon-star" />
              <Text strong className="movie-card-text-sm">
                {ratingValue}
              </Text>
            </div>
          </div>

          {rating > 0 && (
            <div className="movie-card-rating-wrapper">
              <Rate
                disabled
                allowHalf
                value={rating}
                count={5}
              />
            </div>
          )}
        </div>
      </UICard>
    </Link>
  );
}
