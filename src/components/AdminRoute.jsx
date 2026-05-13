import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AdminPage from '../pages/AdminPage';

function AdminRoute() {
  const { isAuthenticated, authLoading, isAdmin } = useAuth();

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <p className="text-sm tracking-[0.25em] text-emerald-300/70">CHECKING ADMIN ACCESS...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth?tab=signin" replace />;
  }

  if (!isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  return <AdminPage />;
}

export default AdminRoute;
