import { ArrowRight, CircleHelp, Layers3, ScanSearch } from 'lucide-react';
import { Link } from 'react-router-dom';

const concerns = [
  {
    number: '01',
    icon: ScanSearch,
    title: 'Uncomfortable after treatment?',
    description: 'What to tell your dentist when a new crown or bridge feels different, and when to seek urgent help.',
    to: '/services/problems-after-dental-treatment/',
  },
  {
    number: '02',
    icon: CircleHelp,
    title: 'How does my bite feel?',
    description: 'Find out what a digital recording can show and which questions still need an examination.',
    to: '/services/digital-bite-assessment/',
  },
  {
    number: '03',
    icon: Layers3,
    title: 'Can I keep my teeth?',
    description: 'Compare keeping a tooth with replacement options before deciding on extractions.',
    to: '/services/save-teeth-or-implants/',
  },
];

export function HomePatientConcerns() {
  return (
    <section
      id="patient-concerns"
      className="relative overflow-hidden border-b border-white/5 px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.1),transparent_42%)]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-gold-300 text-sm font-semibold tracking-[0.24em] uppercase">
            Start with your concern
          </p>
          <h2 className="mt-4 font-serif text-4xl text-white md:text-5xl">
            What would you like to understand?
          </h2>
          <p className="mt-5 text-lg leading-8 text-gray-400">
            You do not need to choose a treatment before your visit. Begin with what is worrying
            you, then use an examination to understand the possible paths.
          </p>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {concerns.map((concern) => {
            const Icon = concern.icon;
            return (
              <article
                key={concern.number}
                className="group hover:border-gold-400/35 flex min-h-full flex-col rounded-3xl border border-white/10 bg-black/35 p-7 transition-colors motion-reduce:transition-none"
              >
                <div className="flex items-center justify-between">
                  <span className="text-gold-300 font-serif text-3xl">{concern.number}</span>
                  <span className="border-gold-400/20 bg-gold-400/5 rounded-2xl border p-3">
                    <Icon aria-hidden="true" className="text-gold-400 h-6 w-6" />
                  </span>
                </div>
                <h3 className="mt-8 font-serif text-2xl text-white">{concern.title}</h3>
                <p className="mt-4 flex-1 leading-7 text-gray-400">{concern.description}</p>
                <Link
                  to={concern.to}
                  className="text-gold-300 mt-7 inline-flex min-h-11 items-center gap-2 font-semibold transition-colors hover:text-white motion-reduce:transition-none"
                >
                  Read the guide <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
