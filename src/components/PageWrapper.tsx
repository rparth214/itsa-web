import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import ParticleField from './ParticleField';

interface PageWrapperProps {
  children: ReactNode;
  /** unique key so AnimatePresence detects route changes */
  pageKey: string;
  /** show ambient particle field in the background */
  particles?: boolean;
}

/**
 * Wraps each routed page with a consistent entrance animation and
 * ambient background. The staggered fade+rise gives each page a
 * distinct "new page" feel rather than a scroll-to-section feel.
 */
export default function PageWrapper({
  children,
  pageKey,
  particles = true,
}: PageWrapperProps) {
  return (
    <motion.div
      key={pageKey}
      initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -16, filter: 'blur(6px)' }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="relative min-h-screen"
    >
      {particles && (
        <div className="pointer-events-none fixed inset-0 z-0 opacity-40">
          <ParticleField className="h-full w-full" density={0.03} maxDensity={40} />
        </div>
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
