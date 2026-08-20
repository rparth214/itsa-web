import { useEffect, useRef } from 'react';

/**
 * Lenis-style smooth scroll without the dependency. Uses a rAF-driven
 * easing loop on the scroll target, with a native fallback when
 * prefers-reduced-motion is set. Throttled to avoid jank.
 */
export function useSmoothScroll() {
  const targetRef = useRef(0);
  const currentRef = useRef(0);
  const rafRef = useRef(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    let ticking = false;
    const ease = 0.09;

    const onWheel = (e: WheelEvent) => {
      // let the browser handle ctrl+zoom and in-element scrolling
      if (e.ctrlKey) return;
      targetRef.current += e.deltaY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      targetRef.current = Math.max(0, Math.min(targetRef.current, max));
      if (!ticking) {
        ticking = true;
        rafRef.current = requestAnimationFrame(loop);
      }
    };

    const loop = () => {
      const diff = targetRef.current - currentRef.current;
      if (Math.abs(diff) < 0.5) {
        currentRef.current = targetRef.current;
        window.scrollTo(0, currentRef.current);
        ticking = false;
        return;
      }
      currentRef.current += diff * ease;
      window.scrollTo(0, currentRef.current);
      rafRef.current = requestAnimationFrame(loop);
    };

    // sync target when user uses keyboard / scrollbar directly
    const onScroll = () => {
      if (!ticking) {
        targetRef.current = window.scrollY;
        currentRef.current = window.scrollY;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);
}

/**
 * Scroll-spy hook: reports the id of the section currently in view.
 */
export function useScrollSpy(ids: string[], offset = 120) {
  const activeRef = useRef<string>(ids[0] ?? '');

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const scrollY = window.scrollY + offset;
        let current = ids[0] ?? '';
        for (const id of ids) {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= scrollY) {
            current = id;
          }
        }
        if (current !== activeRef.current) {
          activeRef.current = current;
          window.dispatchEvent(new CustomEvent('scrollspy', { detail: current }));
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [ids, offset]);

  return activeRef;
}
