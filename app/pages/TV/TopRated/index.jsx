import { MovieList } from "../../../components/MovieList";
import { TrendingSlider } from "../../../components/TrendingSlider";
import { useGetTopRatedTVQuery } from "../../../store/api/tmdbApi";
import { useTranslation } from "../../../i18n/hooks";

export default function TopRatedTV() {
  const { t } = useTranslation();

  return (
    <>
      <TrendingSlider />
      <MovieList
        title={t("media.topRatedTV")}
        subtitle={t("media.topRatedTVDescription")}
        useQueryHook={useGetTopRatedTVQuery}
        type="tv"
      />
    </>
  );
}

