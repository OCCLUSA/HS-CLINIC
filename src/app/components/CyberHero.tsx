import { Link } from 'react-router-dom';
import { ChevronRight, CalendarCheck, ClipboardCheck, ScanLine, Stethoscope } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useHero, useSanityImage } from '@/hooks/useCmsData';
import { assessmentPath, referralPath } from '@/data/complex-case';

export function CyberHero() {
  const reduceMotion = useReducedMotion() === true;
  const hero = useHero();
  const bgUrl = useSanityImage(hero.backgroundImage, 1920);
  const bgUrlSmall = useSanityImage(hero.backgroundImage, 768);
  const bgUrlMedium = useSanityImage(hero.backgroundImage, 1280);

  return (
    <section className="bg-dark-950 relative flex min-h-[calc(100svh-5rem)] items-center justify-center overflow-hidden py-12 sm:py-20">
      {/* CMS background image (if set) */}
      {bgUrl && (
        <motion.img
          src={bgUrl}
          srcSet={`${bgUrlSmall} 768w, ${bgUrlMedium} 1280w, ${bgUrl} 1920w`}
          sizes="100vw"
          alt={hero.backgroundImageAlt}
          width="1920"
          height="1072"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          initial={reduceMotion ? false : { scale: 1.025 }}
          animate={{ scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 2.4, ease: 'easeOut' }}
          loading="eager"
          {...{ fetchpriority: 'high' }}
          decoding="async"
        />
      )}
      {/* Background Grid & Glows */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(197,165,90,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(197,165,90,0.04)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] bg-[size:4rem_4rem]" />
      <div className="bg-gold-400/15 absolute top-0 left-1/2 h-[400px] w-[1000px] -translate-x-1/2 rounded-full mix-blend-screen blur-[120px]" />
      <div className="bg-gold-600/8 absolute right-0 bottom-0 h-[600px] w-[800px] rounded-full mix-blend-screen blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <div className="border-gold-400/30 bg-gold-400/10 text-gold-400 mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-2">
          <Stethoscope className="h-4 w-4" />
          <span className="text-sm font-medium">
            Dental implants · Digital bite analysis · Full mouth rehabilitation
          </span>
        </div>

        <h1 className="mb-5 font-serif text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
          <span className="block text-white">Complex Dental</span>{' '}
          <span className="text-gold-300">
            Rehabilitation in Cairo
          </span>
        </h1>

        <p className="mx-auto mb-7 max-w-2xl text-lg leading-relaxed text-gray-300 sm:text-xl">
          Dr. Haitham Sharshar examines your teeth, gums and bite together. Get a second opinion on what can be saved, restored or replaced.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to={assessmentPath}
            className="bg-gold-400 text-dark-950 inline-flex min-h-12 items-center gap-2 rounded-lg px-6 py-3 font-bold hover:bg-white"
          >
            Request a case assessment <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </Link>
          <Link to={referralPath} className="border-gold-400/30 text-gold-300 inline-flex min-h-12 items-center rounded-lg border px-6 py-3 font-semibold hover:bg-white/10">
            Refer a case
          </Link>
        </div>

        <div className="mt-3 flex flex-wrap justify-center gap-x-6 text-sm">
          <Link to={hero.ctaLink} className="inline-flex min-h-11 items-center gap-2 text-gray-300 underline underline-offset-4 hover:text-white">
            {hero.ctaText}
          </Link>
          <Link
            to="/technology"
            className="inline-flex min-h-11 items-center gap-2 text-gray-300 underline underline-offset-4 hover:text-white"
          >
            <ScanLine className="text-gold-400 h-4 w-4" aria-hidden="true" />
            See clinic technology
          </Link>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="animate-float pointer-events-none absolute top-1/4 left-4 hidden scale-[0.85] motion-reduce:animate-none xl:left-10 xl:block xl:scale-100">
        <div className="glass-card border-gold-400 border-l-4 p-4">
          <div className="text-gold-400 mb-1 text-xs font-semibold">Before you travel</div>
          <div className="flex items-center gap-2 text-lg font-bold text-white">
            <ClipboardCheck className="text-gold-400 h-5 w-5" />
            Records review
          </div>
        </div>
      </div>

      <div className="animate-float pointer-events-none absolute right-4 bottom-1/4 hidden scale-[0.85] motion-reduce:animate-none xl:right-10 xl:block xl:scale-100">
        <div className="glass-card border-gold-500 border-r-4 p-4">
          <div className="text-gold-500 mb-1 text-xs font-semibold">First step</div>
          <div className="flex items-center gap-2 text-lg font-bold text-white">
            <CalendarCheck className="text-gold-500 h-5 w-5" />
            Book consultation
          </div>
        </div>
      </div>
    </section>
  );
}
