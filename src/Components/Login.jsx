import { useRef, useState } from "react";
import Header from "./Header.jsx";
import { checkValidData } from "../Utils/validate.jsx";
import { auth } from "../Utils/firebase.js";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, setPersistence, browserLocalPersistence, browserSessionPersistence } from "firebase/auth";
import { useDispatch } from 'react-redux';
import { addUser } from '../Utils/userSlice';

const Login = () => {
    const dispatch = useDispatch();
    const [isSignInForm, setIsSignInForm] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const [rememberMe, setRememberMe] = useState(false);
    const email = useRef(null);
    const password = useRef(null);

    const toogleSignInForm = () => {
        setIsSignInForm(!isSignInForm);
        setErrorMessage(""); // Clear errors when switching forms
    }

    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent form submission
        
        const errormessage = checkValidData(email.current.value, password.current.value);
        setErrorMessage(errormessage);
        
        if (errormessage) return;

        try {
            // Set persistence based on "Remember me" checkbox
            if (rememberMe) {
                await setPersistence(auth, browserLocalPersistence); // Persists across browser sessions
            } else {
                await setPersistence(auth, browserSessionPersistence); // Only persists for current session
            }

            if (!isSignInForm) {
                // Sign Up
                const userCredential = await createUserWithEmailAndPassword(auth, email.current.value, password.current.value);
                const user = userCredential.user;
                console.log("User signed up:", user.email);
            } else {
                // Sign In
                const userCredential = await signInWithEmailAndPassword(auth, email.current.value, password.current.value);
                const user = userCredential.user;
                console.log("User signed in:", user.email);
                // User will be automatically added to Redux via AuthProvider
            }
        } catch (error) {
            const errorCode = error.code;
            const errorMessage = error.message;
            setErrorMessage(errorCode + ": " + errorMessage);
        }
    }

    return (
        <>
            <div className="relative w-full h-screen">
                <Header />
                <div className="">
                    <img className="w-full h-screen object-cover"
                        src="https://img.freepik.com/free-photo/assortment-cinema-elements-red-background-with-copy-space_23-2148457848.jpg?t=st=1755336040~exp=1755339640~hmac=57fbec7497fb50bd81c1b674ad4ea0bbfa940282de324444822776ff8f220ddd&w=1060" alt="bgscreen" />
                </div>
                <form onSubmit={handleSubmit} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/80 backdrop-blur-md p-6 sm:p-8 md:p-12 rounded-2xl sm:rounded-3xl shadow-2xl border border-red-500/30 w-[90%] max-w-[450px] min-w-[320px] mx-4 sm:mx-0">
                    <div className="text-center mb-6 sm:mb-8 md:mb-10">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2 sm:mb-3">🎬 CineGpt</h2>
                        <p className="text-red-400 text-sm sm:text-base md:text-lg">Your AI Cinema Companion</p>
                    </div>
                    
                    <div className="space-y-4 sm:space-y-6">
                        {!isSignInForm && <div>
                            <input 
                                className="w-full p-3 sm:p-4 rounded-xl bg-white/10 border-2 border-red-500/50 focus:border-red-400 focus:ring-2 focus:ring-red-400/30 transition-all duration-300 text-white placeholder-red-300/70 backdrop-blur-sm text-sm sm:text-base" 
                                type="text" 
                                placeholder="👥 Full Name"
                            />
                        </div>}
                        <div>
                            <input 
                                ref={email}
                                className="w-full p-3 sm:p-4 rounded-xl bg-white/10 border-2 border-red-500/50 focus:border-red-400 focus:ring-2 focus:ring-red-400/30 transition-all duration-300 text-white placeholder-red-300/70 backdrop-blur-sm text-sm sm:text-base" 
                                type="email" 
                                placeholder="🎭 Enter your email" 
                            />
                        </div>
                       
                        <div>
                            <input 
                                ref={password}
                                className="w-full p-3 sm:p-4 rounded-xl bg-white/10 border-2 border-red-500/50 focus:border-red-400 focus:ring-2 focus:ring-red-400/30 transition-all duration-300 text-white placeholder-red-300/70 backdrop-blur-sm text-sm sm:text-base" 
                                type="password" 
                                placeholder="🔒 Enter your password"
                            />
                        </div>
                        
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs sm:text-sm space-y-2 sm:space-y-0">
                            <label className="flex items-center text-red-300">
                                <input 
                                    type="checkbox" 
                                    className="mr-2 rounded border-red-500/50 text-red-500 focus:ring-red-400"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                />
                                <span>Remember me</span>
                            </label>
                            <a href="#" className="text-red-400 hover:text-red-300 transition-colors duration-200">Forgot password?</a>
                        </div>
                        <p className="text-red-500">{errorMessage}</p>
                        <button type="submit" className="w-full bg-gradient-to-r from-red-600 to-red-800 hover:from-red-700 hover:to-red-900 text-white font-bold py-3 sm:py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-red-500/25 text-sm sm:text-base md:text-lg">
                            {isSignInForm ? "🎬 Enter CineGpt" : "🎬 Register Now"}
                        </button>
                    </div>
                    
                    <div className="text-center mt-6 sm:mt-8">
                        <p className="text-red-300 text-xs sm:text-sm">
                            {isSignInForm ? "New to CineGpt?" : "Already have an account?"}
                            <a className="text-red-400 hover:text-red-300 font-semibold ml-1 transition-colors duration-200" onClick={toogleSignInForm}> {isSignInForm ? "Join the magic" : "Login in"}</a>
                        </p>
                    </div>
                </form>
            </div>
        </>
    )
}

export default Login;