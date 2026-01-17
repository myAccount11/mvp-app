import { MovieList } from "../../../components/MovieList";
import { TrendingSlider } from "../../../components/TrendingSlider";
import { useGetTopRatedMoviesQuery } from "../../../store/api/tmdbApi";

export default function TopRatedMovies() {
  return (
    <>
      <TrendingSlider />
      <MovieList
        title="Top Rated Movies"
        subtitle="The highest rated movies of all time"
        useQueryHook={useGetTopRatedMoviesQuery}
        type="movies"
      />
    </>
  );
}

