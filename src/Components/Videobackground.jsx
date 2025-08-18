import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import { options } from '../Utils/Constants'

const Videobackground = ({ movie }) => {
    const [trailerKey, setTrailerKey] = useState(null);
    const [hasFetchedTrailer, setHasFetchedTrailer] = useState(false);
    const playerRef = useRef(null);
    const [isPlayerReady, setIsPlayerReady] = useState(false);

    useEffect(() => {
        // Load YouTube API script
        const loadYouTubeAPI = () => {
            if (window.YT) {
                window.YT.ready(() => {
                    setIsPlayerReady(true);
                });
                return;
            }

            const tag = document.createElement('script');
            tag.src = 'https://www.youtube.com/iframe_api';
            const firstScriptTag = document.getElementsByTagName('script')[0];
            firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

            window.onYouTubeIframeAPIReady = () => {
                setIsPlayerReady(true);
            };
        };

        loadYouTubeAPI();
    }, []);

    // Memoize the fetch trailer function to prevent recreation on every render
    const fetchTrailer = useCallback(async () => {
        // If we've already fetched for this movie, don't fetch again
        if (hasFetchedTrailer) {
            return;
        }

        try {
            const response = await fetch(`https://api.themoviedb.org/3/movie/${movie.id}/videos?language=en-US`, options);
            const json = await response.json();
            console.log('Trailer data:', json);
            
            // Find trailer video
            const trailer = json.results?.filter((video) => video.type === "Trailer");
            const trailerVideo = trailer?.[0]?.key;
            
            if (trailerVideo) {
                setTrailerKey(trailerVideo);
                console.log('Trailer key found:', trailerVideo);
            } else {
                console.log('No trailer found');
            }

            // Mark as fetched to prevent future calls
            setHasFetchedTrailer(true);
        } catch (error) {
            console.error('Error fetching trailer:', error);
            // Mark as fetched even on error to prevent infinite retries
            setHasFetchedTrailer(true);
        }
    }, [movie?.id, hasFetchedTrailer]);

    useEffect(() => {
        if (movie?.id && !hasFetchedTrailer) {
            fetchTrailer();
        }
    }, [movie?.id, fetchTrailer, hasFetchedTrailer]);

    // Reset fetch state when movie changes
    useEffect(() => {
        setHasFetchedTrailer(false);
        setTrailerKey(null);
    }, [movie?.id]);

    useEffect(() => {
        if (trailerKey && isPlayerReady && playerRef.current) {
            // Create YouTube player
            new window.YT.Player(playerRef.current, {
                height: '100%',
                width: '100%',
                videoId: trailerKey,
                playerVars: {
                    autoplay: 1,
                    mute: 1,
                    controls: 0,
                    rel: 0,
                    showinfo: 0,
                    modestbranding: 1,
                    loop: 1,
                    playlist: trailerKey,
                    playsinline: 1,
                    iv_load_policy: 3,
                    cc_load_policy: 0,
                    fs: 0
                },
                events: {
                    onReady: (event) => {
                        console.log('Player ready, starting video');
                        event.target.playVideo();
                    },
                    onStateChange: (event) => {
                        console.log('Player state changed:', event.data);
                    },
                    onError: (event) => {
                        console.error('Player error:', event.data);
                    }
                }
            });
        }
    }, [trailerKey, isPlayerReady]);

    // Memoize the background image URL to prevent recalculation
    const imageUrl = useMemo(() => {
        const backgroundImage = movie?.backdrop_path || movie?.poster_path;
        return backgroundImage 
            ? `https://image.tmdb.org/t/p/original${backgroundImage}`
            : 'https://via.placeholder.com/1920x1080/000000/FFFFFF?text=No+Image+Available';
    }, [movie?.backdrop_path, movie?.poster_path]);

    return (
        <div className='absolute inset-0 w-full h-full'>
            {trailerKey && isPlayerReady ? (
                // YouTube Player div
                <div 
                    ref={playerRef} 
                    className='w-full h-full'
                />
            ) : (
                // Static Background Image (fallback)
                <>
                    <img 
                        className='w-full h-full object-cover' 
                        src={imageUrl}
                        alt={movie?.title || 'Movie'} 
                    />
                    {/* Gradient overlay for better text readability */}
                    <div className='absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent'></div>
                    
                    {/* Loading indicator */}
                    {trailerKey && !isPlayerReady && (
                        <div className='absolute inset-0 flex items-center justify-center bg-black/80'>
                            <div className='text-white text-center'>
                                <div className='animate-spin rounded-full h-16 w-16 border-b-2 border-white mx-auto mb-4'></div>
                                <p className='text-xl'>Loading trailer...</p>
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    )
}

export default Videobackground
