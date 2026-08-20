import { motion } from 'framer-motion';
import { GraduationCap, Award, ShieldCheck } from 'lucide-react';
import { faculty } from '@/data/faculty';

const roleIcon: Record<string, typeof GraduationCap> = {
  HOD: GraduationCap,
  'Faculty Coordinator': Award,
  'Institutional Advisor': ShieldCheck,
  Patron: ShieldCheck,
};

export default function Faculty() {
  return (
    <section id="faculty" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl section-pad">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <span className="eyebrow mb-4">
            <GraduationCap className="h-3.5 w-3.5" /> Faculty & Advisory Board
          </span>
          <h2 className="font-display heading-lg font-600 text-cream">
            Guidance that <span className="text-gradient">grounds</span> us.
          </h2>
          <p className="mt-5 body-lg text-cream/65">
            The faculty coordinators and institutional advisors who mentor the council and ensure
            ITSA stays rooted in academic excellence.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {faculty.map((m, i) => {
            const Icon = roleIcon[m.role] ?? GraduationCap;
            return (
              <motion.article
                key={m.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group relative overflow-hidden rounded-2xl glass card-hover p-6"
              >
                <div className="pointer-events-none absolute -top-16 -right-16 h-32 w-32 rounded-full bg-bio-500/8 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-bio-500/10 border border-bio-500/25">
                    <Icon className="h-6 w-6 text-bio-300" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-600 text-cream">{m.name}</h3>
                    <p className="mt-0.5 text-xs text-bio-400">{m.role}</p>
                    <p className="mt-2 text-xs text-cream/50">{m.designation}</p>
                  </div>
                </div>
                <p className="relative mt-4 text-sm leading-relaxed text-cream/60">{m.bio}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
