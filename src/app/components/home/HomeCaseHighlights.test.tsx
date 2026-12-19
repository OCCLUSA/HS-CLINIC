import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { HomeCaseHighlights } from '@/app/components/home/HomeCaseHighlights';

function renderHighlights() {
  return render(
    <MemoryRouter>
      <HomeCaseHighlights />
    </MemoryRouter>
  );
}

describe('HomeCaseHighlights', () => {
  it('shows three approved cases without cropping their clinical photographs', () => {
    renderHighlights();

    const expectedCases = [
      { id: '154', width: '940', height: '944' },
      { id: '160', width: '940', height: '850' },
      { id: '163', width: '940', height: '902' },
    ];

    for (const caseItem of expectedCases) {
      const image = screen.getByRole('img', {
        name: new RegExp(`HS Dental Case ${caseItem.id} clinical photograph`, 'i'),
      });
      expect(image).toHaveAttribute('width', caseItem.width);
      expect(image).toHaveAttribute('height', caseItem.height);
      expect(image).toHaveClass('h-full', 'w-full', 'object-contain');
      expect(
        screen.getByRole('link', {
          name: new RegExp(`complete comparison for HS Dental Case ${caseItem.id}`, 'i'),
        })
      ).toHaveAttribute('href', `/gallery#case-${caseItem.id}`);
    }
  });

  it('uses bounded wording and does not invent treatment or result claims', () => {
    const { container } = renderHighlights();

    expect(
      screen.getByRole('heading', { level: 2, name: /real cases. individual journeys./i })
    ).toBeInTheDocument();
    expect(container.textContent).toMatch(/not a diagnosis, treatment recommendation, or promise/i);
    expect(container.textContent).not.toMatch(
      /best clinic|guaranteed|success rate|permanent result|painless/i
    );
  });

  it('moves the technical simulation to Technology without deleting it', () => {
    const homeSource = readFileSync(resolve(process.cwd(), 'src/app/pages/Home.tsx'), 'utf8');
    const technologySource = readFileSync(
      resolve(process.cwd(), 'src/app/pages/Technology.tsx'),
      'utf8'
    );

    expect(homeSource).toContain('<HomeCaseHighlights />');
    expect(homeSource).not.toContain('<ClinicalSimulation />');
    expect(technologySource).toContain('<ClinicalSimulation />');
  });

  it('provides a stable target for each complete gallery comparison', () => {
    const gallerySource = readFileSync(
      resolve(process.cwd(), 'src/app/pages/HsDentalCases.tsx'),
      'utf8'
    );

    expect(gallerySource).toContain('id={`case-${caseItem.id}`}');
    expect(gallerySource).toContain('className="scroll-mt-28"');
    expect(gallerySource).toContain("location.hash.startsWith('#case-')");
    expect(gallerySource).toContain("scrollIntoView({ block: 'start', behavior: 'auto' })");
  });

  it('keeps all cinematic motion optional for reduced-motion visitors', () => {
    const componentSource = readFileSync(
      resolve(process.cwd(), 'src/app/components/home/HomeCaseHighlights.tsx'),
      'utf8'
    );
    const heroSource = readFileSync(
      resolve(process.cwd(), 'src/app/components/CyberHero.tsx'),
      'utf8'
    );
    const floatingCtaSource = readFileSync(
      resolve(process.cwd(), 'src/app/components/FloatingCTA.tsx'),
      'utf8'
    );
    const simulationSource = readFileSync(
      resolve(process.cwd(), 'src/app/components/ClinicalSimulation.tsx'),
      'utf8'
    );

    expect(componentSource).toContain('useReducedMotion');
    expect(componentSource).toContain('reduceMotion ? false');
    expect(heroSource).toContain('useReducedMotion');
    expect(heroSource).toContain('duration: reduceMotion ? 0');
    expect(floatingCtaSource).toContain('useReducedMotion');
    expect(floatingCtaSource).toContain('initial={reduceMotion ? false');
    expect(simulationSource).toContain('Educational visual only. No patient data is shown.');
  });
});
