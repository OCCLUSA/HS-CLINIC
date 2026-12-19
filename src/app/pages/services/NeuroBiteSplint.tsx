import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import splintImage from '@/assets/editorial/neuro-bite-splint.webp';
import sensorImage from '@/assets/editorial/neuro-bite-sensor-illustration.webp';
import anatomicalReference from '@/assets/editorial/neuro-bite-anatomical-reference.webp';
import jawViews from '@/assets/editorial/neuro-bite-jaw-views.webp';
import referencePosition from '@/assets/editorial/neuro-bite-reference-position.webp';
import comparisonPosition from '@/assets/editorial/neuro-bite-comparison-position.webp';
import jawTracing from '@/assets/editorial/neuro-bite-jaw-tracing.webp';
import {
  CLINIC_ID,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  SEO,
  SITE_NAME,
  buildBreadcrumbJsonLd,
  buildHreflangTags,
} from '@/lib/seo';

const heading = 'Customized Neuro-Bite Splint';
const seo = SEO.neuroBiteSplint;
const introduction =
  'Neuro-Bite is HS Clinic’s name for a custom-fitted occlusal splint offered to selected patients after examination. It is a removable appliance worn over the teeth that can protect them and may help patients manage clenching habits.';
const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: heading, path: '/services/neuro-bite-splint' },
];
const pageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: heading,
  description: introduction,
  url: seo.canonical,
  inLanguage: 'en',
  publisher: { '@id': CLINIC_ID },
};

