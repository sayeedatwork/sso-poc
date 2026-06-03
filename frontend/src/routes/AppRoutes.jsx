import { useEffect } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import Home from "../pages/Home.jsx";
import Dashboard from "../pages/Dashboard.jsx";
import Admin from "../pages/Admin.jsx";
import Unauthorized from "../pages/Unauthorized.jsx";
import { ProtectedRoute } from "../auth/ProtectedRoute.jsx";
import Loader from "../components/Loader.jsx";

function LoginRoute() {
  const { loginWithRedirect } = useAuth0();

  useEffect(() => {
    loginWithRedirect({
      authorizationParams: {
        redirect_uri:
          import.meta.env.VITE_AUTH_REDIRECT_URI ||
          `${window.location.origin}/callback`,
      },
    });
  }, [loginWithRedirect]);

  return <Loader />;
}

function CallbackRoute() {
  const { isAuthenticated, isLoading } = useAuth0();

  if (isLoading) {
    return <Loader />;
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Navigate to="/login" replace />;
}

export const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/login", element: <LoginRoute /> },
  { path: "/callback", element: <CallbackRoute /> },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute allowedRoles={["admin"]}>
        <Admin />
      </ProtectedRoute>
    ),
  },
  { path: "/unauthorized", element: <Unauthorized /> },
]);
