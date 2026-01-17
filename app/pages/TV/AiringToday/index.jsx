import { MovieList } from "../../../components/MovieList";
import { TrendingSlider } from "../../../components/TrendingSlider";
import { useGetAiringTodayTVQuery } from "../../../store/api/tmdbApi";

export default function AiringTodayTV() {
  return (
    <>
      <TrendingSlider />
      <MovieList
        title="Airing Today"
        subtitle="TV shows airing today"
        useQueryHook={useGetAiringTodayTVQuery}
        type="tv"
      />
    </>
  );
}

