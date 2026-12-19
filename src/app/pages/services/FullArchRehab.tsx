import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { PublishedCaseSlider } from '@/app/components/cases/PublishedCaseSlider';
import { ServiceRecordsFirstPage } from '@/app/components/services/ServiceRecordsFirstPage';
import type { ServiceRecordsFirstContent } from '@/app/components/services/ServiceRecordsFirstPage';
import {
  FullArchLayersIllustration,
  FullMouthFullArchIllustration,
  PatientStagesIllustration,
} from '@/app/components/services/RehabilitationIllustrations';
import { fullArchPublishedCaseImages } from '@/data/publishedCaseMedia';
import { SEO } from '@/lib/seo';

const content: ServiceRecordsFirstContent = {
  seo: SEO.fullArchRehab,
  breadcrumbLabel: 'Full Arch Rehabilitation',
  heading: 'Full Arch Implant Rehabilitation Planning in Cairo',
  introduction:
    'This assessment is for adults with many missing or heavily treated teeth, failing dental work, or an existing denture who want to understand possible fixed or removable full-arch options. Planning considers remaining teeth, gums and bone, medical history, smile and speech, bite, hygiene access, prosthetic space, healing, maintenance, and visit stages. Suitability and design require examination and appropriate diagnostics.',
  clinicalBoundary:
    'Records can help prepare questions, but they cannot determine whether teeth should be removed, whether implants are suitable, implant number or position, prosthesis design, or treatment sequence. These decisions require clinician examination and appropriate diagnostics.',
  records: [
    {
      title: 'Existing dental images',
      description: 'A panoramic X-ray or CBCT only if you already have one.',
    },
    {
      title: 'Smile and mouth photographs',
      description: 'Clear views with and without any removable denture, when comfortable.',
    },
    {
      title: 'Denture or implant details',
      description: 'Existing denture information, implant cards, or prosthetic notes if available.',
    },
    {
      title: 'Health information',
      description: 'Relevant conditions, medicines, allergies, smoking, and previous surgery.',
    },
  ],
  faqs: [
    {
      question: 'Can an online review confirm that my remaining teeth need removal?',
      answer:
        'No. That decision requires an examination, appropriate imaging, periodontal and restorative assessment, and a clinician-led discussion of alternatives.',
    },
    {
      question: 'Can records alone confirm an implant-supported full arch plan?',
      answer:
        'No. Records can support preliminary questions, but implant suitability, anatomy, prosthetic space, bite, risks, and alternatives require in-person clinician review.',
    },
    {
      question: 'Can the clinic promise a temporary or final fixed prosthesis?',
      answer:
        'Temporary and final prosthesis options are discussed after examination and review of the appropriate records.',
    },
    {
      question:
        'Does full-mouth rehabilitation always mean removing teeth and placing full-arch implants?',
      answer:
        'No. Full-mouth rehabilitation may preserve and restore teeth, replace missing teeth, or consider implant-supported options. Full-arch implant treatment is a separate case-specific decision after examination and diagnostics.',
    },
    {
      question: 'What cleaning and maintenance questions should I ask?',
      answer:
        'Ask how the proposed design would be cleaned, which professional maintenance may be needed, how the gums and supporting tissues would be reviewed, and how follow-up may be coordinated after travel.',
    },
    {
      question: 'How are speech and the bite considered?',
      answer:
        'Speech, space for the restoration, tooth position, smile, and how the teeth meet are part of case-specific planning. Website information cannot predict an individual design or adaptation period.',
    },
  ],
};

