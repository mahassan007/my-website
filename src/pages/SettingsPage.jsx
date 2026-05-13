import GlassCard from '../components/GlassCard';

function SettingsPage() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
      <GlassCard className="space-y-5">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/70">Provider settings</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Server-side AI configuration</h2>
        </div>
        <div className="rounded-3xl border border-emerald-400/15 bg-emerald-400/8 p-5 text-sm leading-7 text-slate-200">
          Content generation now runs through Groq or Gemini on the backend, and the app now returns an image prompt instead of generating the image itself.
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Groq</p>
            <p className="mt-2 text-base font-semibold text-white">Configured on server</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Gemini</p>
            <p className="mt-2 text-base font-semibold text-white">Text fallback ready</p>
          </div>
        </div>
      </GlassCard>

      <GlassCard className="space-y-4">
        <p className="text-xs uppercase tracking-[0.35em] text-emerald-300/70">How it works</p>
        <ul className="space-y-3 text-sm leading-7 text-slate-300">
          <li>Groq or Gemini generates the core content, CTA, hashtags, and visual prompt.</li>
          <li>The app gives you a cinematic image prompt that you can paste into Nano or any image generator.</li>
          <li>Only generation history stays in browser localStorage.</li>
        </ul>
      </GlassCard>
    </div>
  );
}

export default SettingsPage;
