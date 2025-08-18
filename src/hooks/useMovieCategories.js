import { useEffect, useState, useMemo, useCallback } from "react";
import { useDispatch } from "react-redux";
import { addTopRatedMovies, addNowPlayingMovies, addUpcomingMovies } from "../Utils/movieSlice";
import { options } from "../Utils/Constants";

const useMovieCategories = () => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(true);
  const [hasFetched, setHasFetched] = useState(false);

  // Memoize the fetch function to prevent recreation on every render
  const fetchAllMovieCategories = useCallback(async () => {
    // If we've already fetched, don't fetch again
    if (hasFetched) {
      return;
    }

    try {
      setIsLoading(true);
      
      // Fetch Top Rated Movies
      const topRatedResponse = await fetch('https://api.themoviedb.org/3/movie/top_rated?page=1', options);
      const topRatedData = await topRatedResponse.json();
      dispatch(addTopRatedMovies(topRatedData.results));

      // Fetch Now Playing Movies
      const nowPlayingResponse = await fetch('https://api.themoviedb.org/3/movie/now_playing?page=1', options);
      const nowPlayingData = await nowPlayingResponse.json();
      dispatch(addNowPlayingMovies(nowPlayingData.results));

      // Fetch Upcoming Movies
      const upcomingResponse = await fetch('https://api.themoviedb.org/3/movie/upcoming?page=1', options);
      const upcomingData = await upcomingResponse.json();
      dispatch(addUpcomingMovies(upcomingData.results));

      // Mark as fetched to prevent future calls
      setHasFetched(true);

    } catch (error) {
      console.error('Error fetching movie categories:', error);
    } finally {
      setIsLoading(false);
    }
  }, [dispatch, hasFetched]);

  // Memoize the effect to only run when dependencies change
  useEffect(() => {
    fetchAllMovieCategories();
  }, [fetchAllMovieCategories]);

  // Memoize the return value to prevent unnecessary re-renders
  const result = useMemo(() => ({
    isLoading,
    hasFetched
  }), [isLoading, hasFetched]);

  return result;
};

export default useMovieCategories;
