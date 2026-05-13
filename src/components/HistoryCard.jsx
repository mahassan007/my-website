import { FiClock } from 'react-icons/fi';
import GlassCard from './GlassCard';

function HistoryCard({ item }) {
  return (
    <GlassCard className="space-y-3">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-white">{item.topic}</h3>
          <p className="mt-1 text-sm text-slate-400">
            {item.niche} • {item.platform} • {item.language}
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
          <FiClock />
          {item.createdAt}
        </div>
      </div>
      <p className="line-clamp-4 whitespace-pre-line text-sm leading-6 text-slate-200">{item.content}</p>
    </GlassCard>
  );
}

export default HistoryCard;
