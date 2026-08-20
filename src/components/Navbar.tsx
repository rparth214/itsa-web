import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Leaf } from 'lucide-react';
import { NAV_LINKS } from '@/data/nav';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const activePath = location.pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // close drawer + scroll to top on route change
  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleNav = (path: string) => {
    setOpen(false);
    navigate(path);
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-3"
      >
        <nav
          className={`mx-auto mt-3 flex items-center justify-between rounded-2xl transition-all duration-500 ${
            scrolled ? 'glass-strong py-3 px-4 sm:px-6 max-w-6xl' : 'bg-transparent py-4 px-4 sm:px-6 max-w-7xl'
          }`}
        >
          {/* Brand */}
          <button
            onClick={() => handleNav('/')}
            className="flex items-center gap-2.5 touch-target"
            aria-label="ITSA home"
          >
            <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-bio-400/20 to-moss-400/10 border border-bio-500/30">
              <Leaf className="h-5 w-5 text-bio-300" />
              <span className="absolute inset-0 rounded-xl bg-bio-500/20 blur-md -z-10" />
            </span>
            <span className="flex flex-col leading-none text-left">
              <span className="font-display text-sm font-600 tracking-tight text-cream">ITSA</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bio-400">ITSA '26</span>
            </span>
          </button>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = activePath === link.path;
              return (
                <li key={link.id}>
                  <button
                    onClick={() => handleNav(link.path)}
                    className={`relative px-4 py-2 text-sm font-500 transition-colors duration-300 ${
                      active ? 'text-bio-300' : 'text-cream/70 hover:text-cream'
                    }`}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-bio-400 to-transparent"
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNav('/contact')}
              className="hidden sm:inline-flex btn-primary !px-5 !py-2 text-sm"
            >
              Register
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              className="md:hidden grid h-10 w-10 place-items-center rounded-xl glass touch-target"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5 text-cream" /> : <Menu className="h-5 w-5 text-cream" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-40 bg-obsidian-950/70 backdrop-blur-sm md:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 240 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[82%] max-w-sm glass-strong p-6 pt-24 md:hidden"
            >
              <button
                onClick={() => setOpen(false)}
                className="absolute top-5 right-5 grid h-10 w-10 place-items-center rounded-xl glass touch-target"
                aria-label="Close menu"
              >
                <X className="h-5 w-5 text-cream" />
              </button>
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link, i) => {
                  const active = activePath === link.path;
                  return (
                    <motion.li
                      key={link.id}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 * i + 0.1, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <button
                        onClick={() => handleNav(link.path)}
                        className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-base font-500 transition-colors ${
                          active
                            ? 'bg-bio-500/10 text-bio-300 border border-bio-500/30'
                            : 'text-cream/80 border border-transparent hover:bg-bio-500/5'
                        }`}
                      >
                        {link.label}
                        <span className="font-mono text-xs text-bio-500/60">0{i + 1}</span>
                      </button>
                    </motion.li>
                  );
                })}
              </ul>
              <button
                onClick={() => handleNav('/contact')}
                className="btn-primary mt-6 w-full"
              >
                Register for ITSA
              </button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
