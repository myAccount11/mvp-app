import { MovieList } from "../../../components/MovieList";
import { TrendingSlider } from "../../../components/TrendingSlider";
import { useGetOnTheAirTVQuery } from "../../../store/api/tmdbApi";

export default function OnTheAirTV() {
  return (
    <>
      <TrendingSlider />
      <MovieList
        title="On The Air"
        subtitle="TV shows currently on the air"
        useQueryHook={useGetOnTheAirTVQuery}
        type="tv"
      />
    </>
  );
}

