import { MovieList } from "../../../components/MovieList";
import { TrendingSlider } from "../../../components/TrendingSlider";
import { useGetTopRatedTVQuery } from "../../../store/api/tmdbApi";

export default function TopRatedTV() {
  return (
    <>
      <TrendingSlider />
      <MovieList
        title="Top Rated TV Series"
        subtitle="The highest rated TV shows of all time"
        useQueryHook={useGetTopRatedTVQuery}
        type="tv"
      />
    </>
  );
}

