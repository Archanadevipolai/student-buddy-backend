import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import PATHS from "./paths";

/** Keeps signed-in users out of the auth screens. */
export default function PublicOnlyRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (!isLoading && isAuthenticated) {
    return <Navigate to={PATHS.dashboard} replace />;
  }

  return children ?? <Outlet />;
}
