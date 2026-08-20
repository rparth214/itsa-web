import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays, Clock, ArrowRight, Flame } from 'lucide-react';
import { events, eventCategories, type EventCategory, type PraxisEvent } from '@/data/events';
import { useCountdown } from '@/hooks/useCountdown';
import EventModal from './EventModal';

type Filter = EventCategory | 'All';

const statusStyles: Record<string, string> = {
  Upcoming: 'bg-amber-400/10 text-amber-300 border-amber-400/30',
  'Registration Open': 'bg-bio-500/10 text-bio-300 border-bio-500/30',
  Closed: 'bg-rose-500/10 text-rose-300 border-rose-500/30',
};

function MiniCountdown({ target }: { target: string }) {
  const t = useCountdown(target);
  if (!t || t.done) return null;
  return (
    <div className="flex items-center gap-1.5 font-mono text-xs text-bio-300">
      <Clock className="h-3.5 w-3.5" />
      <span>
        {t.days}d {t.hours}h {t.minutes}m
      </span>
    </div>
  );
}

export default function Events() {
  const [filter, setFilter] = useState<Filter>('All');
  const [selected, setSelected] = useState<PraxisEvent | null>(null);

  const filtered = useMemo(
    () => (filter === 'All' ? events : events.filter((e) => e.category === filter)),
    [filter]
  );

  const filters: { label: Filter; icon: typeof CalendarDays }[] = [
    { label: 'All', icon: Flame },
    ...eventCategories.map((c) => ({ label: c.label, icon: c.icon })),
  ];

  return (
    <section id="events" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute top-1/4 left-0 h-96 w-96 rounded-full bg-bio-500/5 blur-[120px]" aria-hidden />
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
            <CalendarDays className="h-3.5 w-3.5" /> Events · ITSA 2026
          </span>
          <h2 className="font-display heading-lg font-600 text-cream">
            Fourteen events. <span className="text-gradient">One ecosystem.</span>
          </h2>
          <p className="mt-5 body-lg text-cream/65">
            Technical sprints, non-technical showdowns, hands-on workshops, and our flagship
            ITSA competitions — filter by track and dive into the details.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <div className="mt-10 flex flex-wrap gap-2">
          {filters.map((f) => {
            const active = filter === f.label;
            return (
              <button
                key={f.label}
                onClick={() => setFilter(f.label)}
                className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-500 transition-all duration-300 touch-target ${
                  active
                    ? 'bg-bio-500/15 text-bio-200 border border-bio-500/40'
                    : 'glass text-cream/70 hover:text-cream'
                }`}
              >
                <f.icon className="h-4 w-4" />
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Cards grid */}
        <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((event) => (
              <motion.article
                key={event.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelected(event)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl glass card-hover p-5"
              >
                {/* glow on hover */}
                <div className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full bg-bio-500/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-bio-500/10 border border-bio-500/25 transition-colors duration-300 group-hover:border-bio-400/50">
                    <event.icon className="h-5 w-5 text-bio-300" />
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-1 text-[10px] font-600 uppercase tracking-wider ${statusStyles[event.status]}`}
                  >
                    {event.status}
                  </span>
                </div>

                <h3 className="relative mt-4 font-display text-lg font-600 text-cream">
                  {event.title}
                </h3>
                <p className="relative mt-1.5 text-sm text-cream/55">{event.tagline}</p>

                <div className="relative mt-4 flex items-center justify-between">
                  {event.countdownTo ? (
                    <MiniCountdown target={event.countdownTo} />
                  ) : (
                    <span className="font-mono text-xs text-cream/40">{event.date}</span>
                  )}
                  <span className="inline-flex items-center gap-1 text-xs font-500 text-bio-400 transition-transform duration-300 group-hover:translate-x-1">
                    Details <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <EventModal event={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
