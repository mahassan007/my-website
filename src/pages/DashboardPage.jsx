import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import AiLoader from '../components/AiLoader';
import GlassCard from '../components/GlassCard';
import OutputViewer from '../components/OutputViewer';
import PromptEditor from '../components/PromptEditor';
import { useAppContext } from '../context/AppContext';
import { generateContent } from '../services/api';
import { languageOptions, nicheOptions, platformOptions, toneOptions, writingStyleOptions } from '../utils/constants';

const initialForm = {
  topic: '',
  niche: nicheOptions[0],
  language: languageOptions[0],
  tone: toneOptions[0],
  platform: platformOptions[0],
  style: writingStyleOptions[0],
  uploadedImage: '',
  continueThread: false,
  nicheOptions,
  languageOptions,
  toneOptions,
  platformOptions,
  writingStyleOptions,
};

function DashboardPage() {
  const { saveGeneration, history } = useAppContext();
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState(null);

  const analytics = useMemo(
    () =>
      [
        { name: 'Mon', content: 3 },
        { name: 'Tue', content: 5 },
        { name: 'Wed', content: 4 },
        { name: 'Thu', content: 7 },
        { name: 'Fri', content: 6 },
        { name: 'Sat', content: 8 },
        { name: 'Sun', content: 5 },
      ],
    [],
  );

  const handleGenerate = async () => {
    try {
      setLoading(true);
      const payload = {
        ...form,
        previousContent: form.continueThread ? history[0]?.content || '' : '',
      };
      const result = await generateContent(payload);
      const record = {
        ...result,
        topic: form.topic,
        niche: form.niche,
        language: form.language,
        platform: form.platform,
        createdAt: new Date().toLocaleString(),
      };
      setOutput(record);
      saveGeneration(record);
      toast.success('Content generated.');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Generation failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <PromptEditor form={form} setForm={setForm} onGenerate={handleGenerate} loading={loading} />
        </motion.div>
        <div className="space-y-6">
          <GlassCard className="animated-border">
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/70">Performance pulse</p>
            <h3 className="mt-2 text-xl font-semibold text-white">Weekly output momentum</h3>
            <div className="mt-6 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analytics}>
                  <defs>
                    <linearGradient id="contentGradient" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#22c55e" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="#06b6d4" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(148,163,184,0.1)" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Area type="monotone" dataKey="content" stroke="#67e8f9" fill="url(#contentGradient)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
          <GlassCard>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ['History saved', `${history.length}`],
                ['Languages', '3'],
                ['Visual mode', 'Cinematic'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-400">{label}</p>
                  <p className="mt-3 text-2xl font-semibold text-white">{value}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </section>

      {loading ? <AiLoader /> : <OutputViewer output={output} onRegenerate={handleGenerate} />}
    </div>
  );
}

export default DashboardPage;
