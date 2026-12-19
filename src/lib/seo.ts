/**
 * SEO Constants — HS Clinic
 * Central source for all SEO metadata across the site.
 */

import clinic from '@/data/clinic.json';
import { getClinicLanguagePair } from './clinicLanguages';

export const SITE_URL = clinic.website;
export const CLINIC_NAME = clinic.name;
export const CLINICIAN_NAME = clinic.doctorName;
export const SITE_NAME = `${CLINICIAN_NAME} | ${CLINIC_NAME}`;
export const CLINIC_ID = `${SITE_URL}/#clinic`;
export const CLINICIAN_ID = `${SITE_URL}/#doctor`;
export const CLINICIAN_PROFILE_URL = `${SITE_URL}/about/`;
export const CLINIC_ADDRESS = [clinic.streetAddress, clinic.city, clinic.country].join(', ');
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-hs-clinic.webp`;
export const DEFAULT_OG_IMAGE_TYPE = 'image/webp';
export const DEFAULT_OG_IMAGE_WIDTH = 1200;
export const DEFAULT_OG_IMAGE_HEIGHT = 630;
export const DEFAULT_OG_IMAGE_ALT = 'HS Clinic Cairo records-first dental care information card';

export const SEO = {
  home: {
    title: 'Complex Dental Rehabilitation in Cairo | HS Clinic',
    description:
      'Examination-led dental implant, complex full-mouth rehabilitation, full-arch implant, smile design, and bite screening information from HS Clinic Cairo.',
    canonical: SITE_URL + '/',
  },
  about: {
    title: `${CLINICIAN_NAME} | ${CLINIC_NAME}, Cairo`,
    description:
      'Meet Dr. Haitham Sharshar at HS Clinic in Cairo. Learn about gum care, implant planning, esthetic restorations, and conservative care for jaw pain.',
    canonical: SITE_URL + '/about/',
  },
  services: {
    title: 'Dental Services and Treatment Planning | HS Clinic Cairo',
    description:
      'Explore dental implants, gum treatment, porcelain veneers, full-mouth care, aligners, and jaw assessment at HS Clinic Cairo.',
    canonical: SITE_URL + '/services/',
  },
  technology: {
    title: 'Digital Dental Records and Planning | HS Clinic Cairo',
    description:
      'Learn how digital dental records can support clinician review when considered with symptoms, examination findings, and patient priorities.',
    canonical: SITE_URL + '/technology/',
  },
  dentalTourism: {
    title: 'Dental Tourism Cairo | Records First | HS Clinic',
    description:
      'Records-first dental tourism planning in Cairo for implants, smile design, crowns, veneers, and full arch care with clinician-reviewed treatment steps.',
    canonical: SITE_URL + '/dental-tourism/',
  },
  sendYourRecords: {
    title: 'Send Dental Records for Review | HS Clinic Cairo',
    description:
      'Start a WhatsApp-first preliminary dental records review before planning a Cairo visit. No records are uploaded to this website.',
    canonical: SITE_URL + '/send-your-records/',
  },
  dentalTourismPartners: {
    title: 'Dental Tourism Partnerships | HS Clinic Cairo',
    description:
      'A clear enquiry path for travel coordinators and dental tourism companies seeking clinician-led case coordination in Cairo.',
    canonical: SITE_URL + '/dental-tourism/partners/',
  },
  dentalTourismGulf: {
    title: 'Dental Tourism in Cairo for Gulf Patients | HS Clinic Egypt',
    description:
      'Records-first dental tourism planning in Cairo for Gulf patients considering implants, smile design, crowns, veneers, full arch care, or bite screening.',
    canonical: SITE_URL + '/dental-tourism/gulf/',
  },
  dentalTourismSaudi: {
    title: 'Dental Care Cairo for Saudi Patients | HS Clinic',
    description:
      'Dental tourism planning for Saudi patients travelling to Cairo for implants, crowns, veneers, smile design, full arch rehabilitation, or bite screening.',
    canonical: SITE_URL + '/dental-tourism/saudi-arabia/',
  },
  dentalTourismUae: {
    title: 'Dental Treatment in Cairo for UAE Patients | HS Clinic Egypt',
    description:
      'Plan dental care in Cairo from the UAE with records review, clinic visit timing, WhatsApp coordination, and clinician-reviewed treatment steps.',
    canonical: SITE_URL + '/dental-tourism/uae/',
  },
  dentalTourismKuwait: {
    title: 'Dental Treatment in Cairo for Kuwait Patients | HS Clinic',
    description:
      'Organise existing implant records, medication questions, possible Cairo stages, and local follow-up before travel from Kuwait.',
    canonical: SITE_URL + '/dental-tourism/kuwait/',
  },
  dentalTourismQatar: {
    title: 'Dental Treatment in Cairo for Qatar Patients | HS Clinic',
    description:
      'Review crown or implant records, provisional and final stage questions, and Cairo travel timing before travel from Qatar.',
    canonical: SITE_URL + '/dental-tourism/qatar/',
  },
  dentalTourismOman: {
    title: 'Dental Treatment in Cairo for Oman Patients | HS Clinic',
    description:
      'Clarify older imaging, relevant health information, and staged dental care questions before travel from Oman to Cairo.',
    canonical: SITE_URL + '/dental-tourism/oman/',
  },
  dentalTourismBahrain: {
    title: 'Dental Treatment in Cairo for Bahrain Patients | HS Clinic',
    description:
      'Organise dated dental records, possible Cairo stages, and local aftercare questions before travel from Bahrain.',
    canonical: SITE_URL + '/dental-tourism/bahrain/',
  },
  dentalTourismEurope: {
    title: 'Cairo Dental Tourism for Europe Patients | HS Clinic',
    description:
      'Practical dental tourism guidance for Europe patients considering Cairo for implants, crowns, veneers, full arch care, smile design, or bite screening.',
    canonical: SITE_URL + '/dental-tourism/europe/',
  },
  dentalTourismUk: {
    title: 'Dental Treatment in Cairo for UK Patients | HS Clinic Egypt',
    description:
      'Dental tourism planning for UK patients considering implants, crowns, veneers, full arch rehabilitation, or bite related care in Cairo.',
    canonical: SITE_URL + '/dental-tourism/uk/',
  },
  dentalTourismGermany: {
    title: 'Dental Care Cairo for Germany Patients | HS Clinic',
    description:
      'Records-first dental tourism planning for Germany patients considering implants, crowns, veneers, full arch care, or digital bite assessment in Cairo.',
    canonical: SITE_URL + '/dental-tourism/germany/',
  },
  dentalTourismGulfGuide: {
    title: 'Gulf Dental Implant Travel Guide | HS Clinic Cairo',
    description:
      'Educational records, examination, timing, healing, and follow-up questions for Gulf patients considering implant care in Cairo.',
    canonical: SITE_URL + '/dental-tourism/gulf/dental-implant-travel-guide/',
  },
  dentalTourismEuropeGuide: {
    title: 'Europe Dental Implant Travel Guide | HS Clinic Cairo',
    description:
      'Educational records, examination, timing, healing, and follow-up questions for Europe patients considering implant care in Cairo.',
    canonical: SITE_URL + '/dental-tourism/europe/dental-implant-travel-guide/',
  },
  contact: {
    title: 'Contact HS Clinic | Book Your Appointment in Cairo, Egypt',
    description:
      'Contact HS Clinic in Zahraa El Maadi, Cairo by WhatsApp, phone, or email. Online enquiries are preliminary and do not replace an examination.',
    canonical: SITE_URL + '/contact/',
  },
  digitalSmileDesign: {
    title: 'Digital Smile Design Planning | HS Clinic Cairo',
    description:
      'Learn how photographs, dental records, patient preferences, and clinician review can support a digital smile design discussion in Cairo.',
    canonical: SITE_URL + '/digital-smile-design/',
  },
  gallery: {
    title: 'Dental Before and After Cases | HS Clinic Cairo',
    description:
      'View ten consented HS Dental Cases with before-and-after clinical photographs, individual-result boundaries, and no promise of identical results.',
    canonical: SITE_URL + '/gallery/',
  },
  dentalImplants: {
    title: 'Dental Implant Planning in Cairo | HS Clinic',
    description:
      'Learn how one-tooth, several-teeth, and full-arch implant questions are assessed in Cairo. Suitability and design require examination and clinician review.',
    canonical: SITE_URL + '/services/dental-implants/',
  },
  tmdTreatment: {
    title: 'TMJ and Bite Screening Review Cairo | HS Clinic',
    description:
      'Jaw symptoms and selected movement, muscle, imaging, or bite records can support clinician review; no single record diagnoses TMD or proves causation.',
    canonical: SITE_URL + '/services/tmj-tmd-treatment/',
  },
  neuroBiteSplint: {
    title: 'Customized Neuro-Bite Splint in Cairo | HS Clinic',
    description:
      'Learn what HS Clinic calls a Neuro-Bite splint, when a clinician may consider one, and what fitting and follow-up involve.',
    canonical: SITE_URL + '/services/neuro-bite-splint/',
  },
  clearAligners: {
    title: 'Clear Aligner Assessment Cairo | HS Clinic',
    description:
      'Clear aligner assessment in Cairo with examination-first discussion of suitability, risks, alternatives, likely refinements, and case-specific timing.',
    canonical: SITE_URL + '/services/clear-aligners/',
  },
  fullArchRehab: {
    title: 'Full Arch Implant Rehabilitation Planning Cairo | HS Clinic',
    description:
      'Understand fixed and removable full-arch possibilities, remaining-tooth assessment, planning stages, hygiene, speech, healing, and maintenance in Cairo.',
    canonical: SITE_URL + '/services/full-arch-rehabilitation/',
  },
  fullMouthRehab: {
    title: 'Full Mouth Rehabilitation in Cairo | HS Clinic',
    description:
      'Understand how suitable teeth may be preserved, damaged teeth restored, and missing teeth replaced through individual full-mouth planning in Cairo.',
    canonical: SITE_URL + '/services/full-mouth-rehabilitation/',
  },
  tourismProgram: {
    title: 'Dental Tourism Visit Stages | HS Clinic Cairo',
    description:
      'Understand the records review, preliminary timing, travel decision, examination, and clinician review stages before dental care in Cairo.',
    canonical: SITE_URL + '/dental-tourism/program/',
  },
  guarantee: {
    title: 'Treatment Coverage and Follow-Up | HS Clinic Cairo',
    description:
      'Understand why treatment outcomes cannot be guaranteed and why any case-specific coverage or follow-up terms must be provided in writing before care.',
    canonical: SITE_URL + '/guarantee/',
  },
  privacyPolicy: {
    title: 'Privacy Policy | HS Clinic Cairo',
    description:
      'Learn what the public HS Clinic website does not collect and when third-party Maps, YouTube, WhatsApp, or email services are used by choice.',
    canonical: SITE_URL + '/privacy-policy/',
  },
  termsOfService: {
    title: 'Terms of Service | HS Clinic Cairo',
    description:
      'Read the current public website-use boundaries for HS Clinic information and optional third-party contact services.',
    canonical: SITE_URL + '/terms-of-service/',
  },
  medicalDisclaimer: {
    title: 'Medical Disclaimer | HS Clinic Cairo',
    description:
      'HS Clinic website content is educational and does not replace a licensed dental examination, diagnosis, treatment plan, or emergency care.',
    canonical: SITE_URL + '/medical-disclaimer/',
  },
} as const;

/**
 * FAQ JSON-LD Schema builder.
 * Google shows expandable Q&A rich snippets in search results when this is present.
 * Use on service pages to boost click-through rate.
 */
export function buildFAQJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/** Pre-built FAQ data for the homepage / general pages */
export const HOMEPAGE_FAQS = [
  {
    question: 'What dental services does HS Clinic in Cairo offer?',
    answer:
      'HS Clinic provides examination-led planning information for dental implants, complex full-mouth rehabilitation, full-arch implant rehabilitation, cosmetic dentistry, TMJ/TMD screening, digital smile design, and clear aligners.',
  },
  {
    question: 'How does dental implant pricing work for international patients?',
    answer:
      'Dental implant pricing depends on examination findings, imaging when indicated, implant number, materials, prosthetic design, and visit timing. Ask whether a case-specific estimate can be discussed after records review.',
  },
  {
    question: 'How should international patients start planning a Cairo dental visit?',
    answer:
      'Start by asking which existing records are useful. Online review is preliminary, and travel dates should follow discussion of the likely clinical stages.',
  },
  {
    question: 'What is digital occlusion and why does it matter?',
    answer:
      'Your clinician can use digital occlusion records to review tooth contact and jaw function alongside your history and examination.',
  },
  {
    question: 'How do I book an appointment with Dr. Haitham Sharshar?',
    answer:
      `You can start an enquiry by WhatsApp or call ${clinic.bookingPhone}. Online information and record review are preliminary; final treatment decisions require clinician review.`,
  },
];

/**
 * Breadcrumb JSON-LD Schema builder.
 * Google shows clickable navigation trails in search results:
 *   Home > Services > Dental Implants
 * This improves CTR and helps Google understand site structure.
 */
export function buildBreadcrumbJsonLd(
  crumbs: readonly { readonly name: string; readonly path: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${crumb.path}/`,
    })),
  };
}

