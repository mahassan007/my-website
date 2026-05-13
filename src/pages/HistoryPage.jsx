import AnimatedButton from '../components/AnimatedButton';
import GlassCard from '../components/GlassCard';
import HistoryCard from '../components/HistoryCard';
import { useAppContext } from '../context/AppContext';

function HistoryPage() {
  const { history, clearHistory } = useAppContext();

  return (
    <div className="space-y-6">
      <GlassCard className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-emerald-300/70">Content memory</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Generation history</h2>
        </div>
        <AnimatedButton onClick={clearHistory}>Clear history</AnimatedButton>
      </GlassCard>

      {history.length === 0 ? (
        <GlassCard className="text-center">
          <p className="text-lg font-medium text-white">No generations saved yet.</p>
          <p className="mt-2 text-sm text-slate-400">Run your first prompt from the dashboard and your drafts will show up here.</p>
        </GlassCard>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {history.map((item, index) => (
            <HistoryCard key={`${item.createdAt}-${index}`} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

export default HistoryPage;
