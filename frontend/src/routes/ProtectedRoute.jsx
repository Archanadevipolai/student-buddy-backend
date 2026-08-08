import { Navigate, Outlet, useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import LoadingState from "../components/ui/LoadingState";
import PATHS from "./paths";

/**
 * Gate for the app shell. While the session is being restored we render a
 * loading state instead of redirecting, so a refresh on a protected page does
 * not bounce the user to /login.
 */
export default function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <LoadingState label="Restoring your session…" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={PATHS.login} state={{ from: location }} replace />;
  }

  return children ?? <Outlet />;
}
