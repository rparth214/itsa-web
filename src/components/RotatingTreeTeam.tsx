import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Linkedin, Github, Instagram, Leaf, Grid3x3, Orbit } from 'lucide-react';
import { team, type TeamMember } from '@/data/team';

interface RotatingTreeTeamProps {
  view: 'tree' | 'grid';
}

const orbitConfig = [
  { radius: 0, speed: 0, tilt: 0 }, // trunk
  { radius: 150, speed: 0.12, tilt: 8 }, // inner ring
  { radius: 240, speed: 0.08, tilt: 14 }, // outer ring
];

export default function RotatingTreeTeam({ view }: RotatingTreeTeamProps) {
  if (view === 'grid') return <TeamGrid />;

  return <Tree3D />;
}

/* ----------------------------- 3D Tree ----------------------------- */

function Tree3D() {
  const [angle, setAngle] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const rafRef = useRef(0);
  const lastRef = useRef(0);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    if (isMobile) return; // mobile uses carousel
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    lastRef.current = performance.now();
    const loop = (now: number) => {
      const dt = (now - lastRef.current) / 1000;
      lastRef.current = now;
      if (!paused) {
        setAngle((a) => a + dt * 8); // deg/sec
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [paused, isMobile]);

  if (isMobile) return <MobileCarousel />;

  const trunk = team.filter((m) => m.orbit === 0);
  const inner = team.filter((m) => m.orbit === 1);
  const outer = team.filter((m) => m.orbit === 2);

  const renderOrbit = (members: TeamMember[], orbitIndex: number) => {
    const cfg = orbitConfig[orbitIndex];
    if (cfg.radius === 0) return null;
    return members.map((m, i) => {
      const slice = (Math.PI * 2) / members.length;
      const a = (angle * cfg.speed + i * slice) * (Math.PI / 180);
      const x = Math.cos(a) * cfg.radius;
      const z = Math.sin(a) * cfg.radius;
      const scale = (z + cfg.radius) / (cfg.radius * 2); // 0..1, closer = bigger
      const opacity = 0.35 + scale * 0.65;
      const isHovered = hovered === m.id;
      return (
        <div
          key={m.id}
          className="absolute left-1/2 top-1/2"
          style={{
            transform: `translate3d(${x}px, 0, ${z}px) translate(-50%, -50%) scale(${isHovered ? 1.15 : 0.7 + scale * 0.4})`,
            opacity: isHovered ? 1 : opacity,
            zIndex: Math.round(z + 500),
            transition: 'transform 0.3s cubic-bezier(0.16,1,0.3,1), opacity 0.3s ease',
            willChange: 'transform, opacity',
          }}
          onMouseEnter={() => {
            setHovered(m.id);
            setPaused(true);
          }}
          onMouseLeave={() => {
            setHovered(null);
            setPaused(false);
          }}
        >
          <MemberNode member={m} compact={scale < 0.5} highlighted={isHovered} />
        </div>
      );
    });
  };

  return (
    <div className="relative mx-auto flex max-w-4xl flex-col items-center">
      <div className="relative h-[560px] w-full perspective-1000">
        {/* Orbit rings (visual guides) */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="rounded-full border border-bio-500/10" style={{ width: 300, height: 300 }} />
        </div>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="rounded-full border border-bio-500/8" style={{ width: 480, height: 480 }} />
        </div>

        {/* Central tree */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <CentralTree />
        </div>

        {/* Trunk members */}
        {trunk.map((m) => (
          <div
            key={m.id}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ zIndex: 600 }}
            onMouseEnter={() => setHovered(m.id)}
            onMouseLeave={() => setHovered(null)}
          >
            <MemberNode member={m} highlighted={hovered === m.id} compact={false} />
          </div>
        ))}

        {/* Orbiting members */}
        <div className="absolute inset-0 preserve-3d">
          {renderOrbit(inner, 1)}
          {renderOrbit(outer, 2)}
        </div>
      </div>

      {/* Hovered member detail */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.3 }}
            className="mt-4 max-w-md text-center"
          >
            <DetailCard member={team.find((m) => m.id === hovered)!} />
          </motion.div>
        )}
      </AnimatePresence>

      <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-cream/40">
        Hover a node to pause · drag-free orbit
      </p>
    </div>
  );
}

function CentralTree() {
  return (
    <div className="relative grid h-28 w-28 place-items-center">
      <div className="absolute inset-0 rounded-full bg-bio-500/20 blur-2xl animate-pulseGlow" />
      <svg viewBox="0 0 100 120" className="relative h-24 w-24 drop-shadow-[0_0_12px_rgba(16,185,129,0.5)]">
        {/* trunk */}
        <path d="M50 10 L50 70 M50 40 L35 55 M50 40 L65 55 M50 55 L30 75 M50 55 L70 75 M50 70 L40 95 M50 70 L60 95"
          stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.9" />
        {/* leaves */}
        <circle cx="50" cy="10" r="6" fill="#6EE7B7" />
        <circle cx="35" cy="55" r="4" fill="#10B981" />
        <circle cx="65" cy="55" r="4" fill="#10B981" />
        <circle cx="30" cy="75" r="5" fill="#34D399" />
        <circle cx="70" cy="75" r="5" fill="#34D399" />
        <circle cx="40" cy="95" r="3" fill="#22C55E" />
        <circle cx="60" cy="95" r="3" fill="#22C55E" />
        {/* roots */}
        <path d="M50 70 L45 100 M50 70 L55 100 M50 70 L50 105" stroke="#059669" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      </svg>
    </div>
  );
}

