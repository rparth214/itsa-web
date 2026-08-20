import { motion } from 'framer-motion';
import { Images } from 'lucide-react';
import { gallery } from '@/data/gallery';

const spanMap: Record<string, string> = {
  sm: 'sm:col-span-2 sm:row-span-1',
  md: 'sm:col-span-2 sm:row-span-2',
  lg: 'sm:col-span-3 sm:row-span-2',
  xl: 'sm:col-span-2 sm:row-span-3',
};

export default function Gallery() {
  return (
    <section id="gallery" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl section-pad">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <span className="eyebrow mb-4">
            <Images className="h-3.5 w-3.5" /> Past Highlights
          </span>
          <h2 className="font-display heading-lg font-600 text-cream">
            Moments that <span className="text-gradient">grew</span> the fest.
          </h2>
          <p className="mt-5 body-lg text-cream/65">
            A look back at ITSA editions past — hackathons, mainstage keynotes, cultural nights,
            and the Eco-Tech installations that defined each year.
          </p>
        </motion.div>

        <div className="mt-12 grid auto-rows-[140px] grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {gallery.map((item, i) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative overflow-hidden rounded-2xl border border-bio-500/15 ${spanMap[item.span] ?? 'sm:col-span-1'}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/90 via-obsidian-950/20 to-transparent" />
              <figcaption className="absolute bottom-0 left-0 right-0 p-4">
                <span className="mb-1 inline-block rounded-full bg-bio-500/20 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-bio-200 backdrop-blur-sm">
                  {item.tag}
                </span>
                <div className="text-sm font-500 text-cream/90">{item.caption}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
