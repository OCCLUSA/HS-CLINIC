import type { ComponentType } from 'react';
import { render, screen } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import type { HelmetServerState } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import ClearAligners from '@/app/pages/services/ClearAligners';
import DentalImplants from '@/app/pages/services/DentalImplants';
import FullArchRehab from '@/app/pages/services/FullArchRehab';
import FullMouthRehab from '@/app/pages/services/FullMouthRehab';
import TmdTreatment from '@/app/pages/services/TmdTreatment';
import NeuroBiteSplint from '@/app/pages/services/NeuroBiteSplint';

type Schema = {
  '@type': string;
  description?: string;
  itemListElement?: Array<{ name: string }>;
  mainEntity?: Array<{
    name: string;
    acceptedAnswer: { text: string };
  }>;
};

function renderPage(Page: ComponentType, path: string) {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const canUseDom = HelmetProvider.canUseDOM;
  HelmetProvider.canUseDOM = false;

  try {
    const view = render(
      <HelmetProvider context={helmetContext}>
        <MemoryRouter initialEntries={[path]}>
          <Page />
        </MemoryRouter>
      </HelmetProvider>
    );

    if (!helmetContext.helmet) {
      throw new Error('Helmet metadata was not collected');
    }

    return { ...view, helmet: helmetContext.helmet };
  } finally {
    HelmetProvider.canUseDOM = canUseDom;
  }
}

function readHead(helmet: HelmetServerState) {
  return new DOMParser().parseFromString(
    `<html><head>${helmet.meta.toString()}${helmet.script.toString()}</head><body></body></html>`,
    'text/html'
  );
}

function readSchemas(helmet: HelmetServerState) {
  const head = readHead(helmet);
  return Array.from(head.querySelectorAll('script[type="application/ld+json"]')).map(
    (script) => JSON.parse(script.textContent ?? '{}') as Schema
  );
}