/** Common breadcrumb paths for reuse across pages */
export const BREADCRUMBS = {
  home: [{ name: 'Home', path: '/' }],
  about: [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ],
  services: [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
  ],
  technology: [
    { name: 'Home', path: '/' },
    { name: 'Technology', path: '/technology' },
  ],
  dentalTourism: [
    { name: 'Home', path: '/' },
    { name: 'Dental Tourism', path: '/dental-tourism' },
  ],
  gallery: [
    { name: 'Home', path: '/' },
    { name: 'Gallery', path: '/gallery' },
  ],
  contact: [
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ],
  dsd: [
    { name: 'Home', path: '/' },
    { name: 'Digital Smile Design', path: '/digital-smile-design' },
  ],
} as const;

/** Helper: build service-specific breadcrumbs */
export function serviceBreadcrumbs(serviceName: string, serviceSlug: string) {
  return [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: serviceName, path: `/services/${serviceSlug}` },
  ];
}

/** Reuse the same confirmed clinic entity on clinic and regional pages. */
export function buildClinicEntity() {
  return {
    '@type': 'Dentist',
    '@id': CLINIC_ID,
    name: CLINIC_NAME,
    url: `${SITE_URL}/`,
    telephone: clinic.bookingPhone,
    hasMap: clinic.mapsUrl,
    image: DEFAULT_OG_IMAGE,
    address: {
      '@type': 'PostalAddress' as const,
      streetAddress: clinic.streetAddress,
      addressLocality: clinic.city,
      addressCountry: clinic.countryCode,
    },
    employee: {
      '@id': CLINICIAN_ID,
    },
  };
}

