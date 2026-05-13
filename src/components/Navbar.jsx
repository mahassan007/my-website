import { FiBell, FiCpu, FiLogIn, FiLogOut, FiUserPlus } from 'react-icons/fi';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const location = useLocation();
  const title = location.pathname.replace('/', '') || 'landing';
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <header className="sticky top-0 z-20 border-b border-white/5 bg-black/30 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-emerald-300/70">Universal AI Studio</p>
          <h1 className="text-lg font-semibold capitalize text-white">
            {title === 'dashboard' && user?.displayName ? `Welcome, ${user.displayName}` : title}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-200">
            <FiBell />
          </button>
          <div className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-2 text-xs font-medium text-emerald-100">
            <span className="inline-flex items-center gap-2">
              <FiCpu />
              AI Ready
            </span>
          </div>
          {isAuthenticated ? (
            <button
              type="button"
              className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-100 transition hover:border-emerald-400/25 hover:text-white"
              onClick={logout}
            >
              <span className="inline-flex items-center gap-2">
                <FiLogOut />
                Logout
              </span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/auth?tab=signin"
                className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-100 transition hover:border-emerald-400/25 hover:text-white"
              >
                <span className="inline-flex items-center gap-2">
                  <FiLogIn />
                  Sign in
                </span>
              </Link>
              <Link
                to="/auth?tab=signup"
                className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-2 text-xs font-medium text-emerald-100 transition hover:border-emerald-400/40 hover:bg-emerald-400/15"
              >
                <span className="inline-flex items-center gap-2">
                  <FiUserPlus />
                  Sign up
                </span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