describe.each([
  [
    'dental implants',
    DentalImplants,
    '/services/dental-implants',
    '/send-your-records?source=dental_implants',
    null,
    null,
  ],
  [
    'TMJ and TMD',
    TmdTreatment,
    '/services/tmj-tmd-treatment',
    '/send-your-records',
    null,
    null,
  ],
  [
    'clear aligners',
    ClearAligners,
    '/services/clear-aligners',
    '/send-your-records',
    null,
    null,
  ],
  [
    'full mouth rehabilitation',
    FullMouthRehab,
    '/services/full-mouth-rehabilitation',
    '/send-your-records?source=full_mouth',
    'Published case extraoral facial smiling photographs from left frontal and right views',
    { figureLabel: 'Figure 1', totalImages: 39 },
  ],
  [
    'full arch rehabilitation',
    FullArchRehab,
    '/services/full-arch-rehabilitation',
    '/send-your-records?source=full_arch',
    'Published case facial scan using a three dimensional scanner',
    { figureLabel: 'Figure 1a', totalImages: 15 },
  ],
] as const)(
  '%s records-first service page',
  (_label, Page, path, recordsPath, publishedBeforeAlt, publishedCarousel) => {
    it('keeps one visible heading, a breadcrumb, and the records path', () => {
      const { container } = renderPage(Page, path);

      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
      expect(screen.getByRole('navigation', { name: /breadcrumb/i })).toBeVisible();
      screen
        .getAllByRole('link', { name: /send your records|start a WhatsApp records review/i })
        .forEach((link) => {
          expect(link).toHaveAttribute('href', recordsPath);
        });
      const publishedImages = publishedBeforeAlt
        ? Array.from(container.querySelectorAll('img')).filter(
            (image) => image.getAttribute('alt') === publishedBeforeAlt
          )
        : [];
      if (publishedBeforeAlt) {
        expect(publishedImages).toHaveLength(1);
        expect(screen.getByAltText(publishedBeforeAlt)).toBeVisible();
        expect(screen.getByText(publishedCarousel!.figureLabel)).toBeVisible();
        expect(screen.getByText(`1 of ${publishedCarousel!.totalImages}`)).toBeVisible();
      } else {
        expect(publishedImages).toHaveLength(0);
      }
      expect(container.querySelector('[style*="opacity: 0"]')).not.toBeInTheDocument();

      expect(container).not.toHaveTextContent(
        /clinically reviewed by|screening suggestion only|clinician review required/i
      );
    });

    it('uses only visible WebPage, breadcrumb, and FAQ structured content', () => {
      const { helmet } = renderPage(Page, path);
      const schemas = readSchemas(helmet);

      expect(schemas.map((schema) => schema['@type'])).toEqual([
        'WebPage',
        'BreadcrumbList',
        'FAQPage',
      ]);
      expect(JSON.stringify(schemas)).not.toContain('MedicalProcedure');
      expect(JSON.stringify(schemas)).not.toContain('reviewedBy');

      const pageSchema = schemas.find((schema) => schema['@type'] === 'WebPage');
      expect(screen.getByText(pageSchema?.description ?? '')).toBeVisible();

      const breadcrumbSchema = schemas.find((schema) => schema['@type'] === 'BreadcrumbList');
      breadcrumbSchema?.itemListElement?.forEach((item) => {
        expect(screen.getAllByText(item.name).length).toBeGreaterThan(0);
      });

      const faqSchema = schemas.find((schema) => schema['@type'] === 'FAQPage');
      faqSchema?.mainEntity?.forEach((item) => {
        expect(screen.getByText(item.name)).toBeVisible();
        expect(screen.getByText(item.acceptedAnswer.text)).toBeInTheDocument();
      });
    });

    it('keeps complete search sharing and indexing tags', () => {
      const { helmet } = renderPage(Page, path);
      const head = readHead(helmet);

      expect(head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
        'index,follow,max-image-preview:large'
      );

      [
        'og:title',
        'og:description',
        'og:url',
        'og:image',
        'og:image:alt',
        'og:image:type',
        'og:image:width',
        'og:image:height',
        'og:type',
        'og:site_name',
        'og:locale',
      ].forEach((property) => {
        expect(head.querySelector(`meta[property="${property}"]`)).not.toBeNull();
      });

      [
        'twitter:card',
        'twitter:title',
        'twitter:description',
        'twitter:image',
        'twitter:image:alt',
      ].forEach((name) => {
        expect(head.querySelector(`meta[name="${name}"]`)).not.toBeNull();
      });
    });
  }
);

describe('complex rehabilitation patient wording', () => {
  it('renders the approved Full Mouth heading and individual clinical boundary', () => {
    renderPage(FullMouthRehab, '/services/full-mouth-rehabilitation');

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Complex Full Mouth Rehabilitation in Cairo',
      })
    ).toBeVisible();
    expect(screen.getByRole('complementary', { name: 'Before planning treatment' })).toHaveTextContent(
      'Full-mouth rehabilitation does not automatically mean removing all teeth or placing a full arch of implants.'
    );
  });

  it.each([
    [
      'Dental Implant Planning',
      DentalImplants,
      '/services/dental-implants',
      [
        ['Complex Full Mouth Rehabilitation', '/services/full-mouth-rehabilitation'],
        ['Full Arch Implant Rehabilitation', '/services/full-arch-rehabilitation'],
        ['HS Dental Cases', '/gallery'],
      ],
    ],
    [
      'Full Mouth Rehabilitation',
      FullMouthRehab,
      '/services/full-mouth-rehabilitation',
      [
        ['Dental Implant Planning', '/services/dental-implants'],
        ['Full Arch Implant Rehabilitation', '/services/full-arch-rehabilitation'],
        ['HS Dental Cases', '/gallery'],
      ],
    ],
    [
      'Full Arch Rehabilitation',
      FullArchRehab,
      '/services/full-arch-rehabilitation',
      [
        ['Complex Full Mouth Rehabilitation', '/services/full-mouth-rehabilitation'],
        ['Dental Implant Planning', '/services/dental-implants'],
        ['HS Dental Cases', '/gallery'],
      ],
    ],
  ] as const)(
    'keeps visible cross-links from %s to related guides',
    (_label, Page, path, links) => {
      renderPage(Page, path);

      expect(screen.getByRole('heading', { name: 'Related Treatment Guides' })).toBeVisible();
      for (const [name, href] of links) {
        expect(
          screen.getAllByRole('link', { name }).some((link) => link.getAttribute('href') === href)
        ).toBe(true);
      }
    }
  );

  it('shows the required Full Arch distinction as visible FAQ content', () => {
    renderPage(FullArchRehab, '/services/full-arch-rehabilitation');

    expect(
      screen.getByText(
        'Does full-mouth rehabilitation always mean removing teeth and placing full-arch implants?'
      )
    ).toBeVisible();
    expect(
      screen.getByText(
        'No. Full-mouth rehabilitation may preserve and restore teeth, replace missing teeth, or consider implant-supported options. Full-arch implant treatment is a separate case-specific decision after examination and diagnostics.'
      )
    ).toBeInTheDocument();
  });
});

