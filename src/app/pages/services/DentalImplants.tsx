import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { ServiceRecordsFirstPage } from '@/app/components/services/ServiceRecordsFirstPage';
import type { ServiceRecordsFirstContent } from '@/app/components/services/ServiceRecordsFirstPage';
import { FullArchLayersIllustration } from '@/app/components/services/RehabilitationIllustrations';
import { SEO } from '@/lib/seo';
import implantPlanImage from '@/assets/editorial/dr-haitham-implant-planning-dental-implants-cairo-egypt.webp';
import cbctImage from '@/assets/editorial/dr-haitham-cbct-implant-planning-egypt-middle-east.webp';
import fullArchProstheses from '@/assets/editorial/full-arch-implant-prostheses.webp';
import singleToothSite from '@/assets/editorial/single-tooth-implant-site.webp';
import singleToothIntermediate from '@/assets/editorial/single-tooth-implant-intermediate.webp';
import singleToothRestoration from '@/assets/editorial/single-tooth-implant-restoration.webp';
import singleToothRadiograph from '@/assets/editorial/single-tooth-implant-radiograph.webp';

const singleToothCasePhotos = [
  { src: singleToothSite, alt: 'Occlusal view of the single-tooth implant site between adjacent teeth', width: 1414, height: 2329 },
  { src: singleToothIntermediate, alt: 'Occlusal view of a component at the single-tooth implant site', width: 1263, height: 2373 },
];

const content: ServiceRecordsFirstContent = {
  seo: SEO.dentalImplants,
  breadcrumbLabel: 'Dental Implants',
  heading: 'Dental Implant Planning in Cairo',
  introduction:
    'Patients may ask about replacing one missing tooth, several missing teeth, or supporting a larger dental restoration. Each situation requires a separate assessment of health, anatomy, remaining teeth, gums, bite, prosthetic design, hygiene, risks, and maintenance.',
  clinicalBoundary:
    'Your dentist needs to examine your teeth, gums and bone and review any appropriate records before advising on implant suitability, risks or alternatives.',
  records: [
    {
      title: 'Existing dental images',
      description: 'A panoramic X-ray or CBCT only if you already have one.',
    },
    {
      title: 'Mouth photographs',
      description: 'Clear views of your smile, teeth, and the area you want reviewed.',
    },
    {
      title: 'Health information',
      description: 'Relevant conditions, medicines, allergies, and smoking history.',
    },
    {
      title: 'Previous treatment notes',
      description: 'Implant cards, crown details, or a recent dentist summary if available.',
    },
  ],
  faqs: [
    {
      question: 'Can my records confirm that I can have a dental implant?',
      answer:
        'No. Records can support a preliminary discussion, but implant suitability requires examination and appropriate diagnostic review by a clinician.',
    },
    {
      question: 'Do I need a new CBCT before contacting the clinic?',
      answer:
        'No. Send only imaging you already have. A clinician can advise whether additional imaging is appropriate after reviewing your history and examination needs.',
    },
    {
      question: 'Is the preliminary review a treatment plan or final estimate?',
      answer:
        'No. It can organise questions and possible visit stages. A final plan and estimate depend on examination, diagnostic findings, and clinician review.',
    },
  ],
};

