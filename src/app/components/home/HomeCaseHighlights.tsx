import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import case154After from '@/assets/cases/dr-haitham-sharshar-cairo-upper-right-central-lateral-incisor-guided-implant-smile-makeover-after-154.webp';
import case160After from '@/assets/cases/dr-haitham-sharshar-cairo-gummy-smile-short-teeth-digital-smile-makeover-after-160.webp';
import case163After from '@/assets/cases/dr-haitham-sharshar-cairo-dental-implant-smile-rehabilitation-digital-occlusion-after-163.webp';

const highlightedCases = [
  {
    id: '154',
    title: 'HS Dental Case 154',
    image: case154After,
    alt: 'HS Dental Case 154 clinical photograph after treatment',
    width: 940,
    height: 944,
  },
  {
    id: '160',
    title: 'HS Dental Case 160',
    image: case160After,
    alt: 'HS Dental Case 160 clinical photograph after treatment',
    width: 940,
    height: 850,
  },
  {
    id: '163',
    title: 'HS Dental Case 163',
    image: case163After,
    alt: 'HS Dental Case 163 clinical photograph after treatment',
    width: 940,
    height: 902,
  },
] as const;

export function HomeCaseHighlights() {
  const reduceMotion = useReducedMotion() === true;

  return (
    <section
      aria-labelledby="home-case-highlights-title"
      className="relative overflow-hidden border-y border-white/5 px-4 py-24 sm:px-6 lg:px-8"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_12%,rgba(212,175,55,0.12),transparent_42%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl">
        <header className="mx-auto mb-14 max-w-3xl text-center">
          <p className="text-gold-300 text-sm font-semibold tracking-[0.24em] uppercase">
            HS Dental Cases
          </p>
          <h2
            id="home-case-highlights-title"
            className="mt-4 font-serif text-4xl text-white md:text-5xl"
          >
            Real Cases. Individual Journeys.
          </h2>
          <p className="mt-5 text-base leading-7 text-gray-300 sm:text-lg">
            Clinical photographs from individual patient journeys. Treatment planning and outcomes
            are individual.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-3" style={{ perspective: 1200 }}>
          {highlightedCases.map((caseItem, index) => (
            <motion.article
              key={caseItem.id}
              initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
              whileHover={reduceMotion ? undefined : { y: -6, rotateX: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: reduceMotion ? 0 : 0.7,
                delay: reduceMotion ? 0 : index * 0.1,
                ease: 'easeOut',
              }}
              className="group"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <Link
                to={`/gallery#case-${caseItem.id}`}
                reloadDocument
                className="focus-visible:outline-gold-300 block rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4"
                aria-label={`View the complete comparison for ${caseItem.title}`}
              >
                <figure>
                  <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-black shadow-[0_28px_70px_rgba(0,0,0,0.38)]">
                    <img
                      src={caseItem.image}
                      alt={caseItem.alt}
                      width={caseItem.width}
                      height={caseItem.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full [transform:none] object-contain [filter:none]"
                    />
                  </div>

                  <figcaption className="px-1 pt-5">
                    <span className="block text-xs font-semibold tracking-wide text-gray-400 uppercase">
                      After treatment
                    </span>
                    <span className="mt-2 block font-serif text-2xl text-white">
                      {caseItem.title}
                    </span>
                    <span className="text-gold-300 mt-2 flex items-center gap-2 text-sm font-semibold">
                      View the complete comparison
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                      />
                    </span>
                  </figcaption>
                </figure>
              </Link>
            </motion.article>
          ))}
        </div>

        <div className="mt-14 text-center">
          <p className="mx-auto max-w-3xl text-sm leading-6 text-gray-400">
            These photographs are clinical documentation, not a diagnosis, treatment recommendation,
            or promise of a similar result.
          </p>
          <Link
            to="/gallery"
            className="border-gold-400/40 text-gold-300 hover:bg-gold-400 hover:text-dark-950 mt-7 inline-flex min-h-12 items-center gap-3 rounded-xl border px-7 py-3 font-bold transition-colors motion-reduce:transition-none"
          >
            Explore all HS Dental Cases
            <ArrowRight aria-hidden="true" className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
