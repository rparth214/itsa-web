import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Orbit, Grid3x3 } from 'lucide-react';
import RotatingTreeTeam from './RotatingTreeTeam';

export default function Team() {
  const [view, setView] = useState<'tree' | 'grid'>('tree');

  return (
    <section id="team" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute top-0 right-1/4 h-96 w-96 rounded-full bg-moss-400/5 blur-[120px]" aria-hidden />
      <div className="mx-auto max-w-7xl section-pad">
        {/* Heading + toggle */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <span className="eyebrow mb-4">
              <Users className="h-3.5 w-3.5" /> The Team
            </span>
            <h2 className="font-display heading-lg font-600 text-cream">
              A <span className="text-gradient">living tree</span> of makers.
            </h2>
            <p className="mt-5 body-lg text-cream/65">
              Roots in the department, a trunk of core leadership, and branches of coordinators —
              the ITSA council orbits around a shared mission. Hover any node to pause the orbit.
            </p>
          </div>

          {/* View toggle */}
          <div className="inline-flex items-center gap-1 rounded-full glass p-1">
            <button
              onClick={() => setView('tree')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-500 transition-all duration-300 ${
                view === 'tree' ? 'bg-bio-500/15 text-bio-200' : 'text-cream/60'
              }`}
            >
              <Orbit className="h-4 w-4" />
              Tree
            </button>
            <button
              onClick={() => setView('grid')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-500 transition-all duration-300 ${
                view === 'grid' ? 'bg-bio-500/15 text-bio-200' : 'text-cream/60'
              }`}
            >
              <Grid3x3 className="h-4 w-4" />
              Grid
            </button>
          </div>
        </motion.div>

        {/* Tree / Grid */}
        <motion.div
          key={view}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mt-12"
        >
          <RotatingTreeTeam view={view} />
        </motion.div>
      </div>
    </section>
  );
}
