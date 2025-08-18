import React from 'react'
import { useSelector } from 'react-redux'
import Videobackground from './Videobackground'
import Videotitle from './Videotitle'
import MovieCards from './MovieCards'
import useMovieCategories from '../hooks/useMovieCategories'

const Maincontainer = () => {
    const movies = useSelector((store) => store.movies);
    const { isLoading } = useMovieCategories();
    
    // Show loading state while movies are being fetched
    if (isLoading || !movies.popularMovies || movies.popularMovies.length === 0) {
        return (
            <div className='pt-[30%] bg-black md:pt-0 flex items-center justify-center'>
                <div className='text-white text-center'>
                    <div className='animate-spin rounded-full h-16 w-16 border-b-2 border-white mx-auto mb-4'></div>
                    <p className='text-xl'>Loading movies...</p>
                </div>
            </div>
        );
    }

    const mainMovie = movies.popularMovies[11];
    
    return (
        <div className='relative w-full min-h-screen bg-black'>
            {/* Hero Section with Background Video/Image */}
            <div className='relative w-full h-screen'>
                <Videobackground movie={mainMovie} />
                <Videotitle title={mainMovie.title} overview={mainMovie.overview} />
            </div>
            
            {/* Secondary Movie Sections */}
            <div className='relative z-10 -mt-20 pt-20'>
                {/* Popular Movies (skip first movie as it's in hero) */}
                <MovieCards 
                    title="Popular Movies" 
                    movies={movies.popularMovies.slice(1, 21)} 
                />
                
                {/* Top Rated Movies */}
                <MovieCards 
                    title="Top Rated" 
                    movies={movies.topRatedMovies.slice(0, 20)} 
                />
                
                {/* Now Playing */}
                <MovieCards 
                    title="Now Playing" 
                    movies={movies.nowPlayingMovies.slice(0, 20)} 
                />
                
                {/* Upcoming Movies */}
                <MovieCards 
                    title="Coming Soon" 
                    movies={movies.upcomingMovies.slice(0, 20)} 
                />
                
                {/* More Popular Movies */}
                <MovieCards 
                    title="Trending Now" 
                    movies={movies.popularMovies.slice(21, 41)} 
                />
                
                {/* Action Movies (filtered from popular) */}
                <MovieCards 
                    title="Action & Adventure" 
                    movies={movies.popularMovies.filter(movie => 
                        movie.genre_ids && movie.genre_ids.includes(28)
                    ).slice(0, 20)} 
                />
                
                {/* Drama Movies */}
                <MovieCards 
                    title="Drama" 
                    movies={movies.popularMovies.filter(movie => 
                        movie.genre_ids && movie.genre_ids.includes(18)
                    ).slice(0, 20)} 
                />
                
                {/* Comedy Movies */}
                <MovieCards 
                    title="Comedy" 
                    movies={movies.popularMovies.filter(movie => 
                        movie.genre_ids && movie.genre_ids.includes(35)
                    ).slice(0, 20)} 
                />
            </div>
        </div>
    )
}

export default Maincontainer