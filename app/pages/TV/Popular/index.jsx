import { MovieList } from "../../../components/MovieList";
import { TrendingSlider } from "../../../components/TrendingSlider";
import { useGetPopularTVQuery } from "../../../store/api/tmdbApi";
import { useTranslation } from "../../../i18n/hooks";

export default function PopularTV() {
  const { t } = useTranslation();

  return (
    <>
      <TrendingSlider />
      <MovieList
        title={t("media.popularTV")}
        subtitle={t("media.popularTVDescription")}
        useQueryHook={useGetPopularTVQuery}
        type="tv"
      />
    </>
  );
}

