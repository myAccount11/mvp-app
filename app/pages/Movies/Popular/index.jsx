import { MovieList } from "../../../components/MovieList";
import { TrendingSlider } from "../../../components/TrendingSlider";
import { useGetPopularMoviesQuery } from "../../../store/api/tmdbApi";
import { useTranslation } from "../../../i18n/hooks";

export default function PopularMovies() {
  const { t } = useTranslation();

  return (
    <>
      <TrendingSlider />
      <MovieList
        title={t("media.popularMovies")}
        subtitle={t("media.popularMovies")}
        useQueryHook={useGetPopularMoviesQuery}
        type="movies"
      />
    </>
  );
}

