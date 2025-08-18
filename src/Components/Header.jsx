import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeUser } from '../Utils/userSlice';
import { auth } from '../Utils/firebase';
import { signOut } from 'firebase/auth';
import { toggleGptSearch } from '../Utils/geminiSlice';

const Header = () => {
    const dispatch = useDispatch();
    const user = useSelector((store) => store.user.user);
    const isGeminiSearchEnabled = useSelector((store) => store.gemini.isGeminiSearchEnabled);
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            
            // Show header when scrolling up, hide when scrolling down
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                // Scrolling down and past 100px - hide header
                setIsVisible(false);
            } else if (currentScrollY < lastScrollY) {
                // Scrolling up - show header
                setIsVisible(true);
            }
            
            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [lastScrollY]);

    const handleSignOut = async () => {
        try {
            await signOut(auth);
            dispatch(removeUser());
        } catch (error) {
            console.error('Error signing out:', error);
        }
    };
    const handleGemini = () => {
        dispatch(toggleGptSearch());
    }

    return (
        <header 
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
                isVisible 
                    ? 'translate-y-0 bg-black/90 backdrop-blur-md shadow-lg' 
                    : '-translate-y-full bg-black/0'
            }`}
        >
            <div className="flex items-center justify-between px-4 py-3 md:px-8 md:py-4">
                {/* Logo Section */}
                <div className="flex items-center space-x-2 md:space-x-3">
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-red-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-sm md:text-lg">C</span>
                    </div>
                    <div className="flex items-center space-x-1 md:space-x-2">
                        <h1 className="text-white font-bold text-lg md:text-xl">CineGpt</h1>
                        <span className="text-red-400 text-sm md:text-base">🎬</span>
                    </div>
                </div>

                {/* User Section - Only show when user is logged in */}
                {user && (
                    <div className="flex items-center space-x-3 md:space-x-4">
                        <button className='text-white rounded-md bg-purple-700' onClick={handleGemini}>{isGeminiSearchEnabled ? 'Home' : 'GEMINI SEARCH'}</button>
                        <span className="text-white text-sm md:text-base hidden sm:block">
                            Welcome, {user.email}
                        </span>
                        <button
                            onClick={handleSignOut}
                            className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 md:px-4 md:py-2 rounded-lg text-sm md:text-base font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-red-500/25 flex items-center gap-2"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                            Sign Out
                        </button>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;