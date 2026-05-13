import { FiCopy, FiDownload, FiRefreshCw } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useTypewriter } from '../hooks/useTypewriter';
import AnimatedButton from './AnimatedButton';
import GlassCard from './GlassCard';

function fallbackCopyText(value) {
  const textarea = document.createElement('textarea');
  textarea.value = value;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

function downloadText(filename, content) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function OutputViewer({ output, onRegenerate }) {
  const typedContent = useTypewriter(output?.content || '');

  if (!output) {
    return (
      <GlassCard className="flex min-h-[420px] items-center justify-center text-center">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/70">Output stream</p>
          <h3 className="mt-3 text-2xl font-semibold text-white">Your generated content will appear here</h3>
          <p className="mt-3 max-w-md text-sm text-slate-400">Posts, hashtags, visual prompts, and AI-generated imagery arrive in one polished response workspace.</p>
        </div>
      </GlassCard>
    );
  }

  const handleCopy = async (value, label) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        fallbackCopyText(value);
      }
      toast.success(`${label} copied.`);
    } catch (_error) {
      try {
        fallbackCopyText(value);
        toast.success(`${label} copied.`);
      } catch {
        toast.error(`Unable to copy ${label.toLowerCase()}.`);
      }
    }
  };

  return (
    <div className="space-y-5">
      <GlassCard className="animated-border space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-emerald-300/70">Main content</p>
            <h3 className="mt-1 text-xl font-semibold text-white">{output.platform} draft</h3>
          </div>
          <div className="flex gap-2">
            <AnimatedButton className="px-3 py-2 text-xs" onClick={() => handleCopy(output.content, 'Content')}>
              <FiCopy className="mr-2 inline-flex" />
              Copy
            </AnimatedButton>
            <AnimatedButton className="px-3 py-2 text-xs" onClick={() => downloadText('content.txt', output.content)}>
              <FiDownload className="mr-2 inline-flex" />
              Download
            </AnimatedButton>
            <AnimatedButton className="px-3 py-2 text-xs" onClick={onRegenerate}>
              <FiRefreshCw className="mr-2 inline-flex" />
              Regenerate
            </AnimatedButton>
          </div>
        </div>
        <p className="whitespace-pre-line text-sm leading-7 text-slate-100">{typedContent}</p>
      </GlassCard>

      <div className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-semibold text-white">Hashtags + CTA</h4>
            <button className="text-sm text-cyan-200" onClick={() => handleCopy(`${output.hashtags}\n\n${output.cta}`, 'Hashtags and CTA')}>
              Copy bundle
            </button>
          </div>
          <p className="whitespace-pre-line text-sm text-slate-200">{output.hashtags}</p>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
            <span className="mb-2 block text-xs uppercase tracking-[0.35em] text-emerald-300/70">CTA</span>
            {output.cta}
          </div>
          <div className="rounded-2xl border border-cyan-400/15 bg-cyan-400/5 p-4 text-sm text-slate-200">
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="block text-xs uppercase tracking-[0.35em] text-cyan-300/70">Cinematic image prompt</span>
              <button
                type="button"
                className="text-sm text-cyan-200"
                onClick={() => handleCopy(output.imagePrompt, 'Image prompt')}
              >
                Copy prompt
              </button>
            </div>
            {output.imagePrompt}
          </div>
        </GlassCard>
        <GlassCard className="space-y-4">
          <p className="text-xs uppercase tracking-[0.35em] text-emerald-300/70">Image workflow</p>
          <h4 className="text-lg font-semibold text-white">Prompt ready for Nano</h4>
          <p className="text-sm leading-7 text-slate-300">
            App ab image generate nahi karegi. Yeh aapko polished visual prompt degi jo aap Nano ya kisi bhi image tool mein paste kar sakte hain.
          </p>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
            Best result ke liye is prompt ko directly image tool mein paste karein aur zaroorat ho to style ya aspect ratio add karein.
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

export default OutputViewer;
