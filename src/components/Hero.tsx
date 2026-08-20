import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Users, Calendar, Leaf, Sparkles } from 'lucide-react';
import ParticleField from './ParticleField';

export default function Hero() {
  const navigate = useNavigate();
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-28 pb-16"
    >
      {/* Ambient layers */}
      <div className="pointer-events-none absolute inset-0 grid-pattern" aria-hidden />
      <ParticleField className="opacity-70" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-bio-500/10 blur-[120px]" aria-hidden />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[30rem] w-[30rem] rounded-full bg-moss-400/8 blur-[100px]" aria-hidden />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center section-pad">
        {/* Eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="eyebrow mb-6 rounded-full border border-bio-500/25 bg-bio-500/5 px-4 py-2 backdrop-blur-sm"
        >
          <Sparkles className="h-3.5 w-3.5" />
          PCCOE · Information Technology Student Association
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display heading-xl font-700 text-cream"
        >
          <span className="text-gradient-soft">ITSA 2026</span>
          <span className="mt-3 block text-cream/90">Echoes of Nature,</span>
          <span className="block text-gradient">Power of Technology</span>
        </motion.h1>

        {/* Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 max-w-2xl body-lg text-cream/65"
        >
          The annual tech fest of the IT Department at Pimpri Chinchwad College of Engineering —
          where sustainable greenery meets high-tech software engineering. Build, compete, and grow
          with the next generation of engineers.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:gap-4"
        >
          <button onClick={() => navigate('/events')} className="btn-primary touch-target">
            Explore Events
            <ArrowRight className="h-4 w-4" />
          </button>
          <button onClick={() => navigate('/team')} className="btn-ghost touch-target">
            <Users className="h-4 w-4" />
            Meet the Team
          </button>
          <button onClick={() => navigate('/contact')} className="btn-ghost touch-target">
            <Calendar className="h-4 w-4" />
            Register for ITSA
          </button>
        </motion.div>

        {/* Stat strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid w-full max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-bio-500/15 bg-bio-500/5 sm:grid-cols-4"
        >
          {[
            { label: 'Events', value: '14+' },
            { label: 'Prize Pool', value: '₹2L+' },
            { label: 'Participants', value: '1.5K+' },
            { label: 'Years', value: 'VIII' },
          ].map((s) => (
            <div key={s.label} className="bg-obsidian-900/40 px-4 py-5 backdrop-blur-sm">
              <div className="font-display text-2xl font-600 text-bio-300">{s.value}</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-cream/50">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-12 flex items-center gap-2 text-cream/40"
        >
          <Leaf className="h-4 w-4 animate-float text-bio-400" />
          <span className="font-mono text-xs uppercase tracking-[0.3em]">Scroll to explore</span>
        </motion.div>
      </div>
    </section>
  );
}
