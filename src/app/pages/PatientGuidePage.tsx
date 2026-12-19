import { trackPhoneClick, trackWhatsAppClick } from '@/lib/analytics';
import { ClinicianBackground } from '@/app/components/home/ClinicianBackground';
import { CaseLibrary } from './HsDentalCases';
import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useLocation } from 'react-router-dom';
import { AboutProfileHero } from '@/app/components/AboutProfileHero';
import portrait from '@/assets/editorial/dr-haitham-sharshar-portrait.webp';
import clinic from '@/data/clinic.json';
import { assessmentPath, referralPath, saudiVisitPath } from '@/data/complex-case';
import { arabicGuides, englishGuides, type GuideLink } from '@/data/patient-guides';
import {
  CLINIC_ID, CLINICIAN_ID, DEFAULT_OG_IMAGE, DEFAULT_OG_IMAGE_ALT, SITE_NAME,
  buildBreadcrumbJsonLd, buildClinicianJsonLd, buildHreflangTags, buildLocalBusinessJsonLd,
} from '@/lib/seo';

const primaryAction = 'bg-gold-400 text-dark-950 inline-flex min-h-12 items-center rounded-xl px-5 py-2.5 font-bold hover:bg-white';
const textLink = 'text-gold-300 underline decoration-gold-400/50 underline-offset-4 hover:text-white';

function GuideLinks({ links }: { links: GuideLink[] }) {
  return (
    <ul className="space-y-3">
      {links.map(({ label, href, language }) => (
        <li key={href}>
          {href.startsWith('/') ? (
            <Link to={href} hrefLang={language} className={textLink}>{label}</Link>
          ) : (
            <a href={href} hrefLang={language} className={textLink}>{label}</a>
          )}
        </li>
      ))}
    </ul>
  );
}

function ArabicLocation({ showMap = false }: { showMap?: boolean }) {
  const [mapLoaded, setMapLoaded] = useState(false);
  const building = clinic.streetAddress.split(',')[0];
  return (
    <section className="mt-10 rounded-2xl border border-white/10 bg-dark-900 p-6 sm:p-8" aria-labelledby="clinic-location">
      <h2 id="clinic-location" className="text-2xl font-bold">عنوان العيادة</h2>
      <address className="mt-3 space-y-1 leading-8 text-gray-200 not-italic">
        <p><bdi dir="ltr">{building}</bdi>، {clinic.arabic.addressArea}</p>
        <p>{clinic.arabic.entrance}</p>
      </address>
      <div className="mt-5 flex flex-wrap items-center gap-5">
        <a className={primaryAction} onClick={() => trackWhatsAppClick('contact_ar')}
          href={`https://wa.me/${clinic.bookingPhone.slice(1)}?text=${encodeURIComponent('أهلًا، ممكن أعرف المواعيد المتاحة للكشف؟')}`}>اسأل عن المواعيد على واتساب</a>
        <a onClick={() => trackPhoneClick('contact_ar')} className={`${primaryAction} gap-2`} href={`tel:${clinic.bookingPhone}`}><span>اتصل للحجز</span> <bdi dir="ltr">{clinic.bookingPhone}</bdi></a>
        <a className={textLink} href={clinic.mapsUrl}>الاتجاهات على الخريطة</a>
        {showMap && !mapLoaded && (
          <button type="button" className={textLink} onClick={() => setMapLoaded(true)}>اعرض الخريطة هنا</button>
        )}
      </div>
      {showMap && mapLoaded && (
        <iframe className="mt-6 block w-full rounded-xl border-0" allowFullScreen height="350" src={clinic.mapsEmbedUrl}
          title="موقع عيادة د. هيثم شرشر في زهراء المعادي" referrerPolicy="strict-origin-when-cross-origin" loading="lazy" />
      )}
    </section>
  );
}

