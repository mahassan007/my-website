import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AnimatedButton from '../components/AnimatedButton';
import GlassCard from '../components/GlassCard';
import { useAuth } from '../context/AuthContext';

function ApprovalPendingPage() {
  const { isAuthenticated, isApproved, isAdmin, authLoading, logout, refreshUserProfile } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (authLoading) return;
    if (!isAuthenticated) {
      navigate('/auth?tab=signin', { replace: true });
      return;
    }
    if (isApproved) {
      navigate('/dashboard', { replace: true });
    } else if (isAdmin) {
      navigate('/admin', { replace: true });
    }
  }, [authLoading, isAuthenticated, isApproved, isAdmin, navigate]);

  return (
    <div className="grid min-h-screen place-items-center bg-slate-950 px-4 py-10 text-white">
      <GlassCard className="max-w-2xl space-y-6 p-8">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-emerald-300/70">Approval required</p>
          <h1 className="mt-3 text-3xl font-semibold text-white">Your account needs admin approval</h1>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            You have successfully signed in, but an admin must approve your account before you can use the dashboard.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <AnimatedButton onClick={refreshUserProfile} className="w-full justify-center">
            Refresh approval status
          </AnimatedButton>
          <AnimatedButton onClick={logout} className="w-full justify-center bg-rose-500/10 hover:bg-rose-500/15">
            Sign out
          </AnimatedButton>
        </div>
      </GlassCard>
    </div>
  );
}

export default ApprovalPendingPage;
