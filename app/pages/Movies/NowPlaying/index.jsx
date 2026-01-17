import { MovieList } from "../../../components/MovieList";
import { TrendingSlider } from "../../../components/TrendingSlider";
import { useGetNowPlayingMoviesQuery } from "../../../store/api/tmdbApi";

export default function NowPlayingMovies() {
  return (
    <>
      <TrendingSlider />
      <MovieList
        title="Now Playing Movies"
        subtitle="Movies currently playing in theatres"
        useQueryHook={useGetNowPlayingMoviesQuery}
        type="movies"
      />
    </>
  );
}

