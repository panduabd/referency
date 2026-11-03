import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, BookmarkSharp, Bookmark } from 'pixelarticons/react';
import { ReferenceItem } from '../types';
import { useAppStore } from '../store/useAppStore';
import { Button03 } from '@/components/ui/pixel-broke-button';

interface ReferenceCardProps {
  reference: ReferenceItem;
  isGated?: boolean;
}

export const ReferenceCard: React.FC<ReferenceCardProps> = ({ reference, isGated = false }) => {
  const { userRole, openAuthModal, openDetailModal, openSaveToCollectionModal, isBookmarked } = useAppStore();
  const [slide, setSlide] = useState(0);
  const brandName = reference.brand.name;
  const slides = reference.images.length ? reference.images : [reference.coverImage];
  const open = () => {
    if (isGated) openAuthModal('Log in to explore more brand references');
    else openDetailModal(reference.id);
  };
  const changeSlide = (index: number) => {
    if (isGated) { openAuthModal('Log in to explore more brand references'); return; }
    setSlide((index + slides.length) % slides.length);
  };
  const save = () => {
    if (userRole === 'Guest' || isGated) openAuthModal('Log in to save your inspiration');
    else openSaveToCollectionModal(reference.id);
  };
  const saved = isBookmarked(reference.id);

  return (
    <article className="group/card min-w-0 rounded-[8px]" aria-label={`${brandName} reference`}>
      <div className="reference-image group/image relative aspect-[3/4] overflow-hidden rounded-[8px] bg-[#E5E7EB]">
        <Button03
          variant="unstyled"
          aria-label={`View ${brandName} reference`}
          onClick={open}
          className="reference-cover block h-full w-full cursor-pointer rounded-[8px] focus-visible:outline-offset-[-3px]"
        >
          <img src={slides[slide]} alt={`${brandName} design, slide ${slide + 1}`} loading="lazy" width={600} height={800} className="h-full w-full object-cover" />
        </Button03>
        {slides.length > 1 && (
          <div className="slide-controls pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 ease-in-out group-hover/image:opacity-100 group-focus-within/image:opacity-100">
            <Button03
              aria-label={`Previous slide for ${brandName}`}
              onClick={() => changeSlide(slide - 1)}
              variant="secondary"
              size="icon-sm"
              className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-auto"
            >
              <ChevronLeft width={18} height={18} aria-hidden="true" />
            </Button03>
            <Button03
              aria-label={`Next slide for ${brandName}`}
              onClick={() => changeSlide(slide + 1)}
              variant="secondary"
              size="icon-sm"
              className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-auto"
            >
              <ChevronRight width={18} height={18} aria-hidden="true" />
            </Button03>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-[8px] bg-white/95 px-2.5 py-2 pointer-events-auto">
              {slides.map((_, index) => (
                <Button03
                  key={index}
                  variant="unstyled"
                  aria-label={`Slide ${index + 1} for ${brandName}`}
                  aria-current={slide === index ? 'true' : undefined}
                  onClick={() => changeSlide(index)}
                  className={`h-1.5 w-1.5 rounded-full ${slide === index ? 'bg-neutral-950' : 'bg-neutral-300'}`}
                />
              ))}
            </div>
            <span role="status" className="sr-only">Slide {slide + 1} of {slides.length}</span>
          </div>
        )}
      </div>
      <div className="mt-4 flex items-center justify-between gap-2">
        <Button03
          variant="unstyled"
          onClick={open}
          className="brand-caption flex min-w-0 flex-1 items-center gap-3 rounded-[8px] text-left"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-neutral-200 bg-neutral-950 text-[10px] font-semibold text-white">
            {reference.brand.logoUrl ? <img src={reference.brand.logoUrl} alt="" className="h-full w-full object-cover grayscale" /> : reference.brand.logoText || brandName.slice(0, 2).toUpperCase()}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[13px] font-semibold leading-5 text-neutral-900">{brandName}</span>
            <span className="block truncate text-[11px] leading-5 text-neutral-500">{reference.category}</span>
          </span>
        </Button03>
        <Button03
          type="button"
          aria-label={`Save ${brandName} to collection`}
          onClick={save}
          variant="secondary"
          size="icon-sm"
          className="card-save pointer-events-none shrink-0 opacity-0 group-hover/card:pointer-events-auto group-hover/card:opacity-100 group-focus-within/card:pointer-events-auto group-focus-within/card:opacity-100"
        >
          {saved ? <BookmarkSharp width={18} height={18} aria-hidden="true" /> : <Bookmark width={18} height={18} aria-hidden="true" />}
        </Button03>
      </div>
    </article>
  );
};
