import { trackPhoneClick, trackWhatsAppClick } from '@/lib/analytics';
import { Helmet } from 'react-helmet-async';
import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ClipboardList } from 'lucide-react';
import clinic from '@/data/clinic.json';
import { assessmentPath, complexCaseCopy, referralPath, saudiVisitPath } from '@/data/complex-case';
import { DEFAULT_OG_IMAGE, buildBreadcrumbJsonLd, buildHreflangTags } from '@/lib/seo';

const linkStyle =
  'text-gold-300 inline-flex min-h-11 items-center underline underline-offset-4 hover:text-white';

export default function ComplexCasePage() {
  const { pathname, hash } = useLocation();
  const summary = useRef<HTMLElement>(null);
  const ar = pathname.toLowerCase().startsWith('/ar/');
  const prefix = ar ? '/ar' : '';
  const isReferral = pathname.toLowerCase().replace(/\/+$/, '').endsWith('/refer-a-patient');
  const copy = complexCaseCopy[ar ? 'ar' : 'en'];
  const page = isReferral ? copy.referral : copy.assessment;
  const { common } = copy;
  const path = prefix + (isReferral ? referralPath : assessmentPath);
  const canonical = clinic.website + path;
  const home = ar ? '/ar/' : '/';
  const whatsapp = `https://wa.me/${clinic.bookingPhone.slice(1)}?text=${encodeURIComponent(page.message)}`;

  useEffect(() => {
    if (hash !== '#summary') return;
    const frame = window.requestAnimationFrame(() => summary.current?.scrollIntoView());
    return () => window.cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <article className={`mx-auto max-w-6xl px-5 pb-20 sm:px-8 ${ar ? 'pt-10 sm:pt-16' : 'pt-14 sm:pt-20'}`}>
      <Helmet>
        <style>{`@media print {
          @page { margin: 15mm; }
          html, body { background: white !important; color: black !important; }
          #root > div:has(#main) > :not(#main) { display: none !important; }
          #root > div:has(#main), #main, #main > article { display: block; min-height: auto; padding: 0 !important; background: white !important; }
          #summary { break-inside: avoid; }
        }`}</style>
        <title>{page.title}</title>
        <meta name="description" content={page.intro} />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonical} />
        {buildHreflangTags(canonical).map((tag) => (
          <link key={tag.hrefLang} {...tag} />
        ))}
        <meta property="og:title" content={page.title} />
        <meta property="og:description" content={page.intro} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={DEFAULT_OG_IMAGE} />
        <meta property="og:image:alt" content={clinic.name} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={ar ? clinic.arabic.name : clinic.name} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={page.title} />
        <meta name="twitter:description" content={page.intro} />
        <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
        <script type="application/ld+json">
          {JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: common.home, path: prefix || '/' },
              { name: page.heading, path: path.slice(0, -1) },
            ])
          )}
        </script>
      </Helmet>

      <header className="max-w-4xl border-b border-white/10 pb-9 print:hidden">
        <Link className={`${linkStyle} mb-4 text-sm`} to={home}>
          {common.home}
        </Link>
        <p className="text-gold-300 mb-4 text-sm font-semibold">{common.clinic}</p>
        <h1
          className={`text-4xl leading-tight font-bold text-balance sm:text-5xl lg:text-6xl ${ar ? 'leading-[1.4]' : 'font-serif'}`}
        >
          {page.heading}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-gray-300">{page.intro}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
          <a
            href={whatsapp} onClick={() => trackWhatsAppClick(ar ? 'consult_ar' : 'consult_en')}
            className="bg-gold-400 text-dark-950 inline-flex min-h-12 items-center rounded-xl px-5 py-2.5 font-bold hover:bg-white"
          >
            {page.action}
          </a>
          <a href="#summary" className={linkStyle}>
            {common.sample}
          </a>
        </div>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-300">{common.private}</p>
      </header>

      <div className="mt-9 grid gap-10 lg:grid-cols-[1fr_1.12fr] print:mt-0 print:block">
        <ol className="divide-y divide-white/10 print:hidden">
          {page.steps.map(([heading, body], index) => (
            <li key={heading} className="grid grid-cols-[2rem_1fr] gap-3 py-5 first:pt-0">
              <span className="text-gold-300 pt-1 font-semibold" aria-hidden="true">
                {ar ? ['١', '٢', '٣'][index] : index + 1}
              </span>
              <div>
                <h2 className={`text-xl font-bold ${ar ? '' : 'font-serif'}`}>{heading}</h2>
                <p className="mt-2 leading-7 text-gray-300">{body}</p>
              </div>
            </li>
          ))}
        </ol>

        <section
          ref={summary}
          id="summary"
          aria-labelledby="summary-heading"
          className="scroll-mt-28 rounded-xl bg-[#f4ecdc] p-5 text-[#232019] sm:p-8 print:border print:border-black print:bg-white print:text-black"
        >
          <p className="mb-2 flex items-center gap-2 text-sm font-bold text-[#624916]">
            <ClipboardList className="size-4 shrink-0" aria-hidden="true" /> {common.exampleLabel}
          </p>
          <h2 id="summary-heading" className={`text-2xl font-bold text-[#232019]! ${ar ? '' : 'font-serif'}`}>
            {common.sampleHeading}
          </h2>
          <dl className="mt-4 divide-y divide-black/15">
            {common.example.map(([heading, body]) => (
              <div key={heading} className="py-3">
                <dt className="font-bold">{heading}</dt>
                <dd className="mt-1 text-sm leading-7">{body}</dd>
              </div>
            ))}
          </dl>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 print:hidden"
          >
            {common.printable}
          </button>
        </section>
      </div>

      <footer className="mt-9 border-t border-white/10 pt-4 print:hidden">
        <div className="flex flex-wrap gap-x-6 gap-y-1">
          <Link to={prefix + (isReferral ? assessmentPath : referralPath)} className={linkStyle}>
            {isReferral ? common.patient : common.dentist}
          </Link>
          <Link to={prefix + saudiVisitPath} className={linkStyle}>
            {common.travel}
          </Link>
          <a href={`tel:${clinic.bookingPhone}`} onClick={() => trackPhoneClick(ar ? 'consult_ar' : 'consult_en')} className={linkStyle}>
            {common.contact}
          </a>
          <Link to="/privacy-policy/" hrefLang="en" className={linkStyle}>
            {common.privacy}
          </Link>
        </div>
        <p className="mt-3 text-sm leading-6 text-gray-300">{common.urgent}</p>
      </footer>
    </article>
  );
}
