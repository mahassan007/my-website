import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute() {
  const { isAuthenticated, authLoading, hasFirebaseConfig, isApproved } = useAuth();
  const location = useLocation();

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <p className="text-sm tracking-[0.25em] text-emerald-300/70">CHECKING ACCESS...</p>
      </div>
    );
  }

  if (!hasFirebaseConfig || !isAuthenticated) {
    return <Navigate to="/auth?tab=signin" replace state={{ from: location }} />;
  }

  if (!isApproved) {
    return <Navigate to="/pending" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
