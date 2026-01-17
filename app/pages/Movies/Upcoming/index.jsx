import { MovieList } from "../../../components/MovieList";
import { TrendingSlider } from "../../../components/TrendingSlider";
import { useGetUpcomingMoviesQuery } from "../../../store/api/tmdbApi";

export default function UpcomingMovies() {
  return (
    <>
      <TrendingSlider />
      <MovieList
        title="Upcoming Movies"
        subtitle="Movies coming soon to theatres"
        useQueryHook={useGetUpcomingMoviesQuery}
        type="movies"
      />
    </>
  );
}

