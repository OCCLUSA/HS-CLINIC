import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import desktopVisual from '@/assets/home/planning-scopes-cinematic-desktop-v1.webp';
import fullArchVisual from '@/assets/home/planning-scopes-full-arch-v1.webp';
import fullMouthVisual from '@/assets/home/planning-scopes-full-mouth-v1.webp';

const EDUCATIONAL_BOUNDARY =
  'Educational visual only. It does not represent your anatomy or recommend a treatment.';

type ScopeCardProps = {
  eyebrow: string;
  title: string;
  description: string;
  to: string;
};

function ScopeCard({ eyebrow, title, description, to }: ScopeCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/65 p-5 shadow-2xl shadow-black/40 backdrop-blur-md sm:p-6">
      <p className="text-gold-300 text-xs font-semibold tracking-[0.2em] uppercase">{eyebrow}</p>
      <h3 className="mt-2 font-serif text-2xl text-white">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-gray-300">{description}</p>
      <Link
        to={to}
        className="text-gold-300 mt-5 inline-flex min-h-11 items-center gap-2 font-semibold transition-colors hover:text-white motion-reduce:transition-none"
      >
        Understand this path
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </Link>
    </div>
  );
}

export function HomePlanningScopes() {
  return (
    <figure
      id="planning-scopes"
      className="clinical-illustration-reveal border-gold-400/20 overflow-hidden rounded-[2rem] border bg-black shadow-2xl shadow-black/30"
    >
      <div className="relative hidden min-h-[36rem] overflow-hidden md:block">
        <img
          src={desktopVisual}
          alt="Educational dental models comparing combined full-mouth planning with complete-arch planning"
          width="1600"
          height="900"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/85" />
        <div className="absolute inset-x-0 top-0 p-8 text-center">
          <p className="text-gold-300 text-xs font-semibold tracking-[0.24em] uppercase">
            Different planning scopes
          </p>
          <h2 className="mt-3 font-serif text-4xl text-white">Full Mouth and Full Arch</h2>
        </div>
        <div className="absolute inset-x-6 bottom-6 grid gap-6 lg:grid-cols-2">
          <ScopeCard
            eyebrow="Preserve restore replace"
            title="Full Mouth Planning"
            description="A combined plan may preserve suitable teeth, rebuild damaged teeth and replace missing teeth after examination and appropriate diagnostics."
            to="/services/full-mouth-rehabilitation"
          />
          <ScopeCard
            eyebrow="Complete arch possibilities"
            title="Full Arch Planning"
            description="A complete-arch restoration is considered separately. Support, design, cleaning access and maintenance are individual decisions."
            to="/services/full-arch-rehabilitation"
          />
        </div>
      </div>

      <div className="space-y-6 p-4 md:hidden">
        <div className="px-3 pt-4 text-center">
          <p className="text-gold-300 text-xs font-semibold tracking-[0.22em] uppercase">
            Different planning scopes
          </p>
          <h2 className="mt-3 font-serif text-3xl text-white">Full Mouth and Full Arch</h2>
        </div>
        <article className="bg-dark-900/70 overflow-hidden rounded-3xl border border-white/10">
          <img
            src={fullMouthVisual}
            alt="Educational dental model showing natural, restored, damaged and missing-tooth possibilities"
            width="900"
            height="760"
            loading="lazy"
            decoding="async"
            className="aspect-[6/5] w-full object-cover"
          />
          <div className="p-5">
            <ScopeCard
              eyebrow="Preserve restore replace"
              title="Full Mouth Planning"
              description="A combined plan may preserve suitable teeth, rebuild damaged teeth and replace missing teeth after examination and appropriate diagnostics."
              to="/services/full-mouth-rehabilitation"
            />
          </div>
        </article>
        <article className="bg-dark-900/70 overflow-hidden rounded-3xl border border-white/10">
          <img
            src={fullArchVisual}
            alt="Educational complete-arch restoration shown above a neutral supporting foundation"
            width="900"
            height="760"
            loading="lazy"
            decoding="async"
            className="aspect-[6/5] w-full object-cover"
          />
          <div className="p-5">
            <ScopeCard
              eyebrow="Complete arch possibilities"
              title="Full Arch Planning"
              description="A complete-arch restoration is considered separately. Support, design, cleaning access and maintenance are individual decisions."
              to="/services/full-arch-rehabilitation"
            />
          </div>
        </article>
      </div>

      <figcaption className="bg-dark-900/90 border-t border-white/10 px-5 py-4 text-sm leading-6 text-slate-300 sm:px-7">
        {EDUCATIONAL_BOUNDARY}
      </figcaption>
    </figure>
  );
}