export function buildLocalBusinessJsonLd() {
  return { '@context': 'https://schema.org', ...buildClinicEntity() };
}

/** Connect the named clinician to the clinic without adding unverified credentials. */
export function buildClinicianJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': CLINICIAN_ID,
    name: CLINICIAN_NAME,
    url: CLINICIAN_PROFILE_URL,
    worksFor: {
      '@id': CLINIC_ID,
    },
  };
}

export const REGIONAL_TOURISM_LINKS = [
  { label: 'Gulf patients', path: '/dental-tourism/gulf', hrefLang: 'en-AE' },
  { label: 'Saudi patients', path: '/dental-tourism/saudi-arabia', hrefLang: 'en-SA' },
  { label: 'UAE patients', path: '/dental-tourism/uae', hrefLang: 'en-AE' },
  { label: 'Kuwait patients', path: '/dental-tourism/kuwait', hrefLang: 'en-KW' },
  { label: 'Qatar patients', path: '/dental-tourism/qatar', hrefLang: 'en-QA' },
  { label: 'Oman patients', path: '/dental-tourism/oman', hrefLang: 'en-OM' },
  { label: 'Bahrain patients', path: '/dental-tourism/bahrain', hrefLang: 'en-BH' },
  { label: 'Europe patients', path: '/dental-tourism/europe', hrefLang: 'en' },
  { label: 'UK patients', path: '/dental-tourism/uk', hrefLang: 'en-GB' },
  { label: 'Germany patients', path: '/dental-tourism/germany', hrefLang: 'en-DE' },
] as const;

