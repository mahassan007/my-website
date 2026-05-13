import { useState } from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import GlassCard from '../components/GlassCard';

function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signUp, isAuthenticated, isApproved, mapFirebaseError, hasFirebaseConfig } = useAuth();
  const navigate = useNavigate();

  if (isAuthenticated) {
    return <Navigate to={isApproved ? '/dashboard' : '/pending'} replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!hasFirebaseConfig) return;
    setLoading(true);
    try {
      await signUp({ name: name.trim(), email: email.trim(), password });
      navigate('/pending', { replace: true });
    } catch (error) {
      toast.error(mapFirebaseError(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(6,182,212,0.18),_transparent_30%),linear-gradient(180deg,#020617_0%,#041312_45%,#020617_100%)] px-6 py-10 text-white">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-center">
        <GlassCard className="w-full max-w-xl space-y-6 p-8">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/70">New account</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Create your account</h1>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              Firebase email/password signup ready hai. Aapka user account Firebase Authentication mein save hoga.
            </p>
          </div>

          {!hasFirebaseConfig ? (
            <div className="rounded-2xl border border-amber-400/20 bg-amber-400/10 p-4 text-sm leading-7 text-amber-100">
              Firebase config missing hai. `.env` mein `VITE_FIREBASE_*` values add karni hongi.
            </div>
          ) : null}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">Full name</span>
              <input
                type="text"
                placeholder="Your full name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400/35"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">Email</span>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/35"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">Password</span>
              <div className="flex items-center rounded-2xl border border-white/10 bg-black/20 pr-3 transition focus-within:border-cyan-400/35">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full bg-transparent px-4 py-3 text-sm text-white outline-none"
                />
                <button
                  type="button"
                  className="text-slate-300 transition hover:text-white"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </label>
            <button
              type="submit"
              disabled={loading || !hasFirebaseConfig || !name.trim() || !email.trim() || password.length < 6}
              className="w-full rounded-2xl border border-emerald-400/30 bg-emerald-400/15 px-5 py-3 text-sm font-semibold text-emerald-100 transition hover:border-cyan-300/40 hover:bg-cyan-400/15 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? 'Creating account...' : 'Sign up'}
            </button>
          </form>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/signin"
              className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-emerald-400/25"
            >
              Already have an account?
            </Link>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

export default SignUpPage;
