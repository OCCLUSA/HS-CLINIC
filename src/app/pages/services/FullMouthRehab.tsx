import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { PublishedCaseSlider } from '@/app/components/cases/PublishedCaseSlider';
import { ServiceRecordsFirstPage } from '@/app/components/services/ServiceRecordsFirstPage';
import type { ServiceRecordsFirstContent } from '@/app/components/services/ServiceRecordsFirstPage';
import {
  FullMouthFullArchIllustration,
  PatientStagesIllustration,
  PreserveRestoreReplaceIllustration,
  WholeMouthPlanningMap,
} from '@/app/components/services/RehabilitationIllustrations';
import { fullMouthPublishedCaseImages } from '@/data/publishedCaseMedia';
import { SEO } from '@/lib/seo';
import restorationImage from '@/assets/editorial/dr-haitham-implant-restoration-planning-cairo-egypt.webp';

const content: ServiceRecordsFirstContent = {
  seo: SEO.fullMouthRehab,
  breadcrumbLabel: 'Full Mouth Rehabilitation',
  heading: 'Complex Full Mouth Rehabilitation in Cairo',
  introduction:
    'Full-mouth rehabilitation considers the teeth that may be preserved, missing teeth, gums, bone, bite, smile, function, hygiene, medical information, and long-term maintenance together. Possible restorative or implant-supported options are discussed only after examination and appropriate diagnostics.',
  clinicalBoundary:
    'Full-mouth rehabilitation does not automatically mean removing all teeth or placing a full arch of implants. It may combine preserving teeth, restoring damaged teeth, and replacing missing teeth. The appropriate combination is individual and requires clinician review.',
  records: [
    {
      title: 'Existing dental images',
      description: 'A panoramic X-ray, CBCT, or other dental images only if you already have them.',
    },
    {
      title: 'Smile and mouth photographs',
      description: 'Clear views of your smile, teeth, existing restorations, and areas of concern.',
    },
    {
      title: 'Previous treatment information',
      description: 'Implant cards, restoration details, or a recent dentist summary if available.',
    },
    {
      title: 'Health and priority notes',
      description: 'Relevant conditions, medicines, allergies, smoking, concerns, and priorities.',
    },
  ],
  faqs: [
    {
      question: 'What is full-mouth rehabilitation?',
      answer:
        'It is an examination-led way of considering several connected dental needs together. A possible plan may preserve suitable teeth, restore damaged teeth, replace missing teeth, or combine approaches. The scope is individual.',
    },
    {
      question: 'Does full-mouth rehabilitation always mean removing all teeth?',
      answer:
        'No. Teeth that may be maintained are assessed individually. Removal, restoration, replacement, or monitoring decisions require examination, appropriate diagnostics, and discussion of alternatives.',
    },
    {
      question: 'Does every complex full-mouth case require implants?',
      answer:
        'No. Possible care may involve natural-tooth restorations, removable options, implant-supported options, or a combination. Implant suitability is a separate case-specific decision.',
    },
    {
      question: 'What is the difference between full-mouth and full-arch care?',
      answer:
        'Full-mouth rehabilitation considers connected needs across the mouth and may preserve and restore teeth. Full-arch care considers how most or all teeth in one dental arch might be replaced.',
    },
    {
      question: 'Can my records be reviewed before I travel?',
      answer:
        'Yes, existing records may support a preliminary clinician review and help organise questions. They cannot confirm a diagnosis, suitability, final plan, visit count, price, or outcome.',
    },
    {
      question: 'How many visits will full-mouth rehabilitation require?',
      answer:
        'There is no universal visit count. Examination findings, diagnostics, the agreed treatment stages, healing, laboratory steps, and maintenance needs can all affect the sequence.',
    },
    {
      question: 'What maintenance may be needed after treatment?',
      answer:
        'Maintenance is case specific and may include home hygiene, professional review, cleaning access checks, bite or restoration review, and coordination with a local dentist when appropriate.',
    },
  ],
};

const assessmentPoints = [
  'Remaining and missing teeth',
  'Existing restorations',
  'Gums and available bone',
  'Bite, function, smile, and speech',
  'Medical and dental information',
  'Hygiene access and long-term maintenance',
] as const;