function MemberNode({
  member,
  compact,
  highlighted,
}: {
  member: TeamMember;
  compact: boolean;
  highlighted?: boolean;
}) {
  return (
    <div
      className={`group relative flex flex-col items-center rounded-2xl border px-3 py-2.5 backdrop-blur-md transition-all duration-300 ${
        highlighted
          ? 'border-bio-400/60 bg-bio-500/15 shadow-glow'
          : 'border-bio-500/20 bg-obsidian-900/70'
      } ${compact ? 'w-24' : 'w-32'}`}
      style={{ willChange: 'transform' }}
    >
      <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-bio-400/30 to-moss-400/10 border border-bio-500/30">
        {member.photo ? (
          <img src={member.photo} alt={member.name} className="h-full w-full rounded-full object-cover" loading="lazy" />
        ) : (
          <span className="font-display text-sm font-600 text-bio-200">
            {member.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
          </span>
        )}
      </div>
      <div className="mt-1.5 text-center">
        <div className="truncate text-xs font-600 text-cream">{member.name}</div>
        <div className="truncate text-[10px] text-bio-400">{member.role}</div>
      </div>
    </div>
  );
}

function DetailCard({ member }: { member: TeamMember }) {
  return (
    <div className="glass rounded-2xl px-5 py-4">
      <div className="font-display text-base font-600 text-cream">{member.name}</div>
      <div className="font-mono text-xs uppercase tracking-wider text-bio-400">{member.role}</div>
      <p className="mt-2 text-sm text-cream/65">{member.bio}</p>
      {member.socials && (
        <div className="mt-3 flex justify-center gap-3">
          {member.socials.linkedin && (
            <a href={member.socials.linkedin} className="text-cream/50 hover:text-bio-300" aria-label="LinkedIn">
              <Linkedin className="h-4 w-4" />
            </a>
          )}
          {member.socials.github && (
            <a href={member.socials.github} className="text-cream/50 hover:text-bio-300" aria-label="GitHub">
              <Github className="h-4 w-4" />
            </a>
          )}
          {member.socials.instagram && (
            <a href={member.socials.instagram} className="text-cream/50 hover:text-bio-300" aria-label="Instagram">
              <Instagram className="h-4 w-4" />
            </a>
          )}
        </div>
      )}
    </div>
  );
}

/* --------------------------- Mobile carousel --------------------------- */

function MobileCarousel() {
  const [index, setIndex] = useState(0);
  const touchStart = useRef(0);

  const next = () => setIndex((i) => (i + 1) % team.length);
  const prev = () => setIndex((i) => (i - 1 + team.length) % team.length);

  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div
        className="relative overflow-hidden rounded-3xl"
        onTouchStart={(e) => (touchStart.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const diff = e.changedTouches[0].clientX - touchStart.current;
          if (Math.abs(diff) > 40) diff > 0 ? prev() : next();
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={team[index].id}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <MobileCard member={team[index]} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* dots */}
      <div className="mt-5 flex items-center justify-center gap-1.5">
        {team.map((m, i) => (
          <button
            key={m.id}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? 'w-6 bg-bio-400' : 'w-1.5 bg-cream/20'
            }`}
            aria-label={`Go to ${m.name}`}
          />
        ))}
      </div>
    </div>
  );
}

function MobileCard({ member }: { member: TeamMember }) {
  return (
    <div className="glass rounded-3xl p-6 text-center">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-bio-400/30 to-moss-400/10 border border-bio-500/30">
        {member.photo ? (
          <img src={member.photo} alt={member.name} className="h-full w-full rounded-full object-cover" />
        ) : (
          <span className="font-display text-lg font-600 text-bio-200">
            {member.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
          </span>
        )}
      </div>
      <div className="mt-4 font-display text-lg font-600 text-cream">{member.name}</div>
      <div className="font-mono text-xs uppercase tracking-wider text-bio-400">{member.role}</div>
      <p className="mt-3 text-sm text-cream/65">{member.bio}</p>
      {member.socials && (
        <div className="mt-4 flex justify-center gap-4">
          {member.socials.linkedin && (
            <a href={member.socials.linkedin} className="text-cream/50 hover:text-bio-300" aria-label="LinkedIn">
              <Linkedin className="h-4 w-4" />
            </a>
          )}
          {member.socials.github && (
            <a href={member.socials.github} className="text-cream/50 hover:text-bio-300" aria-label="GitHub">
              <Github className="h-4 w-4" />
            </a>
          )}
          {member.socials.instagram && (
            <a href={member.socials.instagram} className="text-cream/50 hover:text-bio-300" aria-label="Instagram">
              <Instagram className="h-4 w-4" />
            </a>
          )}
        </div>
      )}
    </div>
  );
}

/* ----------------------------- Grid view ----------------------------- */

function TeamGrid() {
  const sorted = [...team].sort((a, b) => a.orbit - b.orbit);
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {sorted.map((m, i) => (
        <motion.div
          key={m.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: i * 0.05 }}
          className="glass card-hover rounded-2xl p-5"
        >
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-bio-400/30 to-moss-400/10 border border-bio-500/30">
              {m.photo ? (
                <img src={m.photo} alt={m.name} className="h-full w-full rounded-full object-cover" loading="lazy" />
              ) : (
                <span className="font-display text-sm font-600 text-bio-200">
                  {m.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                </span>
              )}
            </div>
            <div className="min-w-0">
              <div className="truncate font-display text-sm font-600 text-cream">{m.name}</div>
              <div className="truncate text-xs text-bio-400">{m.role}</div>
            </div>
          </div>
          <p className="mt-3 text-sm text-cream/60">{m.bio}</p>
        </motion.div>
      ))}
    </div>
  );
}
