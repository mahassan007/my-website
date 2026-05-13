import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiLayers, FiLogIn, FiUserPlus, FiZap } from 'react-icons/fi';
import AnimatedButton from '../components/AnimatedButton';
import GlassCard from '../components/GlassCard';

const features = [
  { title: 'Universal generation', description: 'Posts, blogs, prompts, captions, and educational content across any niche.', icon: FiLayers },
  { title: 'Fast AI pipeline', description: 'Groq powers fast structured generation for content, prompts, and polished output.', icon: FiZap },
  { title: 'Prompt-first workflow', description: 'Generate polished cinematic image prompts that are ready to paste into Nano or any image tool.', icon: FiUserPlus },
];

function LandingPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute left-1/2 top-16 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-400/15 blur-[140px]" />
      <div className="absolute right-10 top-40 h-64 w-64 rounded-full bg-emerald-400/15 blur-[140px]" />

      <section className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-center justify-end gap-3">
          <Link
            to="/auth?tab=signin"
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-emerald-400/25 hover:text-white"
          >
            <FiLogIn className="mr-2 inline-flex" />
            Sign in
          </Link>
          <Link to="/auth?tab=signup">
            <AnimatedButton className="rounded-full px-5 py-2.5 text-sm">
              <FiUserPlus className="mr-2 inline-flex" />
              Sign up
            </AnimatedButton>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl"
        >
          <p className="mb-5 inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-emerald-200">
            Premium AI SaaS Workspace
          </p>
          <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
            Create AI-Powered Content in Seconds
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Generate stunning content, captions, blogs, and ready-to-use visual prompts for any niche.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/dashboard">
              <AnimatedButton className="px-6 py-4 text-base">
                Launch dashboard
                <FiArrowRight className="ml-2 inline-flex" />
              </AnimatedButton>
            </Link>
            <a href="#features" className="rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-sm text-slate-200 transition hover:border-cyan-300/30 hover:text-white">
              Explore features
            </a>
            <Link to="/auth?tab=signup" className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-6 py-4 text-sm text-emerald-100 transition hover:border-cyan-300/40 hover:bg-cyan-400/15">
              Create free account
            </Link>
          </div>
        </motion.div>

        <div className="mt-16 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <GlassCard className="animated-border overflow-hidden p-0">
            <div className="border-b border-white/5 px-6 py-4">
              <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/70">Live preview</p>
            </div>
            <div className="grid gap-6 p-6 md:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
                <p className="text-xs uppercase tracking-[0.35em] text-emerald-300/70">Prompt stack</p>
                <p className="mt-4 text-sm leading-7 text-slate-300">Niche-aware generation, multilingual output, cinematic image prompts, and reusable templates in one production flow.</p>
              </div>
              <div className="rounded-3xl border border-cyan-400/15 bg-cyan-400/5 p-5">
                <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/70">Auth ready</p>
                <div className="mt-4 rounded-3xl border border-white/10 bg-black/25 p-6 text-sm leading-7 text-slate-300">
                  Add users to your workflow with dedicated sign in and sign up entry points from the homepage.
                </div>
              </div>
            </div>
          </GlassCard>

          <div className="space-y-6" id="features">
            {features.map(({ title, description, icon: Icon }) => (
              <GlassCard key={title} className="animated-border">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-3 text-emerald-200">
                    <Icon />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-300">{description}</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