describe('TMJ and TMD clinical boundary', () => {
  it('states the limits of jaw tracking, EMG, and bite data', () => {
    renderPage(TmdTreatment, '/services/tmj-tmd-treatment');

    expect(
      screen.getByText(/jaw tracking, EMG, and bite data are adjunct screening inputs/i)
    ).toHaveTextContent(/do not diagnose TMD or prove causation/i);
    expect(screen.getByRole('link', { name: /customized neuro-bite splint/i })).toHaveAttribute(
      'href',
      '/services/neuro-bite-splint'
    );
  });
});

describe('Dental implant cases', () => {
  it('shows the full-arch prostheses and single-tooth case before opening clinical close-ups', () => {
    renderPage(DentalImplants, '/services/dental-implants');

    expect(screen.getByRole('link', { name: 'See implant cases' })).toHaveAttribute('href', '#implant-cases');
    expect(screen.getByRole('heading', { name: 'Full-arch implant prostheses' })).toBeVisible();
    expect(screen.getByRole('heading', { name: 'Single-tooth implant restoration' })).toBeVisible();
    expect(screen.getByRole('img', { name: /two full-arch implant prostheses with replacement teeth/i })).toHaveAttribute(
      'src',
      expect.stringContaining('full-arch-implant-prostheses.webp')
    );
    expect(screen.getByRole('img', { name: /dental x-ray showing an implant/i })).toBeVisible();
    expect(screen.queryByAltText(/surgical close-up of the implant site/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/view a separate upper-jaw implant case/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/imaging helps organise questions/i)).not.toBeInTheDocument();
  });
});

describe('Customized Neuro-Bite splint', () => {
  it('has a separate canonical page with follow-up guidance and bounded evidence', () => {
    const { helmet } = renderPage(NeuroBiteSplint, '/services/neuro-bite-splint');

    expect(screen.getByRole('heading', { level: 1, name: 'Customized Neuro-Bite Splint' })).toBeVisible();
    expect(helmet.link.toString()).toContain('https://drhaithamsharshar.com/services/neuro-bite-splint/');
    expect(screen.getByText(/stop wearing it and contact your dentist/i)).toBeVisible();
    expect(screen.getByText(/evidence was very uncertain/i)).toBeVisible();
    expect(screen.getByRole('link', { name: /jaw pain and tmd assessment/i })).toHaveAttribute(
      'href',
      '/services/tmj-tmd-treatment'
    );
    expect(readSchemas(helmet).map((schema) => schema['@type'])).toEqual(['WebPage', 'BreadcrumbList']);
  });
});
