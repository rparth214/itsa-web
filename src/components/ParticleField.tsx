import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  hue: number;
  isLeaf: boolean;
  rotation: number;
  rotSpeed: number;
}

interface ParticleFieldProps {
  className?: string;
  density?: number; // particles per 100k px²
  maxDensity?: number; // cap on small screens
}

/**
 * Lightweight canvas particle field — floating bio-luminescent pollen
 * mixed with subtle digital code nodes. Uses requestAnimationFrame,
 * pauses when off-screen / tab hidden, and scales density down on
 * touch / small screens to avoid mobile GPU thermal throttling.
 */
export default function ParticleField({
  className = '',
  density = 0.06,
  maxDensity = 60,
}: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const sizeRef = useRef({ w: 0, h: 0, dpr: 1 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const isSmall = window.innerWidth < 768;
    const effectiveDensity = isTouch || isSmall ? density * 0.35 : density;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const initParticles = () => {
      const { w, h } = sizeRef.current;
      const area = w * h;
      const count = Math.min(maxDensity, Math.floor((area / 100000) * (effectiveDensity * 100)));
      const particles: Particle[] = [];
      for (let i = 0; i < count; i++) {
        particles.push(spawn(w, h));
      }
      particlesRef.current = particles;
    };

    const spawn = (w: number, h: number): Particle => {
      const isLeaf = Math.random() > 0.55;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -Math.random() * 0.35 - 0.05,
        size: isLeaf ? Math.random() * 4 + 3 : Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.15,
        hue: Math.random() * 60 + 140, // green range
        isLeaf,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.01,
      };
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      sizeRef.current = { w, h, dpr };
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const drawLeaf = (p: Particle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = `hsl(${p.hue}, 70%, 60%)`;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.45, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = `hsl(${p.hue}, 70%, 70%)`;
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(-p.size, 0);
      ctx.lineTo(p.size, 0);
      ctx.stroke();
      ctx.restore();
    };

    const drawNode = (p: Particle) => {
      ctx.save();
      ctx.globalAlpha = p.alpha;
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3);
      grad.addColorStop(0, `hsla(${p.hue}, 80%, 65%, ${p.alpha})`);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = `hsl(${p.hue}, 90%, 75%)`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const tick = () => {
      const { w, h } = sizeRef.current;
      ctx.clearRect(0, 0, w, h);
      const particles = particlesRef.current;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotSpeed;
        if (p.y < -20) {
          p.y = h + 20;
          p.x = Math.random() * w;
        }
        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;
        if (p.isLeaf) drawLeaf(p);
        else drawNode(p);
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    let resizeTimer: number;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 150);
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafRef.current);
      } else if (!reduceMotion) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    resize();
    if (reduceMotion) {
      // draw a single static frame
      const { w, h } = sizeRef.current;
      ctx.clearRect(0, 0, w, h);
      particlesRef.current.forEach((p) => (p.isLeaf ? drawLeaf(p) : drawNode(p)));
    } else {
      rafRef.current = requestAnimationFrame(tick);
    }

    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      window.clearTimeout(resizeTimer);
    };
  }, [density, maxDensity]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
