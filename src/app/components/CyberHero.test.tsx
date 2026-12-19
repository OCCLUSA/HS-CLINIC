import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { CyberHero } from '@/app/components/CyberHero';

function renderHero() {
  return render(
    <HelmetProvider>
      <MemoryRouter>
        <CyberHero />
      </MemoryRouter>
    </HelmetProvider>
  );
}

describe('CyberHero', () => {
  it('renders the main heading text', () => {
    renderHero();
    expect(
      screen.getByRole('heading', { level: 1, name: 'Complex Dental Rehabilitation in Cairo' })
    ).toBeInTheDocument();
  });

  it('renders the clinic service badge', () => {
    renderHero();
    expect(
      screen.getByText(/Dental implants · Digital bite analysis · Full mouth rehabilitation/i)
    ).toBeInTheDocument();
  });

  it('renders the records-first CTA link', () => {
    renderHero();
    const ctaLink = screen.getByText(/Start With Your Records/i).closest('a');
    expect(ctaLink).toHaveAttribute('href', '/send-your-records');
  });

  it('offers separate patient assessment and dentist referral paths', () => {
    renderHero();
    expect(screen.getByRole('link', { name: 'Request a case assessment' })).toHaveAttribute('href', '/services/second-opinion/');
    expect(screen.getByRole('link', { name: 'Refer a case' })).toHaveAttribute('href', '/refer-a-patient/');
  });

  it('renders the technology CTA link', () => {
    renderHero();
    const techLink = screen.getByText(/See clinic technology/i).closest('a');
    expect(techLink).toHaveAttribute('href', '/technology');
  });

  it('does not render unsupported system claims', () => {
    renderHero();
    expect(screen.queryByText(/SYSTEM ONLINE/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/ACCURACY: 99\.9%/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/EMG: STABLE/i)).not.toBeInTheDocument();
  });
});