export const TOURISM_EDUCATION_LINKS = [
  {
    label: 'Gulf implant travel guide',
    path: '/dental-tourism/gulf/dental-implant-travel-guide',
  },
  {
    label: 'Europe implant travel guide',
    path: '/dental-tourism/europe/dental-implant-travel-guide',
  },
] as const;

// ═══════════════════════════════════════════════════════════════
// UTILITY BUILDERS — Dynamic schema generation
// ═══════════════════════════════════════════════════════════════

/** Build a FAQPage JSON-LD from an array of question/answer pairs */
export function buildFaqJsonLd(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

// NOTE: buildAggregateRatingJsonLd was removed.
// On YMYL medical sites, fabricated review data triggers Google manual actions.
// Star ratings should come from your Google Business Profile organically.

/**
 * Build hreflang link objects for react-helmet-async.
 * Use reciprocal alternates where both English and Arabic pages exist.
 */
export function buildHreflangTags(canonicalUrl: string) {
  const pair = getClinicLanguagePair(new URL(canonicalUrl).pathname);
  if (pair) {
    return [
      { rel: 'alternate', hrefLang: 'en', href: `${SITE_URL}${pair.en}` },
      { rel: 'alternate', hrefLang: 'ar', href: `${SITE_URL}${pair.ar}` },
      { rel: 'alternate', hrefLang: 'x-default', href: `${SITE_URL}${pair.en}` },
    ];
  }
  return [
    { rel: 'alternate', hrefLang: 'en', href: canonicalUrl },
    { rel: 'alternate', hrefLang: 'x-default', href: canonicalUrl },
  ];
}

export function buildDentalTourismHreflangTags(canonicalUrl: string) {
  const countryCluster = [
    { rel: 'alternate', hrefLang: 'en', href: SEO.dentalTourism.canonical },
    { rel: 'alternate', hrefLang: 'en-AE', href: SEO.dentalTourismUae.canonical },
    { rel: 'alternate', hrefLang: 'en-SA', href: SEO.dentalTourismSaudi.canonical },
    { rel: 'alternate', hrefLang: 'en-KW', href: SEO.dentalTourismKuwait.canonical },
    { rel: 'alternate', hrefLang: 'en-QA', href: SEO.dentalTourismQatar.canonical },
    { rel: 'alternate', hrefLang: 'en-OM', href: SEO.dentalTourismOman.canonical },
    { rel: 'alternate', hrefLang: 'en-BH', href: SEO.dentalTourismBahrain.canonical },
    { rel: 'alternate', hrefLang: 'en-GB', href: SEO.dentalTourismUk.canonical },
    { rel: 'alternate', hrefLang: 'en-DE', href: SEO.dentalTourismGermany.canonical },
    { rel: 'alternate', hrefLang: 'x-default', href: SEO.dentalTourism.canonical },
  ];

  const clusteredCanonicals = new Set(countryCluster.map((tag) => tag.href));
  if (!clusteredCanonicals.has(canonicalUrl)) {
    return buildHreflangTags(canonicalUrl);
  }

  return countryCluster;
}
