import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { auth } from '../Utils/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { addUser, removeUser, setLoading } from '../Utils/userSlice';

const AuthProvider = ({ children }) => {
    const dispatch = useDispatch();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                // User is signed in
                dispatch(addUser({
                    uid: user.uid,
                    email: user.email,
                    displayName: user.displayName
                }));
            } else {
                // User is signed out
                dispatch(removeUser());
            }
        });

        // Cleanup subscription on unmount
        return () => unsubscribe();
    }, [dispatch]);

    return children;
};

export default AuthProvider;
