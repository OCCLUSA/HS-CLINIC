import { Link } from 'react-router-dom';
import planningImage from '@/assets/editorial/dr-haitham-smile-design-dental-consultation-egypt.webp';

export function HomeClinicalPlanningPanel() {
  return (
    <section className="border-b border-white/5 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-gold-300 text-sm font-semibold tracking-[0.24em] uppercase">
            A clear clinical conversation
          </p>
          <h2 className="mt-4 font-serif text-4xl text-white md:text-5xl">
            Understand your options before treatment
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
            Dr Haitham Sharshar uses models, records, and examination findings to explain possible
            pathways for implants, restorations, and smile design in Cairo. The discussion is
            educational first; suitability and treatment decisions require clinical review.
          </p>
          <Link
            to="/send-your-records?source=home_clinical_planning"
            className="bg-gold-400 text-dark-950 mt-8 inline-flex min-h-12 items-center rounded-xl px-6 py-3 font-bold transition-colors hover:bg-white"
          >
            Start a WhatsApp records review
          </Link>
        </div>
        <figure className="overflow-hidden rounded-3xl border border-white/10 bg-black/30">
          <img
            src={planningImage}
            alt="Dr. Haitham Sharshar showing a dental model during a planning discussion"
            width="1536"
            height="1024"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <figcaption className="border-t border-white/10 px-5 py-4 text-sm leading-6 text-gray-400">
            Educational planning conversation; individual treatment requires examination and
            clinician review.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
