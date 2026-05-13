import { FiImage, FiRefreshCw } from 'react-icons/fi';
import { promptTemplates } from '../utils/constants';
import AnimatedButton from './AnimatedButton';
import GlassCard from './GlassCard';

function PromptEditor({ form, setForm, onGenerate, loading }) {
  const updateField = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  return (
    <GlassCard className="animated-border space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-emerald-300/70">Creative brief</p>
          <h3 className="mt-1 text-xl font-semibold text-white">Generate for any niche</h3>
        </div>
        <AnimatedButton
          type="button"
          className="px-3 py-2 text-xs"
          onClick={() => setForm((current) => ({ ...current, topic: '', uploadedImage: '' }))}
        >
          <FiRefreshCw className="mr-2 inline-flex" />
          Reset
        </AnimatedButton>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="md:col-span-2">
          <span className="mb-2 block text-sm text-slate-300">Topic</span>
          <textarea
            value={form.topic}
            onChange={(event) => updateField('topic', event.target.value)}
            rows={4}
            className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400/35"
            placeholder="Describe the content you want. Example: A premium LinkedIn post about AI automation for ecommerce founders."
          />
        </label>

        {[
          ['niche', 'Niche', form.nicheOptions],
          ['language', 'Language', form.languageOptions],
          ['tone', 'Tone', form.toneOptions],
          ['platform', 'Platform', form.platformOptions],
          ['style', 'Writing Style', form.writingStyleOptions],
        ].map(([key, label, options]) => (
          <label key={key}>
            <span className="mb-2 block text-sm text-slate-300">{label}</span>
            <select
              value={form[key]}
              onChange={(event) => updateField(key, event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/35"
            >
              {options.map((option) => (
                <option key={option} value={option} className="bg-slate-950">
                  {option}
                </option>
              ))}
            </select>
          </label>
        ))}

        <label className="md:col-span-2">
          <span className="mb-2 block text-sm text-slate-300">Upload inspiration image</span>
          <label className="flex cursor-pointer items-center justify-center rounded-2xl border border-dashed border-cyan-400/25 bg-cyan-400/5 px-4 py-5 text-sm text-cyan-100">
            <FiImage className="mr-2" />
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onloadend = () => updateField('uploadedImage', reader.result);
                reader.readAsDataURL(file);
              }}
            />
            {form.uploadedImage ? 'Image ready for inspiration' : 'Choose an image'}
          </label>
        </label>

        <label className="md:col-span-2 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
          <input
            type="checkbox"
            checked={form.continueThread}
            onChange={(event) => updateField('continueThread', event.target.checked)}
            className="h-4 w-4 rounded border-white/10 bg-black/30"
          />
          <span className="text-sm text-slate-200">Continue previous content context</span>
        </label>
      </div>

      <div className="flex flex-wrap gap-3">
        {promptTemplates.map((template) => (
          <button
            key={template.label}
            type="button"
            className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300 transition hover:border-emerald-400/25 hover:text-white"
            onClick={() => updateField('topic', template.topic)}
          >
            {template.label}
          </button>
        ))}
      </div>

      <AnimatedButton onClick={onGenerate} disabled={loading || !form.topic.trim()} className="w-full justify-center">
        {loading ? 'Generating...' : 'Generate Content'}
      </AnimatedButton>
    </GlassCard>
  );
}

export default PromptEditor;
