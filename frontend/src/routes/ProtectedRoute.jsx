import { Navigate, Outlet, useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import PATHS from "./paths";

/**
 * Route guard for authenticated areas. Wire it around the app routes once
 * login is connected to the existing /api/auth endpoints.
 */
export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to={PATHS.login} state={{ from: location }} replace />;
  }

  return children ?? <Outlet />;
}