export default function FullMouthRehab() {
  return (
    <ServiceRecordsFirstPage
      content={content}
      recordsSource="full_mouth"
      ctaLabel="Start a WhatsApp records review"
    >
      <div className="space-y-20">
        <section
          aria-labelledby="full-mouth-meaning"
          className="grid items-center gap-10 lg:grid-cols-2"
        >
          <div>
            <p className="text-gold-300 text-sm font-semibold tracking-[0.2em] uppercase">
              Clear dental meaning
            </p>
            <h2 id="full-mouth-meaning" className="mt-4 font-serif text-4xl">
              Preserve Restore and Replace Pathways
            </h2>
            <p className="mt-5 leading-7 text-gray-300">
              A full-mouth discussion brings connected dental needs into one planning view. It does
              not prescribe one treatment. Suitable teeth may be preserved, damaged teeth may be
              rebuilt, and missing teeth may be replaced through different case-specific options.
            </p>
            <p className="mt-4 leading-7 text-gray-400">
              Examination and appropriate diagnostics are required before a clinician can discuss
              which combination may be reasonable, its alternatives, limitations, risks, stages, and
              maintenance.
            </p>
          </div>
          <PreserveRestoreReplaceIllustration />
        </section>

        <section
          aria-labelledby="whole-mouth-assessment"
          className="grid items-center gap-10 lg:grid-cols-2"
        >
          <WholeMouthPlanningMap />
          <div>
            <h2 id="whole-mouth-assessment" className="font-serif text-4xl">
              What Is Assessed Before Discussing Options
            </h2>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {assessmentPoints.map((point) => (
                <li
                  key={point}
                  className="flex gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-gray-300"
                >
                  <CheckCircle2 aria-hidden="true" className="text-gold-400 h-5 w-5 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          aria-labelledby="full-mouth-full-arch"
          className="grid items-center gap-10 lg:grid-cols-2"
        >
          <div>
            <h2 id="full-mouth-full-arch" className="font-serif text-4xl">
              Full Mouth and Full Arch Are Not the Same
            </h2>
            <p className="mt-5 leading-7 text-gray-300">
              Full-mouth rehabilitation may combine preserving natural teeth, restoring damaged
              teeth, and replacing missing teeth. Full-arch rehabilitation considers replacement of
              most or all teeth in one dental arch with a fixed or removable design.
            </p>
            <p className="mt-4 leading-7 text-gray-400">
              Whether either pathway is appropriate is a separate clinical decision after
              examination and diagnostics. Website illustrations do not show personal eligibility.
            </p>
            <Link
              to="/services/full-arch-rehabilitation"
              className="text-gold-300 mt-6 inline-flex min-h-11 items-center gap-2 font-semibold hover:text-white"
            >
              Read the Full Arch guide <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <FullMouthFullArchIllustration />
        </section>

        <section aria-labelledby="restorative-planning" className="grid items-center gap-10 lg:grid-cols-2">
          <figure className="order-2 overflow-hidden rounded-3xl border border-white/10 bg-black/30 lg:order-1">
            <img
              src={restorationImage}
              alt="Dr. Haitham Sharshar examining a model of an implant-supported restoration"
              width="1536"
              height="1024"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="border-t border-white/10 px-5 py-4 text-sm leading-6 text-gray-400">
              Restorative design is discussed alongside preservation, replacement, function, and maintenance.
            </figcaption>
          </figure>
          <div className="order-1 lg:order-2">
            <p className="text-gold-300 text-sm font-semibold tracking-[0.2em] uppercase">
              Restorative design
            </p>
            <h2 id="restorative-planning" className="mt-3 font-serif text-3xl md:text-4xl">
              The restoration and the supporting structures are planned together
            </h2>
            <p className="mt-5 leading-7 text-gray-300">
              A model can help explain how teeth, restorations, implants, bite, cleaning access,
              and long-term maintenance may connect. It is an educational aid, not a personal
              treatment recommendation.
            </p>
          </div>
        </section>

        <section aria-labelledby="possible-stages" className="space-y-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="possible-stages" className="font-serif text-4xl">
              Possible Examination Planning and Treatment Stages
            </h2>
            <p className="mt-5 leading-7 text-gray-400">
              A complex plan may involve examination, appropriate diagnostics, agreed treatment
              stages, healing review, final restorations, and maintenance. This is not a fixed
              schedule; the sequence is individual.
            </p>
          </div>
          <PatientStagesIllustration />
        </section>

        <section aria-labelledby="international-preparation" className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 sm:p-9">
            <h2 id="international-preparation" className="font-serif text-3xl">
              What International Patients Can Prepare
            </h2>
            <p className="mt-5 leading-7 text-gray-300">
              Existing dental images, photographs, treatment notes, implant or restoration details,
              relevant health information, and your main questions may help a preliminary review. Do
              not arrange new imaging only for an online enquiry.
            </p>
            <Link
              to="/dental-tourism"
              className="text-gold-300 mt-6 inline-flex min-h-11 items-center gap-2 font-semibold hover:text-white"
            >
              View the international patient pathway{' '}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </article>

          <article className="border-gold-400/20 bg-gold-400/[0.04] rounded-3xl border p-7 sm:p-9">
            <h2 className="font-serif text-3xl">
              How Should I Compare Clinics for Complex Full Mouth Rehabilitation
            </h2>
            <p className="mt-5 leading-7 text-gray-300">
              Look for verified clinician information, a full examination, discussion of
              alternatives, documented cases with consent, clear stages, risks, maintenance, and a
              written case-specific plan. Self-declared superiority is not a substitute for this
              evidence.
            </p>
            <Link
              to="/gallery"
              className="text-gold-300 mt-6 inline-flex min-h-11 items-center gap-2 font-semibold hover:text-white"
            >
              View HS Dental Cases <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </article>
        </section>

        <section aria-labelledby="published-full-mouth-case">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="published-full-mouth-case" className="font-serif text-4xl">
              Published Educational Case
            </h2>
          </div>
          <div className="mx-auto mt-8 max-w-[788px]">
            <PublishedCaseSlider
              caseLabel="published full mouth rehabilitation case"
              images={fullMouthPublishedCaseImages}
              journalName="Dentistry Journal"
              authors="Marta Blasi Beriain, Giovanni Tommaso Rocca, Leonardo Franchini, Didier Dietschi, and Carlo Massimo Saratti"
              articleUrl="https://pmc.ncbi.nlm.nih.gov/articles/PMC9032751/"
            />
          </div>
        </section>

        <section
          aria-labelledby="related-guides"
          className="rounded-3xl border border-white/10 bg-black/20 p-7 sm:p-9"
        >
          <h2 id="related-guides" className="font-serif text-3xl">
            Related Treatment Guides
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {[
              ['Dental Implant Planning', '/services/dental-implants'],
              ['Full Arch Implant Rehabilitation', '/services/full-arch-rehabilitation'],
              ['HS Dental Cases', '/gallery'],
              ['Get a second opinion before major dental work', '/services/second-opinion/'],
            ].map(([label, path]) => (
              <Link
                key={path}
                to={path}
                className="border-gold-400/30 text-gold-300 rounded-full border px-5 py-3 text-sm font-semibold hover:border-white/40 hover:text-white"
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="mt-8 border-t border-white/10 pt-7">
            <h3 className="text-xl font-semibold">General Patient Information Sources</h3>
            <p className="mt-3 text-sm leading-6 text-gray-400">
              These sources support general education and do not replace an individual examination.
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="https://www.gotoapro.org/full-mouth-reconstruction/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold-300 inline-flex min-h-11 items-center gap-2 hover:text-white"
                >
                  American College of Prosthodontists full-mouth information
                  <ExternalLink aria-hidden="true" className="h-4 w-4" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.guysandstthomas.nhs.uk/health-information/dental-implants"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold-300 inline-flex min-h-11 items-center gap-2 hover:text-white"
                >
                  Guy&apos;s and St Thomas&apos; dental implant information
                  <ExternalLink aria-hidden="true" className="h-4 w-4" />
                </a>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </ServiceRecordsFirstPage>
  );
}
