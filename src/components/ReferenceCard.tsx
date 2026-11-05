import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RiArrowLeftSLine as ChevronLeft, RiArrowRightSLine as ChevronRight, RiBookmarkFill as BookmarkSharp, RiBookmarkLine as Bookmark } from '@remixicon/react';
import { ReferenceItem } from '../types';
import { useAppStore } from '../store/useAppStore';

interface ReferenceCardProps {
  reference: ReferenceItem;
  isGated?: boolean;
  onImageClick?: (reference: ReferenceItem, slideIndex: number) => void;
}

export const ReferenceCard: React.FC<ReferenceCardProps> = ({ reference, isGated = false, onImageClick }) => {
  const navigate = useNavigate();
  const { userRole, openAuthModal, toggleSaveReference, isReferenceSaved } = useAppStore();
  const [slide, setSlide] = useState(0);
  const brandName = reference.brand.name;
  const slides = reference.images.length ? reference.images : [reference.coverImage];

  const handleImageClick = () => {
    if (isGated) {
      openAuthModal('Log in to explore more brand references');
      return;
    }
    if (onImageClick) {
      onImageClick(reference, slide);
    } else {
      navigate(`/references/${reference.id}`);
    }
  };

  const handleBrandClick = () => {
    if (isGated) {
      openAuthModal('Log in to explore more brand references');
      return;
    }
    navigate(`/references/${reference.id}`);
  };
  const changeSlide = (index: number) => {
    if (isGated) { openAuthModal('Log in to explore more brand references'); return; }
    setSlide((index + slides.length) % slides.length);
  };
  const save = (e?: React.MouseEvent) => {
    e?.stopPropagation?.();
    if (userRole === 'Guest' || isGated) openAuthModal('Log in to save your inspiration');
    else toggleSaveReference(reference.id);
  };
  const saved = isReferenceSaved(reference.id);

  return (
    <article className="group/card min-w-0 rounded-[8px]" aria-label={`${brandName} reference`}>
      <div className="reference-image group/image relative aspect-[3/4] overflow-hidden rounded-[8px] bg-[#E5E7EB]">
        <button aria-label={`View ${brandName} reference`} onClick={handleImageClick} className="reference-cover block h-full w-full cursor-pointer rounded-[8px] focus-visible:outline-offset-[-3px]">
          <img src={slides[slide]} alt={`${brandName} design, slide ${slide + 1}`} loading="lazy" width={600} height={800} className="h-full w-full object-cover" />
        </button>
        {slides.length > 1 && (
          <div className="slide-controls pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 ease-in-out group-hover/image:opacity-100 group-focus-within/image:opacity-100">
            <button aria-label={`Previous slide for ${brandName}`} onClick={() => changeSlide(slide - 1)} className="hover-fill-light absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white"><ChevronLeft size={20} aria-hidden="true" /></button>
            <button aria-label={`Next slide for ${brandName}`} onClick={() => changeSlide(slide + 1)} className="hover-fill-light absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white"><ChevronRight size={20} aria-hidden="true" /></button>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-[8px] bg-white/95 px-2.5 py-2">
              {slides.map((_, index) => (
                <button key={index} aria-label={`Slide ${index + 1} for ${brandName}`} aria-current={slide === index ? 'true' : undefined} onClick={() => changeSlide(index)} className={`h-1.5 w-1.5 rounded-full ${slide === index ? 'hover-fill-dark bg-neutral-950' : 'hover-fill-dot bg-neutral-300'}`} />
              ))}
            </div>
            <span role="status" className="sr-only">Slide {slide + 1} of {slides.length}</span>
          </div>
        )}
      </div>
      <div className="mt-4 flex items-center justify-between gap-2">
        <button onClick={handleBrandClick} className="hover-fill-light brand-caption flex min-w-0 flex-1 items-center gap-3 rounded-[8px] text-left">
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full p-1.5 text-[10px] font-semibold"
            style={{
              backgroundColor: reference.brand.logoBg || '#111827',
              color: reference.brand.logoTextColor || '#ffffff'
            }}
          >
            {reference.brand.logoUrl ? (
              <img src={reference.brand.logoUrl} alt="" className="h-full w-full object-contain" />
            ) : (
              reference.brand.logoText || brandName.slice(0, 2).toUpperCase()
            )}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[13px] font-semibold leading-5">{brandName}</span>
            <span className="block truncate text-[11px] leading-5 text-neutral-500">{reference.category}</span>
          </span>
        </button>
        <button type="button" aria-label={`Save ${brandName} to collection`} onClick={save} className="hover-fill-light card-save pointer-events-none flex h-9 w-9 shrink-0 items-center justify-center rounded-full opacity-0 group-hover/card:pointer-events-auto group-hover/card:opacity-100 group-focus-within/card:pointer-events-auto group-focus-within/card:opacity-100">
          {saved ? <BookmarkSharp size={20} aria-hidden="true" /> : <Bookmark size={20} aria-hidden="true" />}
        </button>
      </div>
    </article>
  );
};