export default function FullArchRehab() {
  return (
    <ServiceRecordsFirstPage
      content={content}
      recordsSource="full_arch"
      ctaLabel="Start a WhatsApp records review"
    >
      <div className="space-y-20">
        <section
          aria-labelledby="dental-arch-definition"
          className="grid items-center gap-10 lg:grid-cols-2"
        >
          <div>
            <p className="text-gold-300 text-sm font-semibold tracking-[0.2em] uppercase">
              Clear dental meaning
            </p>
            <h2 id="dental-arch-definition" className="mt-4 font-serif text-4xl">
              What Is a Dental Arch
            </h2>
            <p className="mt-5 leading-7 text-gray-300">
              A dental arch means the curved row of teeth in the upper or lower jaw. Full-arch
              rehabilitation considers how most or all teeth in one arch may be replaced when this
              is clinically appropriate.
            </p>
            <p className="mt-4 leading-7 text-gray-400">
              Possible designs may be fixed or removable. Neither is automatically preferable, and
              neither can be recommended before examining the remaining teeth, gums, bone, health,
              bite, smile, speech, space, hygiene access, and maintenance needs.
            </p>
          </div>
          <FullArchLayersIllustration />
        </section>

        <section
          aria-labelledby="remaining-teeth-alternatives"
          className="grid items-center gap-10 lg:grid-cols-2"
        >
          <FullMouthFullArchIllustration />
          <div>
            <h2 id="remaining-teeth-alternatives" className="font-serif text-4xl">
              Remaining Teeth and Alternative Options
            </h2>
            <p className="mt-5 leading-7 text-gray-300">
              A full-arch enquiry does not establish that remaining teeth should be removed. Each
              tooth and the supporting tissues require assessment, and alternatives may include
              preserving teeth, restoring teeth, replacing selected missing teeth, removable
              options, implant-supported options, or a combination.
            </p>
            <Link
              to="/services/full-mouth-rehabilitation"
              className="text-gold-300 mt-6 inline-flex min-h-11 items-center gap-2 font-semibold hover:text-white"
            >
              Compare with Full Mouth Rehabilitation
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </section>

        <section aria-labelledby="full-arch-stages" className="space-y-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="full-arch-stages" className="font-serif text-4xl">
              Possible Provisional Healing and Final Stages
            </h2>
            <p className="mt-5 leading-7 text-gray-400">
              A case may include examination, diagnostics, agreed treatment stages, a provisional
              phase, healing review, a final restoration, and maintenance. These are possible
              stages, not a promise of timing, visit count, or a particular restoration.
            </p>
          </div>
          <PatientStagesIllustration />
        </section>

        <section aria-labelledby="full-arch-questions" className="grid gap-6 md:grid-cols-3">
          {[
            [
              'Cleaning access',
              'How would I clean around and beneath the proposed restoration, and which tools might be discussed after treatment?',
            ],
            [
              'Speech and smile',
              'How might tooth position, restoration space, smile, and speech be assessed during planning and review?',
            ],
            [
              'Maintenance',
              'Which professional reviews, gum checks, bite reviews, and local follow-up may be needed over time?',
            ],
          ].map(([title, text]) => (
            <article key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <CheckCircle2 aria-hidden="true" className="text-gold-400 h-6 w-6" />
              <h2 className="mt-4 text-xl font-semibold">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-gray-400">{text}</p>
            </article>
          ))}
        </section>

        <section aria-labelledby="published-full-arch-case">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="published-full-arch-case" className="font-serif text-4xl">
              Published Educational Case
            </h2>
          </div>
          <div className="mx-auto mt-8 max-w-[600px]">
            <PublishedCaseSlider
              caseLabel="published full arch implant rehabilitation case"
              images={fullArchPublishedCaseImages}
              journalName="Case Reports in Dentistry"
              authors="Khanh Long Nguyen, Quang Khanh Chu, Duc Tien Doan, and Thanh Tung Nguyen"
              articleUrl="https://pmc.ncbi.nlm.nih.gov/articles/PMC12721729/"
            />
          </div>
        </section>

        <section
          aria-labelledby="full-arch-related"
          className="rounded-3xl border border-white/10 bg-black/20 p-7 sm:p-9"
        >
          <h2 id="full-arch-related" className="font-serif text-3xl">
            Related Treatment Guides
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {[
              ['Complex Full Mouth Rehabilitation', '/services/full-mouth-rehabilitation'],
              ['Dental Implant Planning', '/services/dental-implants'],
              ['HS Dental Cases', '/gallery'],
              ['Get a second opinion before major dental work', '/services/second-opinion/'],
            ].map(([label, path]) => (
              <Link
                key={path}
                to={path}
                className="text-gold-300 border-gold-400/30 inline-flex min-h-11 items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold hover:border-white/40 hover:text-white"
              >
                {label} <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            ))}
          </div>
          <div className="mt-8 border-t border-white/10 pt-7">
            <h3 className="text-xl font-semibold">General Patient Information Source</h3>
            <a
              href="https://www.guysandstthomas.nhs.uk/health-information/dental-implants"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-300 mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-white"
            >
              Guy&apos;s and St Thomas&apos; dental implant information
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
            </a>
            <p className="mt-2 text-sm leading-6 text-gray-400">
              General education only; individual treatment decisions require examination.
            </p>
          </div>
        </section>
      </div>
    </ServiceRecordsFirstPage>
  );
}