export default function NeuroBiteSplint() {
  return (
    <div className="bg-dark-950 min-h-screen px-4 pt-28 pb-20 text-white sm:px-6 lg:px-8">
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={seo.canonical} />
        {buildHreflangTags(seo.canonical).map((tag) => (
          <link key={tag.hrefLang} {...tag} />
        ))}
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:url" content={seo.canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:image" content={DEFAULT_OG_IMAGE} />
        <meta property="og:image:alt" content={DEFAULT_OG_IMAGE_ALT} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
        <meta name="twitter:image:alt" content={DEFAULT_OG_IMAGE_ALT} />
        <script type="application/ld+json">{JSON.stringify(pageSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(buildBreadcrumbJsonLd(breadcrumbs))}</script>
      </Helmet>

      <article className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-gray-400">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link to="/">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/services">Services</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-gold-300">{heading}</li>
          </ol>
        </nav>
        <h1 className="text-balance font-serif text-4xl font-bold sm:text-6xl">{heading}</h1>
        <p className="mt-5 mb-8 text-lg leading-8 text-gray-200">{introduction}</p>

        <section aria-labelledby="splint-example" className="border-t border-white/10 py-7">
          <h2 id="splint-example" className="font-serif text-3xl">What a customized splint looks like</h2>
          <p className="mt-4 leading-7 text-gray-300">
            A Neuro-Bite splint is made to fit a patient’s teeth. The images below show a removable
            splint and examples of records a clinician may review in selected cases. Which records
            are useful depends on the examination. Symptoms, medical history and examination findings
            guide the discussion about treatment.
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <figure className="overflow-hidden rounded-2xl border border-white/10">
              <div className="grid min-h-52 place-items-center bg-black p-3">
                <img src={splintImage} alt="Clear horseshoe-shaped dental splint" width={1086} height={1448} className="h-auto w-full max-w-64" />
              </div>
              <figcaption className="px-4 py-3 text-sm leading-6 text-gray-300">
                A clear, removable occlusal splint viewed from above.
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-2xl border border-white/10">
              <div className="grid min-h-52 place-items-center bg-black p-3">
                <img src={sensorImage} alt="Illustration showing four sensors near the temples and cheeks" width={1122} height={1402} loading="lazy" className="h-auto w-full max-w-64" />
              </div>
              <figcaption className="px-4 py-3 text-sm leading-6 text-gray-300">
                Illustration of surface sensor placement near the temples and cheeks. The examination
                guides which records are useful.
              </figcaption>
            </figure>
          </div>
        </section>

        <section aria-labelledby="splint-follow-up" className="border-t border-white/10 py-7">
          <h2 id="splint-follow-up" className="font-serif text-3xl">Fitting and follow-up</h2>
          <p className="mt-4 leading-7 text-gray-300">
            Its design aims to avoid lasting changes to the teeth or bite. It needs professional
            fitting and follow-up. If pain increases or your bite feels different while using it,
            stop wearing it and contact your dentist for reassessment.
          </p>
        </section>

        <section aria-labelledby="splint-jaw-records" className="border-t border-white/10 py-7">
          <h2 id="splint-jaw-records" className="font-serif text-3xl">How jaw records can be reviewed</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <figure className="overflow-hidden rounded-2xl border border-white/10">
              <div className="grid min-h-72 place-items-center bg-black p-3">
                <img
                  src={anatomicalReference}
                  alt="Side view of a digital skull showing the upper teeth and lower jaw"
                  width={450}
                  height={425}
                  loading="lazy"
                  className="h-auto w-full max-w-80"
                />
              </div>
              <figcaption className="px-4 py-3 text-sm leading-6 text-gray-300">
                Side view of a digital jaw model used as an anatomical reference.
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-2xl border border-white/10">
              <div className="grid min-h-72 place-items-center bg-black p-3">
                <img src={jawViews} alt="Front and oblique views of a digital skull and teeth" width={1122} height={1402} loading="lazy" className="h-auto w-full max-w-64" />
              </div>
              <figcaption className="px-4 py-3 text-sm leading-6 text-gray-300">
                Three views of a 3D model showing the jaw and teeth from different angles.
              </figcaption>
            </figure>
          </div>
          <figure className="mt-5 overflow-hidden rounded-2xl border border-white/10">
            <div className="grid grid-cols-2 items-end gap-3 bg-black p-3 text-center sm:grid-cols-3">
              <div>
                <img src={referencePosition} alt="Side view of a jaw model in the reference position" width={569} height={667} loading="lazy" className="mx-auto h-auto w-full max-w-56" />
                <p className="mt-2 text-xs text-gray-300">Reference position</p>
              </div>
              <div>
                <img src={comparisonPosition} alt="Side view of a jaw model in the comparison position" width={588} height={647} loading="lazy" className="mx-auto h-auto w-full max-w-56" />
                <p className="mt-2 text-xs text-gray-300">Comparison position</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <img src={jawTracing} alt="Line tracing of jaw joint outlines on a grid" width={412} height={276} loading="lazy" className="mx-auto h-auto w-full max-w-56" />
                <p className="mt-2 text-xs text-gray-300">Tracing from the comparison</p>
              </div>
            </div>
            <figcaption className="px-4 py-3 text-sm leading-6 text-gray-300">
              Digital jaw views and a tracing shown together for comparison. The clinician interprets
              the records in the context of the examination.
            </figcaption>
          </figure>
        </section>

        <section aria-labelledby="splint-research" className="border-t border-white/10 py-7">
          <h2 id="splint-research" className="font-serif text-3xl">What research says about splints</h2>
          <p className="mt-4 leading-7 text-gray-300">
            A 2024 Cochrane review found that occlusal splints may reduce chewing-muscle pain
            compared with receiving no treatment, but the evidence was very uncertain. The review
            concerns occlusal splints generally.
          </p>
          <ul className="mt-4 space-y-2 text-gold-300">
            <li>
              <a className="underline underline-offset-4 hover:text-white" href="https://www.nidcr.nih.gov/health-info/tmd">
                NIDCR patient guidance on TMD
              </a>
            </li>
            <li>
              <a className="underline underline-offset-4 hover:text-white" href="https://www.cochrane.org/evidence/CD012850_what-are-benefits-and-risks-occlusal-treatment-people-temporomandibular-jaw-joint-disorders">
                Cochrane review of occlusal treatment for TMD
              </a>
            </li>
          </ul>
        </section>

        <section aria-labelledby="splint-assessment" className="border-t border-white/10 pt-7">
          <h2 id="splint-assessment" className="font-serif text-3xl">Start with an examination</h2>
          <p className="mt-4 leading-7 text-gray-300">
            A splint is only one option and suits some patients. A clinician reviews your symptoms,
            history and examination findings when discussing which options may suit you.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Link to="/contact" className="bg-gold-400 text-dark-950 rounded-xl px-5 py-3 font-bold hover:bg-white">
              Book a consultation
            </Link>
            <Link to="/services/tmj-tmd-treatment" className="text-gold-300 underline underline-offset-4 hover:text-white">
              Jaw pain and TMD assessment
            </Link>
          </div>
        </section>
      </article>
    </div>
  );
}
