import { CalendarCheck, ClipboardList, MessageCircle, SearchCheck, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import examinationImage from '@/assets/home/operator-trust-photography-mobile-v1.webp';

const steps = [
  {
    number: '01',
    icon: MessageCircle,
    title: 'Share your concern',
    description: 'Tell us what is worrying you in simple words.',
  },
  {
    number: '02',
    icon: Send,
    title: 'Ask which records help',
    description: 'We explain which existing records may be useful before a visit.',
  },
  {
    number: '03',
    icon: SearchCheck,
    title: 'Visit for examination',
    description: 'Dr Haitham examines the full picture and discusses appropriate diagnostics.',
  },
  {
    number: '04',
    icon: ClipboardList,
    title: 'Discuss possible stages',
    description: 'Review the options, alternatives, limitations, and possible stages together.',
  },
  {
    number: '05',
    icon: CalendarCheck,
    title: 'Plan follow up',
    description: 'Agree how reviews and maintenance would fit your individual plan.',
  },
];

export function HomePatientPath() {
  return (
    <section
      id="patient-path"
      className="relative overflow-hidden border-t border-white/5 px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(212,175,55,0.08),transparent_48%)]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-gold-300 text-sm font-semibold tracking-[0.24em] uppercase">
            Your journey clarified
          </p>
          <h2 className="mt-4 font-serif text-4xl text-white md:text-5xl">
            A clear path from questions to care
          </h2>
          <p className="mt-5 text-lg leading-8 text-gray-400">
            A calm sequence for local and international patients, without asking you to decide on
            treatment before an examination.
          </p>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step) => {
            const Icon = step.icon;
            const isExamination = step.number === '03';
            return (
              <article
                key={step.number}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/35 p-6"
              >
                {isExamination && (
                  <img
                    src={examinationImage}
                    alt="Dr Haitham Sharshar documenting a clinical examination"
                    width="720"
                    height="900"
                    loading="lazy"
                    decoding="async"
                    className="mb-6 aspect-square w-full rounded-2xl object-cover object-center"
                  />
                )}
                <div className="flex items-center justify-between">
                  <span className="text-gold-300 font-serif text-2xl">{step.number}</span>
                  <Icon aria-hidden="true" className="text-gold-400 h-5 w-5" />
                </div>
                <h3 className="mt-5 font-serif text-xl text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-400">{step.description}</p>
              </article>
            );
          })}
        </div>
        <div className="mt-12 flex flex-col items-center text-center">
          <Link
            to="/send-your-records?source=home_patient_path"
            className="bg-gold-400 text-dark-950 inline-flex min-h-12 items-center gap-3 rounded-xl px-7 py-3 font-bold transition-colors hover:bg-white motion-reduce:transition-none"
          >
            <MessageCircle aria-hidden="true" className="h-5 w-5" />
            Start a WhatsApp records review
          </Link>
          <p className="mt-5 max-w-3xl text-sm leading-6 text-gray-500">
            Online discussion is preliminary. Recommendations require appropriate examination,
            diagnostics, clinician review, and your agreement.
          </p>
        </div>
      </div>
    </section>
  );
}
