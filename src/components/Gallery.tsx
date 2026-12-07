import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { GALLERY } from '../data/site';

export const Gallery = () => {
  const [active, setActive] = useState<(typeof GALLERY)[number] | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section className="border-t border-white/10 bg-obsidian py-20 md:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex items-end justify-between gap-6">
          <h2 className="font-heading text-[clamp(1.6rem,3.6vw,2.4rem)] font-semibold tracking-[-0.02em] text-white">
            Inside the night, out on the water
          </h2>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.24em] text-white/30 sm:block">
            Goa · 15.49° N
          </span>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {GALLERY.map((item, i) => (
            <button
              key={item.alt}
              type="button"
              aria-label={`View larger: ${item.alt}`}
              data-testid={`gallery-item-${i}`}
              onClick={() => setActive(item)}
              className="group block w-full cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-colors hover:border-gold/50"
            >
              <span className="relative block aspect-[4/5] w-full overflow-hidden transition-transform duration-700 group-hover:scale-105">
                <img
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover"
                  alt={item.alt}
                  src={item.photo}
                />
              </span>
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-5 backdrop-blur-sm"
            onClick={() => setActive(null)}
            data-testid="gallery-lightbox"
          >
            <motion.img
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.2, 0.72, 0.24, 1] }}
              src={active.photo}
              alt={active.alt}
              referrerPolicy="no-referrer"
              className="max-h-[86vh] max-w-full rounded-2xl border border-white/15 object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              type="button"
              aria-label="Close"
              data-testid="gallery-lightbox-close"
              className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-gold hover:text-gold"
              onClick={() => setActive(null)}
            >
              <X className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
