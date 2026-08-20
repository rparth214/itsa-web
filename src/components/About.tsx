import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sprout, Cpu, Trophy, Users } from 'lucide-react';

const milestones = [
  { icon: Users, value: 1200, suffix: '+', label: 'IT Students' },
  { icon: Trophy, value: 14, suffix: '', label: 'Annual Events' },
  { icon: Cpu, value: 6, suffix: '', label: 'Hackathons Hosted' },
  { icon: Sprout, value: 35, suffix: '+', label: 'Department Achievements' },
];

const pillars = [
  {
    title: 'Roots — The Foundation',
    body: 'The IT Department at PCCOE grounds students in strong fundamentals, rigorous engineering practice, and a culture of curiosity that has grown for over a decade.',
    accent: 'from-bio-500/20 to-transparent',
  },
  {
    title: 'Trunk — Core Leadership',
    body: 'ITSA is the student-led council that channels that foundation into action — organising workshops, hackathons, and ITSA, our flagship annual fest.',
    accent: 'from-moss-400/20 to-transparent',
  },
  {
    title: 'Branches — Community Reach',
    body: 'Through mentorship, outreach, and industry partnerships, ITSA extends opportunities far beyond the campus and grows the next generation of engineers.',
    accent: 'from-bio-400/20 to-transparent',
  },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const duration = 1600;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl section-pad">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <span className="eyebrow mb-4">
            <Sprout className="h-3.5 w-3.5" /> About ITSA & Department
          </span>
          <h2 className="font-display heading-lg font-600 text-cream">
            Where <span className="text-gradient">nature syncs</span> with code.
          </h2>
          <p className="mt-5 body-lg text-cream/65">
            The Information Technology Student Association is the beating heart of the IT
            Department at Pimpri Chinchwad College of Engineering. We exist to turn curiosity into
            capability — through hands-on events, mentorship, and a year-round calendar that
            culminates in ITSA, our flagship tech fest.
          </p>
        </motion.div>

        {/* Milestone counters */}
        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {milestones.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="glass card-hover rounded-2xl p-5 sm:p-6"
            >
              <m.icon className="h-6 w-6 text-bio-400" />
              <div className="mt-4 font-display text-3xl font-700 text-cream sm:text-4xl">
                <Counter value={m.value} suffix={m.suffix} />
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-cream/50">
                {m.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Eco-tech pillars */}
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {pillars.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden rounded-2xl glass card-hover p-6"
            >
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${p.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                aria-hidden
              />
              <div className="relative">
                <span className="font-mono text-xs text-bio-400">0{i + 1}</span>
                <h3 className="mt-3 font-display text-lg font-600 text-cream">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/60">{p.body}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
