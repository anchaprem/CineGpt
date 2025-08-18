import { useEffect, useState, useMemo, useCallback } from "react";
import { useDispatch } from "react-redux";
import { addPopularMovies } from "../Utils/movieSlice";
import { options } from "../Utils/Constants";

const usePopularmovies = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hasFetched, setHasFetched] = useState(false);
  
  // Memoize the fetch function to prevent recreation on every render
  const fetchPopularMovies = useCallback(async () => {
    // If we've already fetched, don't fetch again
    if (hasFetched) {
      return;
    }

    try {
      setLoading(true);
      const data = await fetch('https://api.themoviedb.org/3/movie/popular?page=1', options);
      const json = await data.json();
      console.log(json);
      dispatch(addPopularMovies(json.results));
      
      // Mark as fetched to prevent future calls
      setHasFetched(true);
    } catch (err) {
      console.error('Error fetching movies:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [dispatch, hasFetched]);

  // Memoize the effect to only run when dependencies change
  useEffect(() => {
    fetchPopularMovies();
  }, [fetchPopularMovies]);

  // Memoize the return value to prevent unnecessary re-renders
  const result = useMemo(() => ({
    loading,
    error,
    hasFetched
  }), [loading, error, hasFetched]);

  return result;
};

export default usePopularmovies;