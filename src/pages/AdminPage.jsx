import { useEffect, useState } from 'react';
import { FiCheckCircle, FiClock, FiUser } from 'react-icons/fi';
import AnimatedButton from '../components/AnimatedButton';
import GlassCard from '../components/GlassCard';
import { useAuth } from '../context/AuthContext';
import { getAllUsers, updateUserApproval } from '../services/firebase';

function AdminPage() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingUid, setSavingUid] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadUsers() {
      setLoading(true);
      try {
        const data = await getAllUsers();
        setUsers(data);
      } catch (err) {
        setError(err.message || 'Unable to load users.');
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  const handleToggleApproval = async (uid, currentlyApproved) => {
    setSavingUid(uid);
    try {
      const updated = await updateUserApproval(uid, !currentlyApproved);
      setUsers((current) => current.map((item) => (item.uid === uid ? { ...item, approved: updated.approved } : item)));
    } catch (err) {
      setError(err.message || 'Unable to update user.');
    } finally {
      setSavingUid(null);
    }
  };

  return (
    <div className="space-y-6">
      <GlassCard className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-emerald-300/70">Admin control center</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Manage users & approvals</h2>
          <p className="mt-2 text-sm text-slate-400">Signed in as <span className="font-semibold text-white">{user?.email}</span></p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
          Approve new users to let them access the dashboard.
        </div>
      </GlassCard>

      {error ? (
        <GlassCard className="rounded-3xl border border-rose-400/20 bg-rose-400/10 p-5 text-sm text-rose-100">
          {error}
        </GlassCard>
      ) : null}

      {loading ? (
        <GlassCard className="min-h-[260px] flex items-center justify-center text-slate-300">Loading users…</GlassCard>
      ) : users.length === 0 ? (
        <GlassCard className="text-center text-slate-300">No users found yet.</GlassCard>
      ) : (
        <div className="grid gap-4">
          {users.map((item) => (
            <GlassCard key={item.uid} className="grid gap-4 p-5 md:grid-cols-[1fr_auto]">
              <div>
                <div className="mb-3 flex items-center gap-3 text-sm text-slate-400">
                  <FiUser />
                  <span>{item.email}</span>
                </div>
                <div className="text-lg font-semibold text-white">{item.displayName || 'Unnamed user'}</div>
                <div className="mt-2 flex flex-wrap gap-3 text-sm text-slate-300">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
                    <FiClock />
                    {item.createdAt ? new Date(item.createdAt.seconds * 1000).toLocaleString() : 'Joined recently'}
                  </span>
                  <span className={`inline-flex items-center gap-2 rounded-full px-3 py-2 ${item.approved ? 'bg-emerald-500/10 text-emerald-200 border border-emerald-400/20' : 'bg-amber-500/10 text-amber-200 border border-amber-400/20'}`}>
                    {item.approved ? 'Approved' : 'Pending approval'}
                  </span>
                  {item.isAdmin ? (
                    <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-2 text-cyan-200">
                      Admin
                    </span>
                  ) : null}
                </div>
              </div>
              <div className="flex items-center justify-end">
                <AnimatedButton
                  disabled={savingUid === item.uid}
                  onClick={() => handleToggleApproval(item.uid, item.approved)}
                  className="w-full justify-center"
                >
                  {item.approved ? 'Revoke approval' : 'Approve user'}
                </AnimatedButton>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminPage;
