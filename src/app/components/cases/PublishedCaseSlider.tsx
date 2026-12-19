import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { useCallback, useEffect, useId, useRef, useState } from 'react';

export type PublishedCaseImage = {
  src: string;
  alt: string;
  figureLabel: string;
  width?: number;
  height?: number;
};

type PublishedCaseSliderProps = {
  caseLabel: string;
  images: PublishedCaseImage[];
  journalName: string;
  authors: string;
  articleUrl: string;
};

export function PublishedCaseSlider({
  caseLabel,
  images,
  journalName,
  authors,
  articleUrl,
}: PublishedCaseSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<number[]>([]);
  const pointerStartX = useRef<number | null>(null);
  const captionId = useId();
  const photoId = useId();
  const totalImages = images.length;
  const activeImage = images[activeIndex];
  const imageFailed = failedImages.includes(activeIndex);

  const showPrevious = useCallback(() => {
    setActiveIndex((index) => (index - 1 + totalImages) % totalImages);
  }, [totalImages]);

  const showNext = useCallback(() => {
    setActiveIndex((index) => (index + 1) % totalImages);
  }, [totalImages]);

  useEffect(() => {
    if (totalImages < 2) return;

    const nextImage = new Image();
    nextImage.src = images[(activeIndex + 1) % totalImages].src;
  }, [activeIndex, images, totalImages]);

  if (!activeImage) return null;

  const markFailed = () => {
    setFailedImages((failed) =>
      failed.includes(activeIndex) ? failed : [...failed, activeIndex],
    );
  };

  return (
    <figure className="overflow-hidden rounded-3xl border border-white/10 bg-black/30">
      <div
        id={photoId}
        role="group"
        aria-label={`${caseLabel} image carousel`}
        aria-describedby={captionId}
        aria-live="polite"
        aria-atomic="true"
        onPointerDown={(event) => {
          if (event.isPrimary) pointerStartX.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (pointerStartX.current === null) return;

          const distance = event.clientX - pointerStartX.current;
          pointerStartX.current = null;
          if (Math.abs(distance) < 45) return;
          if (distance < 0) showNext();
          else showPrevious();
        }}
        onPointerCancel={() => {
          pointerStartX.current = null;
        }}
        className="group relative isolate aspect-video touch-pan-y overflow-hidden bg-black"
      >
        {imageFailed ? (
          <div className="absolute inset-0 grid place-items-center p-8 text-center text-sm text-gray-400">
            <p>
              This published figure could not be displayed.{' '}
              <a
                href={articleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold-300 underline underline-offset-4 hover:text-white"
              >
                Open the original article
              </a>
              .
            </p>
          </div>
        ) : (
          <img
            key={activeImage.src}
            src={activeImage.src}
            alt={activeImage.alt}
            width={activeImage.width}
            height={activeImage.height}
            loading={activeIndex === 0 ? 'eager' : 'lazy'}
            decoding="async"
            draggable={false}
            onError={markFailed}
            className="absolute inset-0 h-full w-full select-none object-contain [filter:none] [transform:none] motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300"
          />
        )}

        <span className="absolute top-4 left-4 z-10 rounded-full border border-white/10 bg-black/80 px-3 py-1 text-xs font-semibold text-white shadow-lg">
          {activeImage.figureLabel}
        </span>
        <span className="absolute top-4 right-4 z-10 rounded-full border border-white/10 bg-black/80 px-3 py-1 text-xs font-semibold tabular-nums text-white shadow-lg">
          {activeIndex + 1} of {totalImages}
        </span>

        {totalImages > 1 && (
          <>
            <button
              type="button"
              aria-label={`Show previous image in ${caseLabel}`}
              onClick={showPrevious}
              className="absolute top-1/2 left-3 z-20 grid min-h-11 min-w-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/75 text-white shadow-lg transition hover:border-gold-300/70 hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 sm:opacity-70 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
            >
              <ChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label={`Show next image in ${caseLabel}`}
              onClick={showNext}
              className="absolute top-1/2 right-3 z-20 grid min-h-11 min-w-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/75 text-white shadow-lg transition hover:border-gold-300/70 hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 sm:opacity-70 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
            >
              <ChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {totalImages > 1 && (
        <div className="border-t border-white/10 bg-black/60 px-4 py-4 sm:px-5">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={showPrevious}
              className="text-gold-300 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
              Previous
            </button>
            <div
              className="h-1 flex-1 overflow-hidden rounded-full bg-white/10"
              role="progressbar"
              aria-label={`${caseLabel} image progress`}
              aria-valuemin={1}
              aria-valuemax={totalImages}
              aria-valuenow={activeIndex + 1}
            >
              <span
                className="block h-full rounded-full bg-gold-400 transition-[width] duration-300 motion-reduce:transition-none"
                style={{ width: `${((activeIndex + 1) / totalImages) * 100}%` }}
              />
            </div>
            <button
              type="button"
              onClick={showNext}
              className="text-gold-300 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
            >
              Next
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-2 text-center text-xs text-gray-500">Swipe the image or use the arrows</p>
        </div>
      )}

      <figcaption id={captionId} className="border-t border-white/10 p-5 sm:p-6">
        <p className="leading-7 text-gray-200">
          Published educational case from {journalName}. The case illustrates one possible treatment
          pathway.
        </p>
        <p className="mt-3 text-sm leading-6 text-gray-400">Courtesy: {authors}</p>
        <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs leading-5 text-gray-500">
          <a
            href={articleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold-300 inline-flex min-h-11 items-center gap-2 font-semibold hover:text-white"
          >
            Original article <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
          <a
            href="https://creativecommons.org/licenses/by/4.0/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold-300 inline-flex min-h-11 items-center font-semibold hover:text-white"
          >
            CC BY 4.0
          </a>
          <span>Original published image files shown without cropping or reshaping.</span>
        </p>
      </figcaption>
    </figure>
  );
}
