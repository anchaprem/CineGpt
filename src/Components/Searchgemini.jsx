import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleGptSearch } from '../Utils/geminiSlice';
import { generateMovieRecommendations } from '../Utils/geminiapi';

const Searchgemini = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [movieResults, setMovieResults] = useState([]);
  const [error, setError] = useState(null);
  const [loadingProgress, setLoadingProgress] = useState({ current: 0, total: 0 });
  const dispatch = useDispatch();

  // Function to fetch movie details from TMDB
  const fetchMovieFromTMDB = async (movieTitle) => {
    try {
      const encodedTitle = encodeURIComponent(movieTitle);
      const url = `https://api.themoviedb.org/3/search/movie?query=${encodedTitle}&include_adult=false&language=en-US&page=1`;
      
      console.log('Fetching from TMDB:', url);
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'accept': 'application/json',
          'Authorization': 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwMDM0MjhiYzNhMGNiM2ZmN2EzYTE5OTJlNmUyZDVlZiIsIm5iZiI6MTc1NTQyOTk1My4xMjQsInN1YiI6IjY4YTFiYzQxNmYzZDAxYmE3ZTE4Yzk4OCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.JsfarHQNdNGCLKuKp4Lu59MMvk6Xhe51borZywnLLTg'
        }
      });

      if (!response.ok) {
        throw new Error(`TMDB API error: ${response.status}`);
      }

      const data = await response.json();
      console.log('TMDB response for', movieTitle, ':', data);
      
      if (data.results && data.results.length > 0) {
        const movie = data.results[0]; // Get the first (most relevant) result
        
        // Construct poster URL properly
        let posterUrl = null;
        if (movie.poster_path) {
          posterUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
          console.log('Poster URL for', movieTitle, ':', posterUrl);
        }
        
        return {
          id: movie.id,
          title: movie.title,
          overview: movie.overview,
          poster_path: posterUrl,
          vote_average: movie.vote_average,
          release_date: movie.release_date,
          genre_ids: movie.genre_ids
        };
      }
      
      return null;
    } catch (error) {
      console.error(`Error fetching ${movieTitle} from TMDB:`, error);
      return null;
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsLoading(true);
    setError(null);
    setMovieResults([]);

    try {
      // Step 1: Get movie titles from Gemini API
      console.log('Getting recommendations for mood:', searchQuery);
      const geminiResponse = await generateMovieRecommendations(searchQuery);
      console.log('Gemini response:', geminiResponse);
      
      // Step 2: Parse the response to get movie titles
      let movieTitles = [];
      
      if (Array.isArray(geminiResponse)) {
        // If it's already an array
        movieTitles = geminiResponse.slice(0, 10); // Take up to 10
      } else if (typeof geminiResponse === 'string') {
        // If it's a string, try to extract movie titles
        const lines = geminiResponse.split('\n').filter(line => line.trim());
        movieTitles = lines.slice(0, 10).map(line => 
          line.replace(/^\d+\.\s*/, '').trim()
        );
      }
      
      console.log('Extracted movie titles:', movieTitles);
      console.log('Total movies to fetch:', movieTitles.length);

      // Step 3: Fetch TMDB data for each movie title
      const detailedMovies = [];
      setLoadingProgress({ current: 0, total: movieTitles.length });
      
      for (let i = 0; i < movieTitles.length; i++) {
        const title = movieTitles[i];
        if (title) {
          console.log(`Fetching TMDB data for ${i + 1}/${movieTitles.length}:`, title);
          setLoadingProgress({ current: i + 1, total: movieTitles.length });
          
          const movieDetails = await fetchMovieFromTMDB(title);
          if (movieDetails) {
            detailedMovies.push(movieDetails);
            console.log(`Found movie ${i + 1}/${movieTitles.length}:`, movieDetails.title);
          } else {
            console.log(`No TMDB data found for ${i + 1}/${movieTitles.length}:`, title);
          }
        }
      }

      setMovieResults(detailedMovies);
      console.log('Final movie results:', detailedMovies);

    } catch (err) {
      setError('Failed to get movie recommendations. Please try again.');
      console.error('Search error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToBrowse = () => {
    dispatch(toggleGptSearch());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 pt-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            AI-Powered Movie Search
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Discover your next favorite movie with intelligent recommendations powered by Gemini AI
          </p>
        </div>

        {/* Search Form */}
        <div className="max-w-2xl mx-auto mb-12">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Describe your mood, we give the magic..."
              className="flex-1 px-6 py-4 text-lg bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
            />
            <button
              type="submit"
              disabled={isLoading || !searchQuery.trim()}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Searching...
                </div>
              ) : (
                'Search Movies'
              )}
            </button>
          </form>
        </div>

        {/* Error Display */}
        {error && (
          <div className="max-w-2xl mx-auto mb-8 p-4 bg-red-900/20 border border-red-500/30 rounded-lg text-red-300 text-center">
            {error}
          </div>
        )}

        {/* Results Section */}
        {movieResults.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-white text-center mb-8">
              Movies Perfect for Your Mood: "{searchQuery}"
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {movieResults.map((movie, index) => (
                <div
                  key={`${movie.id || index}-${searchQuery}`}
                  className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                >
                  <div className="relative">
                    {movie.poster_path ? (
                      <img
                        src={movie.poster_path}
                        alt={movie.title}
                        className="w-full h-64 object-cover"
                        onError={(e) => {
                          console.log('Image failed to load:', movie.poster_path);
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                    ) : null}
                    <div 
                      className={`w-full h-64 bg-gray-700 flex items-center justify-center ${movie.poster_path ? 'hidden' : 'flex'}`}
                      style={{ display: movie.poster_path ? 'none' : 'flex' }}
                    >
                      <div className="text-center">
                        <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-2">
                          <span className="text-gray-400 text-2xl">🎬</span>
                        </div>
                        <span className="text-gray-400 text-sm">No Poster</span>
                      </div>
                    </div>
                    <div className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded-full text-sm font-semibold">
                      ⭐ {movie.vote_average?.toFixed(1) || 'N/A'}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2">{movie.title}</h3>
                    <p className="text-gray-300 text-sm mb-3">
                      Released: {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
                    </p>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {movie.overview ? 
                        (movie.overview.length > 100 ? `${movie.overview.substring(0, 100)}...` : movie.overview) :
                        'No overview available'
                      }
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && movieResults.length === 0 && searchQuery && (
          <div className="text-center text-gray-400">
            <p className="text-lg">No movies found matching your mood.</p>
            <p className="text-sm mt-2">Try different mood descriptions or be more specific.</p>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
            <p className="text-gray-400 mt-4">
              {loadingProgress.total > 0 
                ? `AI is analyzing your mood and fetching movies... (${loadingProgress.current}/${loadingProgress.total})`
                : 'AI is analyzing your mood and finding perfect movies...'
              }
            </p>
          </div>
        )}

        {/* Back to Browse Button */}
        <div className="text-center mt-12">
          <button
            onClick={handleBackToBrowse}
            className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-all duration-300 flex items-center gap-2 mx-auto"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Browse
          </button>
        </div>
      </div>
    </div>
  );
};

export default Searchgemini;