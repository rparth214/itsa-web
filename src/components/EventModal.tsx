import { motion, AnimatePresence } from 'framer-motion';
import { X, Trophy, Calendar, MapPin, Users, ExternalLink, CheckCircle2 } from 'lucide-react';
import type { PraxisEvent } from '@/data/events';

interface EventModalProps {
  event: PraxisEvent | null;
  onClose: () => void;
}

export default function EventModal({ event, onClose }: EventModalProps) {
  return (
    <AnimatePresence>
      {event && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[60] flex items-end justify-center bg-obsidian-950/80 backdrop-blur-md sm:items-center"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${event.title} details`}
        >
          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl glass-strong p-6 sm:p-8"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-xl glass touch-target"
              aria-label="Close"
            >
              <X className="h-5 w-5 text-cream" />
            </button>

            <div className="flex items-start gap-4 pr-12">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-bio-500/10 border border-bio-500/30">
                <event.icon className="h-6 w-6 text-bio-300" />
              </span>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bio-400">
                  {event.category}
                </span>
                <h3 className="mt-1 font-display text-2xl font-600 text-cream">{event.title}</h3>
                <p className="mt-1 text-sm text-cream/60">{event.tagline}</p>
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-cream/75">{event.description}</p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <InfoRow icon={Calendar} label="Date" value={event.date} />
              <InfoRow icon={MapPin} label="Venue" value={event.venue} />
              <InfoRow icon={Users} label="Team Size" value={event.teamSize} />
              <InfoRow icon={Trophy} label="Prize" value={event.prize} />
            </div>

            <div className="mt-6">
              <h4 className="font-display text-sm font-600 uppercase tracking-wider text-bio-300">
                Rules & Format
              </h4>
              <ul className="mt-3 space-y-2">
                {event.rules.map((rule, i) => (
                  <li key={i} className="flex gap-3 text-sm text-cream/70">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-bio-500" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={event.registrationUrl}
                className="btn-primary touch-target flex-1"
                aria-disabled={event.status === 'Closed'}
              >
                {event.status === 'Closed' ? 'Registration Closed' : 'Register Now'}
                {event.status !== 'Closed' && <ExternalLink className="h-4 w-4" />}
              </a>
              <button onClick={onClose} className="btn-ghost touch-target sm:flex-none">
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Calendar;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-bio-500/15 bg-bio-500/5 px-4 py-3">
      <Icon className="h-4 w-4 shrink-0 text-bio-400" />
      <div className="min-w-0">
        <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-cream/40">{label}</div>
        <div className="truncate text-sm font-500 text-cream/90">{value}</div>
      </div>
    </div>
  );
}
