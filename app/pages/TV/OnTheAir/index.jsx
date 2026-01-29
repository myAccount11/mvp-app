import { MovieList } from "../../../components/MovieList";
import { TrendingSlider } from "../../../components/TrendingSlider";
import { useGetOnTheAirTVQuery } from "../../../store/api/tmdbApi";
import { useTranslation } from "../../../i18n/hooks";

export default function OnTheAirTV() {
  const { t } = useTranslation();

  return (
    <>
      <TrendingSlider />
      <MovieList
        title={t("media.onTheAir")}
        subtitle={t("media.onTheAirDescription")}
        useQueryHook={useGetOnTheAirTVQuery}
        type="tv"
      />
    </>
  );
}

