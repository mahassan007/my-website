import { FiCheckCircle, FiClock, FiGrid, FiHome, FiSettings } from 'react-icons/fi';
import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import { useAuth } from '../context/AuthContext';

function Sidebar() {
  const { isAdmin } = useAuth();

  const links = [
    { to: '/', label: 'Home', icon: FiHome },
    { to: '/dashboard', label: 'Dashboard', icon: FiGrid },
    { to: '/history', label: 'History', icon: FiClock },
    { to: '/settings', label: 'Settings', icon: FiSettings },
  ];

  if (isAdmin) {
    links.push({ to: '/admin', label: 'Admin', icon: FiCheckCircle });
  }

  return (
    <aside className="glass-panel hidden w-72 flex-col rounded-r-3xl border-l-0 p-6 lg:flex">
      <div className="mb-10">
        <div className="mb-4 inline-flex rounded-2xl border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-emerald-200">
          Quantum Suite
        </div>
        <h2 className="text-2xl font-semibold text-white">Content Generator AI</h2>
        <p className="mt-2 text-sm text-slate-300">One workspace for posts, blogs, prompts, and AI visuals.</p>
      </div>
      <nav className="space-y-2">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition',
                isActive
                  ? 'border border-emerald-400/25 bg-emerald-400/12 text-white'
                  : 'border border-transparent text-slate-300 hover:border-white/10 hover:bg-white/5',
              )
            }
          >
            <Icon className="text-base" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
