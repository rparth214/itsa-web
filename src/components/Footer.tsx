import { Leaf, Instagram, Linkedin, Github, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative border-t border-bio-500/15 pt-16 pb-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bio-500/40 to-transparent" />
      <div className="mx-auto max-w-7xl section-pad">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-bio-500/10 border border-bio-500/30">
                <Leaf className="h-5 w-5 text-bio-300" />
              </span>
              <span className="font-display text-sm font-600 text-cream">ITSA 2026</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/55">
              The Information Technology Student Association at Pimpri Chinchwad College of
              Engineering — where nature syncs with code.
            </p>
            <div className="mt-5 flex gap-3">
              <SocialLink href="#" label="Instagram" icon={Instagram} />
              <SocialLink href="#" label="LinkedIn" icon={Linkedin} />
              <SocialLink href="#" label="GitHub" icon={Github} />
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-bio-400">Explore</h4>
            <ul className="mt-4 space-y-2 text-sm text-cream/60">
              <li><a href="#about" className="hover:text-bio-300 transition-colors">About ITSA</a></li>
              <li><a href="#events" className="hover:text-bio-300 transition-colors">Events</a></li>
              <li><a href="#team" className="hover:text-bio-300 transition-colors">Team</a></li>
              <li><a href="#gallery" className="hover:text-bio-300 transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-bio-300 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Affiliations */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-bio-400">Affiliations</h4>
            <ul className="mt-4 space-y-2 text-sm text-cream/60">
              <li><a href="https://pccoepune.org" target="_blank" rel="noreferrer" className="hover:text-bio-300 transition-colors">PCCOE Official</a></li>
              <li><a href="https://pccoepune.org" target="_blank" rel="noreferrer" className="hover:text-bio-300 transition-colors">SPPU Accreditation</a></li>
              <li><span className="text-cream/40">NAAC Accredited · A Grade</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-bio-500/10 pt-6 sm:flex-row">
          <p className="text-xs text-cream/40">
            © 2026 ITSA · Pimpri Chinchwad College of Engineering. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-xs text-cream/40">
            Built with <Heart className="h-3 w-3 text-bio-400" /> by the ITSA Tech Team
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, label, icon: Icon }: { href: string; label: string; icon: typeof Instagram }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-xl glass text-cream/60 transition-all duration-300 hover:text-bio-300 hover:border-bio-400/50 touch-target"
    >
      <Icon className="h-4 w-4" />
    </a>
  );
}
