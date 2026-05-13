import { useEffect, useState } from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import GlassCard from '../components/GlassCard';

function AuthPage() {
  const [searchParams] = useSearchParams();
  const defaultMode = searchParams.get('tab') === 'signup' ? 'signup' : 'signin';
  const [mode, setMode] = useState(defaultMode);
  const [showPassword, setShowPassword] = useState(false);
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');
  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const { signIn, signUp, isAuthenticated, isApproved, mapFirebaseError, hasFirebaseConfig } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || '/dashboard';

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab === 'signup' || tab === 'signin') {
      setMode(tab);
    }
  }, [searchParams]);

  if (isAuthenticated) {
    return <Navigate to={isApproved ? redirectTo : '/pending'} replace />;
  }

  const handleSignIn = async (event) => {
    event.preventDefault();
    if (!hasFirebaseConfig) return;
    setLoading(true);
    try {
      await signIn({ email: signInEmail.trim(), password: signInPassword });
      navigate(redirectTo, { replace: true });
    } catch (error) {
      toast.error(mapFirebaseError(error));
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (event) => {
    event.preventDefault();
    if (!hasFirebaseConfig) return;
    setLoading(true);
    try {
      await signUp({ name: signUpName.trim(), email: signUpEmail.trim(), password: signUpPassword });
      navigate('/pending', { replace: true });
    } catch (error) {
      toast.error(mapFirebaseError(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.18),_transparent_30%),linear-gradient(180deg,#020617_0%,#041312_45%,#020617_100%)] px-6 py-10 text-white">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-center">
        <GlassCard className="w-full max-w-xl space-y-6 p-8">
          <div>
            <div className="mb-6 flex flex-wrap gap-2 rounded-3xl border border-white/10 bg-white/5 p-2">
              <button
                type="button"
                onClick={() => setMode('signin')}
                className={`rounded-2xl px-5 py-3 text-sm font-semibold transition ${mode === 'signin' ? 'bg-emerald-400/20 text-emerald-100' : 'text-slate-300 hover:text-white'}`}
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => setMode('signup')}
                className={`rounded-2xl px-5 py-3 text-sm font-semibold transition ${mode === 'signup' ? 'bg-cyan-400/20 text-cyan-100' : 'text-slate-300 hover:text-white'}`}
              >
                Sign up
              </button>
            </div>
            <h1 className="mt-2 text-3xl font-semibold text-white">
              {mode === 'signin' ? 'Sign in to your workspace' : 'Create your account'}
            </h1>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              {mode === 'signin'
                ? 'Firebase email/password auth ready hai. Sign in karke apna workspace open karein.'
                : 'Firebase email/password signup ready hai. Aapka user account Firebase Authentication mein save hoga.'}
            </p>
          </div>

          {!hasFirebaseConfig ? (
            <div className="rounded-2xl border border-amber-400/20 bg-amber-400/10 p-4 text-sm leading-7 text-amber-100">
              Firebase config missing hai. `.env` mein `VITE_FIREBASE_*` values add karni hongi.
            </div>
          ) : null}

          {mode === 'signin' ? (
            <form className="space-y-4" onSubmit={handleSignIn}>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Email</span>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={signInEmail}
                  onChange={(event) => setSignInEmail(event.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400/35"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Password</span>
                <div className="flex items-center rounded-2xl border border-white/10 bg-black/20 pr-3 transition focus-within:border-cyan-400/35">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={signInPassword}
                    onChange={(event) => setSignInPassword(event.target.value)}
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
                disabled={loading || !hasFirebaseConfig || !signInEmail.trim() || !signInPassword}
                className="w-full rounded-2xl border border-emerald-400/30 bg-emerald-400/15 px-5 py-3 text-sm font-semibold text-emerald-100 transition hover:border-cyan-300/40 hover:bg-cyan-400/15 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? 'Signing in...' : 'Sign in'}
              </button>
            </form>
          ) : (
            <form className="space-y-4" onSubmit={handleSignUp}>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Full name</span>
                <input
                  type="text"
                  placeholder="Your full name"
                  value={signUpName}
                  onChange={(event) => setSignUpName(event.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400/35"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Email</span>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={signUpEmail}
                  onChange={(event) => setSignUpEmail(event.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/35"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Password</span>
                <div className="flex items-center rounded-2xl border border-white/10 bg-black/20 pr-3 transition focus-within:border-cyan-400/35">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Create a password"
                    value={signUpPassword}
                    onChange={(event) => setSignUpPassword(event.target.value)}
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
                disabled={loading || !hasFirebaseConfig || !signUpName.trim() || !signUpEmail.trim() || signUpPassword.length < 6}
                className="w-full rounded-2xl border border-emerald-400/30 bg-emerald-400/15 px-5 py-3 text-sm font-semibold text-emerald-100 transition hover:border-cyan-300/40 hover:bg-cyan-400/15 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? 'Creating account...' : 'Sign up'}
              </button>
            </form>
          )}

          <div className="flex items-center justify-center gap-3 text-sm text-slate-300">
            {mode === 'signin' ? (
              <p>
                New here?{' '}
                <button type="button" className="font-semibold text-white underline" onClick={() => setMode('signup')}>
                  Create an account
                </button>
              </p>
            ) : (
              <p>
                Already have an account?{' '}
                <button type="button" className="font-semibold text-white underline" onClick={() => setMode('signin')}>
                  Sign in
                </button>
              </p>
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

export default AuthPage;
