import { Navigate, useLocation } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import Loader from "../components/Loader";
import { usePermissions } from "./permissions";

export function ProtectedRoute({ children, allowedRoles = [] }) {
  const { isLoading, isAuthenticated } = useAuth0();
  const location = useLocation();
  const { role } = usePermissions();

  if (isLoading) {
    return <Loader />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}