export default function DentalImplants() {
  return (
    <ServiceRecordsFirstPage
      content={content}
      recordsSource="dental_implants"
      ctaLabel="Start a WhatsApp records review"
      caseLink={{ sectionId: 'implant-cases', label: 'See implant cases' }}
    >
      <div className="space-y-16">
        <section id="implant-cases" aria-labelledby="implant-case-images" className="scroll-mt-28 space-y-5">
          <header className="max-w-3xl">
            <h2 id="implant-case-images" className="font-serif text-3xl sm:text-4xl">Dental implant cases and restorations</h2>
            <p className="mt-4 leading-7 text-gray-300">
              These images show examples of implant restorations and selected stages from
              individual cases. Your examination helps guide which options and timing are
              appropriate for you.
            </p>
          </header>
          <div className="grid items-start gap-5 lg:grid-cols-2">
            <article aria-labelledby="implant-full-arch-example" className="rounded-2xl border border-white/10 p-5">
              <h3 id="implant-full-arch-example" className="font-serif text-2xl">Full-arch implant prostheses</h3>
              <figure className="mt-4">
                <div className="flex h-60 items-center justify-center overflow-hidden rounded-xl bg-black">
                  <img
                    src={fullArchProstheses}
                    alt="Two full-arch implant prostheses with replacement teeth, pink gum contours and visible metal connectors"
                    width={800}
                    height={476}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </div>
                <figcaption className="mt-3 text-sm leading-6 text-gray-300">
                  An example of full-arch replacement teeth shown outside the mouth.
                </figcaption>
              </figure>
            </article>
            <article aria-labelledby="implant-single-tooth" className="rounded-2xl border border-white/10 p-5">
              <h3 id="implant-single-tooth" className="font-serif text-2xl">Single-tooth implant restoration</h3>
              <figure className="mt-4">
                <div className="grid h-60 grid-cols-2 grid-rows-1 gap-2 overflow-hidden rounded-xl bg-black">
                  <img
                    src={singleToothRadiograph}
                    alt="Dental X-ray showing an implant and its restoration next to a neighbouring tooth"
                    width={1600}
                    height={1200}
                    className="h-full min-h-0 w-full object-contain"
                  />
                  <img
                    src={singleToothRestoration}
                    alt="Clinical photograph of the replacement tooth between the adjacent teeth"
                    width={1227}
                    height={2160}
                    className="h-full min-h-0 w-full object-contain"
                  />
                </div>
                <figcaption className="mt-3 text-sm leading-6 text-gray-300">
                  An X-ray of the implant and a clinical photograph of the finished replacement tooth.
                </figcaption>
              </figure>
              <details className="mt-4 border-t border-white/10 pt-3">
                <summary className="cursor-pointer py-2 text-sm font-semibold text-gold-300 hover:text-white">
                  View earlier stages (clinical close-ups)
                </summary>
                <ul className="mt-3 grid grid-cols-2 items-center gap-3 rounded-xl bg-black p-3">
                  {singleToothCasePhotos.map(({ src, alt, width, height }) => (
                    <li key={src}>
                      <img src={src} alt={alt} width={width} height={height} loading="lazy" className="mx-auto max-h-72 max-w-full object-contain" />
                    </li>
                  ))}
                </ul>
              </details>
            </article>
          </div>
        </section>

        <section
          aria-labelledby="implant-situations"
          className="grid items-center gap-10 lg:grid-cols-2"
        >
          <div>
            <p className="text-gold-300 text-sm font-semibold tracking-[0.2em] uppercase">
              Different questions need different plans
            </p>
            <h2 id="implant-situations" className="mt-4 font-serif text-4xl">
              One Tooth Several Teeth or a Full Arch
            </h2>
            <p className="mt-5 leading-7 text-gray-300">
              Replacing one missing tooth, several teeth, or supporting a larger restoration are
              different clinical and prosthetic questions. Planning considers the remaining teeth,
              gums, bone, bite, available space, cleaning access, health information, alternatives,
              risks, and long-term maintenance.
            </p>
            <p className="mt-4 leading-7 text-gray-400">
              A website or records review cannot select an implant design, number, position,
              material, loading approach, or treatment sequence. Those decisions require examination
              and appropriate diagnostics.
            </p>
          </div>
          <FullArchLayersIllustration />
        </section>

        <section aria-labelledby="implant-gum-health" className="max-w-3xl">
          <h2 id="implant-gum-health" className="font-serif text-3xl">
            Gum health and the appearance of an implant restoration
          </h2>
          <p className="mt-4 leading-7 text-gray-300">
            During planning, Dr. Haitham Sharshar considers the gums and bone around a missing tooth
            together with the shape and position of the proposed replacement tooth. The examination
            helps guide discussion about whether the gums need care first, how the replacement could
            look alongside the surrounding teeth, and how to clean and maintain it.
          </p>
          <Link to="/about" className="mt-4 inline-block text-gold-300 underline underline-offset-4 hover:text-white">
            About Dr. Haitham Sharshar
          </Link>
        </section>

        <section aria-labelledby="implant-planning-visuals" className="space-y-8">
          <div>
            <p className="text-gold-300 text-sm font-semibold tracking-[0.2em] uppercase">
              Implant planning in context
            </p>
            <h2 id="implant-planning-visuals" className="mt-3 font-serif text-3xl">
              Records, anatomy, and restorative design are reviewed together
            </h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            <figure className="overflow-hidden rounded-3xl border border-white/10 bg-black/30">
              <img
                src={implantPlanImage}
                alt="Dr. Haitham Sharshar reviewing a digital implant plan on a screen"
                width="1536"
                height="1024"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </figure>
            <figure className="overflow-hidden rounded-3xl border border-white/10 bg-black/30">
              <img
                src={cbctImage}
                alt="Dr. Haitham Sharshar reviewing a CBCT scan of the jaw for implant planning"
                width="1536"
                height="1024"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </figure>
          </div>
        </section>

        <section
          aria-labelledby="implant-related-guides"
          className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 sm:p-9"
        >
          <h2 id="implant-related-guides" className="font-serif text-3xl">
            Related Treatment Guides
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {[
              ['Complex Full Mouth Rehabilitation', '/services/full-mouth-rehabilitation'],
              ['Gum disease and periodontal treatment', '/services/periodontal-treatment/'],
              ['Full Arch Implant Rehabilitation', '/services/full-arch-rehabilitation'],
              ['HS Dental Cases', '/gallery'],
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
              General education only; individual implant decisions require examination.
            </p>
          </div>
        </section>
      </div>
    </ServiceRecordsFirstPage>
  );
}
