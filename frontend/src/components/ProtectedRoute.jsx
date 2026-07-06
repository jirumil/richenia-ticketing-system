import { useEffect, useRef } from "react";
import { Navigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, user, loading } = useAuth();
  const location = useLocation();
  const hasWarnedRef = useRef(false);

  const isRoleBlocked =
    isAuthenticated &&
    !loading &&
    allowedRoles &&
    !allowedRoles.includes(user?.role);

  // Fire exactly once per blocked attempt — guard prevents re-firing
  // on parent re-renders while the redirect is still being processed.
  useEffect(() => {
    if (isRoleBlocked && !hasWarnedRef.current) {
      hasWarnedRef.current = true;
      toast.error("Access denied. You don't have permission to view that page.");
    }
  }, [isRoleBlocked]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-zinc-950">
        <div className="flex items-center gap-2.5 text-zinc-400 dark:text-zinc-500 text-sm font-medium">
          <span className="h-3.5 w-3.5 rounded-full border-2 border-zinc-300 dark:border-zinc-700 border-t-zinc-900 dark:border-t-white animate-spin no-theme-transition" />
          Verifying session…
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (isRoleBlocked) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;