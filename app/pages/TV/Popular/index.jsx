import { MovieList } from "../../../components/MovieList";
import { TrendingSlider } from "../../../components/TrendingSlider";
import { useGetPopularTVQuery } from "../../../store/api/tmdbApi";

export default function PopularTV() {
  return (
    <>
      <TrendingSlider />
      <MovieList
        title="Popular TV Series"
        subtitle="Discover the most popular TV shows right now"
        useQueryHook={useGetPopularTVQuery}
        type="tv"
      />
    </>
  );
}

