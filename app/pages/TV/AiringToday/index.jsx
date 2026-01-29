import { MovieList } from "../../../components/MovieList";
import { TrendingSlider } from "../../../components/TrendingSlider";
import { useGetAiringTodayTVQuery } from "../../../store/api/tmdbApi";
import { useTranslation } from "../../../i18n/hooks";

export default function AiringTodayTV() {
  const { t } = useTranslation();

  return (
    <>
      <TrendingSlider />
      <MovieList
        title={t("media.airingToday")}
        subtitle={t("media.airingTodayDescription")}
        useQueryHook={useGetAiringTodayTVQuery}
        type="tv"
      />
    </>
  );
}

