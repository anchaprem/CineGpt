import React from 'react';

const MovieCard = ({ movie }) => {
  const posterPath = movie?.poster_path;
  const imageUrl = posterPath 
    ? `https://image.tmdb.org/t/p/w500${posterPath}`
    : 'https://via.placeholder.com/300x450/000000/FFFFFF?text=No+Image';

  return (
    <div className="group relative overflow-hidden rounded-lg transition-all duration-300 transform hover:scale-105 hover:z-10 cursor-pointer">
      {/* Movie Poster */}
      <img 
        src={imageUrl}
        alt={movie?.title || 'Movie'} 
        className="w-full h-[300px] md:h-[400px] object-cover rounded-lg transition-transform duration-300 group-hover:scale-110"
        loading="lazy"
      />
      
      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white font-semibold text-sm md:text-base mb-2 line-clamp-2">
            {movie?.title}
          </h3>
          <p className="text-gray-300 text-xs md:text-sm line-clamp-3 mb-3">
            {movie?.overview}
          </p>
          
          {/* Action Buttons */}
          <div className="flex gap-2">
            <button className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded text-xs font-medium transition-all duration-200 transform hover:scale-105 flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
              Play
            </button>
            <button className="bg-gray-600/80 hover:bg-gray-500/80 text-white px-3 py-1.5 rounded text-xs font-medium transition-all duration-200 transform hover:scale-105 flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              Info
            </button>
          </div>
        </div>
      </div>
      
      {/* Rating Badge */}
      <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded-full text-xs font-medium backdrop-blur-sm">
        ⭐ {movie?.vote_average?.toFixed(1) || 'N/A'}
      </div>

      {/* Release Year */}
      <div className="absolute top-2 left-2 bg-black/70 text-white px-2 py-1 rounded-full text-xs font-medium backdrop-blur-sm">
        {movie?.release_date?.split('-')[0] || 'N/A'}
      </div>

      {/* Hover Scale Indicator */}
      <div className="absolute inset-0 border-2 border-red-500/0 group-hover:border-red-500/50 rounded-lg transition-all duration-300 pointer-events-none"></div>
    </div>
  );
};

export default MovieCard;
