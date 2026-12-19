import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PublishedCaseSlider } from '@/app/components/cases/PublishedCaseSlider';

const images = [
  { src: '/first.jpg', figureLabel: 'Figure 1', alt: 'Published case first figure' },
  { src: '/second.jpg', figureLabel: 'Figure 2', alt: 'Published case second figure' },
  { src: '/third.jpg', figureLabel: 'Figure 3', alt: 'Published case final figure' },
];

function renderSlider() {
  return render(
    <PublishedCaseSlider
      caseLabel="published test case"
      images={images}
      journalName="Test Journal"
      authors="Test Authors"
      articleUrl="https://example.com/article"
    />
  );
}

describe('PublishedCaseSlider', () => {
  it('shows one image at a time and advances its image and counter', () => {
    const { container } = renderSlider();

    expect(container.querySelectorAll('img')).toHaveLength(1);
    expect(screen.getByAltText('Published case first figure')).toBeVisible();
    expect(screen.getByText('1 of 3')).toBeVisible();
    expect(
      screen.getByRole('progressbar', { name: /published test case image progress/i })
    ).toHaveAttribute('aria-valuenow', '1');

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(container.querySelectorAll('img')).toHaveLength(1);
    expect(screen.queryByAltText('Published case first figure')).not.toBeInTheDocument();
    expect(screen.getByAltText('Published case second figure')).toBeVisible();
    expect(screen.getByText('2 of 3')).toBeVisible();
    expect(
      screen.getByRole('progressbar', { name: /published test case image progress/i })
    ).toHaveAttribute('aria-valuenow', '2');
  });

  it('wraps Previous from the first image to the final image', () => {
    const { container } = renderSlider();

    fireEvent.click(screen.getByRole('button', { name: 'Previous' }));

    expect(container.querySelectorAll('img')).toHaveLength(1);
    expect(screen.getByAltText('Published case final figure')).toBeVisible();
    expect(screen.getByText('3 of 3')).toBeVisible();
    expect(
      screen.getByRole('progressbar', { name: /published test case image progress/i })
    ).toHaveAttribute('aria-valuenow', '3');
  });
});