export default function PatientGuidePage() {
  const { pathname } = useLocation();
  const path = pathname.toLowerCase().replace(/\/+$/, '') + '/';
  const arabic = path.startsWith('/ar/');
  const page = (arabic ? arabicGuides : englishGuides)[path];
  const canonical = clinic.website + path;
  const isHome = path === '/ar/';
  const isAbout = path === '/ar/about/';
  const isContact = path === '/ar/contact/';
  const isSaudiVisit = path === '/ar' + saudiVisitPath;
  const treatment = path.includes('/services/') && path !== '/ar/services/';
  const home = arabic ? { name: 'الرئيسية', path: '/ar' } : { name: 'Home', path: '/' };
  const services = arabic ? { name: 'خدمات الأسنان', path: '/ar/services' } : { name: 'Services', path: '/services' };
  const crumbs = [home, ...(treatment ? [services] : []), { name: page.heading, path: path.slice(0, -1) }];
  const image = isAbout ? new URL(portrait, canonical).href : DEFAULT_OG_IMAGE;
  const imageAlt = isAbout ? clinic.arabic.doctorName : arabic ? 'بطاقة تعريف عيادة الأسنان في القاهرة' : DEFAULT_OG_IMAGE_ALT;
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': isAbout ? 'AboutPage' : isContact ? 'ContactPage' : 'WebPage',
    url: canonical,
    name: page.heading,
    description: page.intro,
    inLanguage: arabic ? 'ar-EG' : 'en',
    ...(isAbout && { about: { '@id': CLINICIAN_ID } }),
    publisher: { '@id': CLINIC_ID },
  };
  return (
    <article className={`mx-auto max-w-5xl px-5 pb-20 sm:px-8 ${arabic ? 'pt-10 sm:pt-16' : 'pt-32'}`}>
      <Helmet>
        <title>{page.title}</title>
        <meta name="description" content={page.description} />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonical} />
        {buildHreflangTags(canonical).map((tag) => <link key={tag.hrefLang} {...tag} />)}
        <meta property="og:title" content={page.title} />
        <meta property="og:description" content={page.description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={image} />
        <meta property="og:image:alt" content={imageAlt} />
        <meta property="og:type" content={isAbout ? 'profile' : 'website'} />
        <meta property="og:site_name" content={arabic ? clinic.arabic.name : SITE_NAME} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={page.title} />
        <meta name="twitter:description" content={page.description} />
        <meta name="twitter:image" content={image} />
        <meta name="twitter:image:alt" content={imageAlt} />
        <script type="application/ld+json">{JSON.stringify(pageSchema)}</script>
        {!isHome && <script type="application/ld+json">{JSON.stringify(buildBreadcrumbJsonLd(crumbs))}</script>}
        {(isHome || isAbout || isContact) && <script type="application/ld+json">{JSON.stringify(buildLocalBusinessJsonLd())}</script>}
        {isAbout && <script type="application/ld+json">{JSON.stringify(buildClinicianJsonLd())}</script>}
      </Helmet>

      {!isHome && (
        <nav aria-label={arabic ? 'مسار الصفحة' : 'Breadcrumb'} className="mb-7 text-sm text-gray-300">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {crumbs.slice(0, -1).map((crumb) => (
              <li key={crumb.path} className="inline-flex gap-2">
                <Link className={textLink} to={crumb.path === '/' ? '/' : `${crumb.path}/`}>{crumb.name}</Link>
                <span aria-hidden="true">/</span>
              </li>
            ))}
            <li aria-current="page">{page.heading}</li>
          </ol>
        </nav>
      )}

      {isAbout ? (
        <AboutProfileHero language="ar">
          <p className="text-lg leading-8 text-gray-300">{page.intro}</p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link className={primaryAction} to="/ar/contact/">احجز موعدًا للكشف</Link>
            <a className={`inline-flex min-h-11 items-center ${textLink}`} href="#about-treatment-guides">استكشف مجالات العلاج</a>
          </div>
        </AboutProfileHero>
      ) : (
        <header className="max-w-3xl">
          <h1 className={`text-balance text-4xl font-bold sm:text-5xl ${arabic ? 'leading-[1.35]' : 'font-serif'}`}>{page.heading}</h1>
          <p className="mt-5 text-lg leading-8 text-gray-300">{page.intro}</p>
          {isHome && (
            <>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link className={primaryAction} to={'/ar' + assessmentPath}>احجز تقييم حالتك</Link>
                <Link className={`inline-flex min-h-11 items-center ${textLink}`} to={'/ar' + referralPath}>حوّل حالة لرأي تاني</Link>
              </div>
              <Link className={`mt-2 inline-flex min-h-11 items-center ${textLink}`} to="/ar/contact/">احجز موعدًا للكشف</Link>
            </>
          )}
          {isSaudiVisit && (
            <a className={`${primaryAction} mt-6`}
              onClick={() => trackWhatsAppClick('travel_ar')}
              href={`https://wa.me/${clinic.bookingPhone.slice(1)}?text=${encodeURIComponent('أهلًا، عندي زيارة للقاهرة وعايز أستفسر عن ترتيب موعد في العيادة.')}`}>
              اسأل عن ترتيب زيارتك للقاهرة
            </a>
          )}
        </header>
      )}

      {(isContact || isAbout) && <ArabicLocation showMap={isContact} />}
      <div className="mt-10 max-w-3xl space-y-7">
        {path === '/ar/gallery/' && <CaseLibrary arabic />}
        {isHome && <section><h2 className="text-2xl font-bold">ليه تختار د. هيثم شرشر؟</h2><ClinicianBackground arabic /></section>}
        {page.sections.map((section) => (
          <section key={section.heading} className={section.urgent ? 'rounded-xl border border-gold-400/40 bg-gold-400/5 p-5' : 'border-t border-white/10 pt-6'}>
            <h2 className={`text-2xl font-bold ${arabic ? '' : 'font-serif'}`}>{section.heading}</h2>
            <p className="mt-3 leading-8 text-gray-300">{section.text}</p>
            {section.reference && (
              <a className={`mt-3 inline-flex min-h-11 items-center ${textLink}`} href={section.reference.href} hrefLang={section.reference.language}>
                {section.reference.label}
              </a>
            )}
          </section>
        ))}
        {page.links && (
          <section id={isAbout ? 'about-treatment-guides' : undefined} className="scroll-mt-8 border-t border-white/10 pt-6">
            <h2 className="mb-4 text-xl font-bold">{arabic ? 'أدلة وأسئلة مرتبطة' : 'Related guides'}</h2>
            <GuideLinks links={page.links} />
          </section>
        )}
        {page.sources && (
          <section className="border-t border-white/10 pt-6">
            <h2 className="mb-4 text-xl font-bold">{arabic ? 'مصادر للقراءة' : 'Sources and further reading'}</h2>
            <GuideLinks links={page.sources} />
          </section>
        )}
        {!isHome && !isContact && !isSaudiVisit && (
          <div className="border-t border-white/10 pt-6">
            <p className="mb-4 leading-7 text-gray-300">
              {arabic ? 'الدليل يساعدك تجهز أسئلتك. تشخيص الحالة واختيار العلاج يكونان بعد الفحص.' : 'Use this guide to prepare questions for your dentist. Diagnosis and treatment decisions require an examination.'}
            </p>
            <Link className={primaryAction} to={arabic ? '/ar/contact/' : '/contact/'}>
              {arabic ? 'احجز موعدًا للكشف' : 'Book a dental examination'}
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
