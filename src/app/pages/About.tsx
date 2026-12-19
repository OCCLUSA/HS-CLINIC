import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { AboutProfileHero } from '@/app/components/AboutProfileHero';
import portrait from '@/assets/editorial/dr-haitham-sharshar-portrait.webp';
import clinic from '@/data/clinic.json';
import { clinicianReading, michiganSplintPublication } from '@/data/patient-guides';
import {
  ArrowRight,
  FileSearch,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import {
  SEO,
  SITE_NAME,
  CLINIC_ID,
  CLINIC_NAME,
  CLINICIAN_ID,
  CLINICIAN_NAME,
  buildBreadcrumbJsonLd,
  buildClinicianJsonLd,
  buildLocalBusinessJsonLd,
  CLINIC_ADDRESS,
  buildHreflangTags,
} from '@/lib/seo';

const principles = [
  {
    icon: Stethoscope,
    title: 'Examination before decisions',
    text: 'Website information and remote records can organise questions. Diagnosis and treatment decisions require clinician review and appropriate examination.',
  },
  {
    icon: FileSearch,
    title: 'Records used as support',
    text: 'Dr. Sharshar reviews relevant images, scans and bite records alongside your history and examination findings.',
  },
  {
    icon: HeartHandshake,
    title: 'Patient questions and consent',
    text: 'Options, alternatives, risks, timing, limitations, and aftercare are part of the discussion before treatment consent.',
  },
  {
    icon: ShieldCheck,
    title: 'Individual treatment plans',
    text: 'Visit schedules and treatment outcomes vary. Your clinician will discuss what is realistic for your situation and what may need review over time.',
  },
] as const;

export function About() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ]);
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: SEO.about.title,
    description: SEO.about.description,
    url: SEO.about.canonical,
    inLanguage: 'en',
    about: {
      '@id': CLINICIAN_ID,
      name: CLINICIAN_NAME,
    },
    publisher: { '@id': CLINIC_ID, name: CLINIC_NAME },
  };
  const clinicianSchema = buildClinicianJsonLd();
  const clinicSchema = buildLocalBusinessJsonLd();

  return (
    <div className="bg-dark-950 min-h-screen text-white">
      <Helmet>
        <title>{SEO.about.title}</title>
        <meta name="description" content={SEO.about.description} />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={SEO.about.canonical} />
        {buildHreflangTags(SEO.about.canonical).map((tag) => (
          <link key={tag.hrefLang} {...tag} />
        ))}
        <meta property="og:title" content={SEO.about.title} />
        <meta property="og:description" content={SEO.about.description} />
        <meta property="og:url" content={SEO.about.canonical} />
        <meta property="og:image" content={new URL(portrait, SEO.about.canonical).href} />
        <meta property="og:image:alt" content={CLINICIAN_NAME} />
        <meta property="og:type" content="profile" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={SEO.about.title} />
        <meta name="twitter:description" content={SEO.about.description} />
        <meta name="twitter:image" content={new URL(portrait, SEO.about.canonical).href} />
        <script type="application/ld+json">{JSON.stringify(pageSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(clinicianSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(clinicSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumb)}</script>
      </Helmet>

      <section className="relative overflow-hidden px-4 pt-28 pb-12 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(197,165,90,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(197,165,90,0.04)_1px,transparent_1px)] bg-[size:3rem_3rem]" />
        <div className="bg-gold-400/10 absolute top-0 left-1/2 h-80 w-[44rem] max-w-full -translate-x-1/2 rounded-full blur-[150px]" />
        <div className="relative mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-10 text-sm text-gray-400">
            <ol className="flex items-center gap-2">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-gold-300">About</li>
            </ol>
          </nav>
          <AboutProfileHero language="en">
            <p className="text-lg leading-8 text-gray-200">
              {CLINICIAN_NAME} leads {CLINIC_NAME} in Zahraa El Maadi, Cairo. His clinical work
              includes gum treatment, cosmetic gum surgery, dental implant planning, esthetic
              restorations, porcelain veneers, and digital smile design. For patients with
              temporomandibular disorders (TMD), he discusses conservative care and may recommend
              a custom-fitted Neuro-Bite splint after examination.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link to="/contact" className="bg-gold-400 text-dark-950 inline-flex min-h-12 items-center gap-3 rounded-xl px-5 py-2.5 font-bold hover:bg-white">
                Book a consultation <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <a href="#about-treatment-guides" className="inline-flex min-h-11 items-center text-gold-300 underline underline-offset-4 hover:text-white">
                Explore treatment options
              </a>
            </div>
          </AboutProfileHero>

          <section className="mt-10 border-t border-white/10 pt-6" aria-labelledby="about-clinic-location">
            <h2 id="about-clinic-location" className="flex items-center gap-2 font-serif text-2xl">
              <MapPin aria-hidden="true" className="text-gold-400 h-5 w-5" /> Clinic location
            </h2>
            <p className="mt-3 leading-7 text-gray-300">{CLINIC_ADDRESS}</p>
            <p className="leading-7 text-gray-300">{clinic.entrance}</p>
            <a className="mt-2 inline-flex min-h-11 items-center text-gold-300 underline underline-offset-4 hover:text-white" href={`tel:${clinic.bookingPhone}`}>
              Call {clinic.bookingPhone}
            </a>
          </section>
        </div>
      </section>

      <section className="border-y border-white/10 bg-black/20 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-serif text-3xl md:text-4xl">What to expect at your consultation</h2>
          <p className="mt-4 max-w-[65ch] leading-7 text-gray-300">
            At your visit, Dr. Sharshar starts by listening to what is troubling you. He reviews
            your history, examines your teeth and jaw, and explains which records may help.
            You can then discuss your options, their risks and alternatives, and what follow-up
            would involve.
          </p>
          <div className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {principles.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="border-t border-white/10 pt-5">
                  <Icon aria-hidden="true" className="text-gold-400 h-6 w-6" />
                  <h3 className="mt-5 font-serif text-2xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-400">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section id="about-treatment-guides" className="scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8" aria-labelledby="about-treatment-guides-title">
        <div className="mx-auto max-w-7xl">
          <h2 id="about-treatment-guides-title" className="font-serif text-3xl">Treatment guides</h2>
        <ul className="mt-5 space-y-2 text-gold-300">
          <li><Link to="/services/periodontal-treatment/" className="underline underline-offset-4 hover:text-white">Gum disease and periodontal treatment</Link></li>
          <li><Link to="/services/porcelain-veneers/" className="underline underline-offset-4 hover:text-white">Porcelain veneers and esthetic restorations</Link></li>
          <li>
            <Link to="/services/dental-implants" className="underline underline-offset-4 hover:text-white">
              Dental implant planning
            </Link>
          </li>
          <li>
            <Link to="/services/tmj-tmd-treatment" className="underline underline-offset-4 hover:text-white">
              Conservative care for jaw pain and TMD
            </Link>
          </li>
          <li>
            <Link to="/services/neuro-bite-splint" className="underline underline-offset-4 hover:text-white">
              Customized Neuro-Bite splint
            </Link>
          </li>
        </ul>
          <Link to="/send-your-records" className="mt-5 inline-flex min-h-11 items-center text-gold-300 underline underline-offset-4 hover:text-white">
            Start with records
          </Link>
        </div>
      </section>
      <section className="border-t border-white/10 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-serif text-3xl">Research and dental education</h2>
          <article className="mt-6 max-w-3xl border-b border-white/10 pb-6">
            <h3 className="font-serif text-2xl">{michiganSplintPublication.en.heading}</h3>
            <p className="mt-2 text-sm text-gold-300">{michiganSplintPublication.journal}</p>
            <p className="mt-3 leading-7 text-gray-300">{michiganSplintPublication.en.description}</p>
            <p className="mt-3 leading-7 text-gray-300">{michiganSplintPublication.en.patientContext}</p>
            <a className="mt-4 inline-flex min-h-11 items-center text-gold-300 underline underline-offset-4 hover:text-white" href={michiganSplintPublication.href}>
              {michiganSplintPublication.en.link}
            </a>
          </article>
          <p className="mt-4 max-w-3xl leading-7 text-gray-300">
            Dr. Sharshar co-authored a study in the Journal of Dental Education on using virtual reality
            to teach tooth preparation for restorative dentistry. You can also read about how dentists
            evaluate tooth colour when planning front-tooth restorations.
          </p>
          <ul className="mt-4 space-y-3">
            {clinicianReading.map(({ label, href }) => (
              <li key={href}><a className="text-gold-300 underline underline-offset-4 hover:text-white" href={href}>{label}</a></li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
