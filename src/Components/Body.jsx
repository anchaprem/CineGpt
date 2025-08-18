import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Browse from "./Browse.jsx";
import Login from "./Login.jsx";

const ProtectedRoute = ({ children }) => {
  const { user, isLoading } = useSelector((store) => store.user);
  
  // Show loading while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-xl">Loading...</p>
        </div>
      </div>
    );
  }
  
  return user ? children : <Navigate to="/" replace />;
};

const PublicRoute = ({ children }) => {
  const { user, isLoading } = useSelector((store) => store.user);
  
  // Show loading while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-xl">Loading...</p>
        </div>
      </div>
    );
  }
  
  // If user is already logged in, redirect to browse
  return user ? <Navigate to="/browse" replace /> : children;
};

const Body = () => {
  const appRouter = createBrowserRouter([
    {
      path: "/",
      element: (
        <PublicRoute>
          <Login />
        </PublicRoute>
      )
    },
    {
      path: "/browse",
      element: (
        <ProtectedRoute>
          <div className="min-h-screen bg-black">
            <Browse />
          </div>
        </ProtectedRoute>
      )
    }
  ]);

  return <RouterProvider router={appRouter} />;
};

export default Body;