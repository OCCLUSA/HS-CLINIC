import { useRef, type ReactNode } from 'react';
import { Expand, X } from 'lucide-react';
import portrait from '@/assets/editorial/dr-haitham-sharshar-portrait.webp';
import clinic from '@/data/clinic.json';

const profileLines = {
  en: [
    'Consultant in Periodontology and Dental Implantology',
    'Founder of Digital Dentistry Schoology (DDS)',
    '18 years of experience in cosmetic dentistry',
    'Specializes in conservative treatment for temporomandibular disorders (TMD)',
  ],
  ar: [
    'استشاري علاج اللثه وزراعه الاسنان',
    'مؤسس مدرسه طب الأسنان الرقمي DDS',
    'خبره 18 عاما في طب الأسنان التجميلي',
    'متخصص في علاجات مفصل الفك التحفظيه',
  ],
} as const;

export function AboutProfileHero({ language, children }: { language: 'ar' | 'en'; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const arabic = language === 'ar';
  const name = arabic ? clinic.arabic.doctorName : clinic.doctorName;
  const zoomLabel = arabic ? 'تكبير الصورة' : 'Enlarge photo';
  const closeLabel = arabic ? 'إغلاق الصورة' : 'Close photo';
  const dialogLabel = arabic ? `صورة ${name}` : `Photo of ${name}`;

  return (
    <header className="grid items-start gap-y-7 md:grid-cols-[minmax(0,1fr)_minmax(16rem,37%)] md:gap-x-10 md:gap-y-6 lg:gap-x-14">
      <div className="md:col-start-1 md:row-start-1">
        <h1 className={`text-balance text-4xl font-bold sm:text-5xl lg:text-6xl ${arabic ? 'leading-[1.35]' : 'font-serif'}`}>{name}</h1>
        <ul className="mt-6 divide-y divide-white/10 border-y border-white/10 text-base leading-7 text-gold-200 sm:text-lg">
          {profileLines[language].map((line) => <li className="py-2.5" key={line}>{line}</li>)}
        </ul>
      </div>

      <div className="mx-auto w-full max-w-[22rem] md:col-start-2 md:row-start-1 md:row-span-2">
        <button
          ref={openButton}
          type="button"
          aria-haspopup="dialog"
          aria-label={`${zoomLabel}: ${name}`}
          onClick={() => dialog.current?.showModal()}
          className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-gold-400/25 bg-dark-900 text-start shadow-[0_18px_42px_rgba(0,0,0,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400"
        >
          <img className="block h-auto w-full" width="300" height="418" src={portrait} alt={name} {...{ fetchpriority: 'high' }} />
          <span className="absolute end-3 bottom-3 inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/20 bg-dark-950/95 px-3 text-sm font-bold text-white motion-safe:transition-colors group-hover:bg-gold-400 group-hover:text-dark-950">
            <Expand aria-hidden="true" className="h-4 w-4" /> {zoomLabel}
          </span>
        </button>
        <dialog
          ref={dialog}
          aria-label={dialogLabel}
          onClose={() => openButton.current?.focus()}
          className="m-auto max-h-[92dvh] w-[min(98vw,34rem)] max-w-full overflow-auto rounded-2xl border border-gold-400/25 bg-dark-900 p-2 text-white backdrop:bg-black/85 sm:p-4"
        >
          <form method="dialog" className="mb-3 flex justify-end">
            <button type="submit" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/20 px-3 text-sm font-semibold hover:border-gold-400 hover:text-gold-300">
              <X aria-hidden="true" className="h-4 w-4" /> {closeLabel}
            </button>
          </form>
          <img className="mx-auto block h-auto w-full max-w-[53.8dvh] rounded-xl" width="300" height="418" src={portrait} alt={name} />
        </dialog>
      </div>

      <div className="max-w-[65ch] md:col-start-1 md:row-start-2">{children}</div>
    </header>
  );
}
