import React, { useState, useEffect, useCallback } from 'react';
import {
  RiArrowLeftSLine as ChevronLeft,
  RiArrowRightSLine as ChevronRight,
  RiCloseLine as Close,
  RiBookmarkFill as BookmarkSharp,
  RiFileCopyLine as Copy,
  RiCheckLine as Check,
  RiShareLine as ShareIcon,
} from '@remixicon/react';
import xeniLogo from '../../image/XENI WHITE.png';
import { ReferenceItem } from '../types';
import { useAppStore } from '../store/useAppStore';

interface EnlargedReferenceModalProps {
  reference: ReferenceItem | null;
  initialSlideIndex?: number;
  isOpen: boolean;
  onClose: () => void;
  customImages?: string[];
}

export const EnlargedReferenceModal: React.FC<EnlargedReferenceModalProps> = ({
  reference,
  initialSlideIndex = 0,
  isOpen,
  onClose,
  customImages,
}) => {
  const { userRole, openAuthModal, toggleSaveReference, isReferenceSaved, addToast } = useAppStore();
  const [activeSlideIndex, setActiveSlideIndex] = useState(initialSlideIndex);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setActiveSlideIndex(initialSlideIndex);
  }, [initialSlideIndex, reference]);

  if (!isOpen || !reference) return null;

  const slides = customImages && customImages.length > 0
    ? customImages
    : reference.images && reference.images.length > 0
    ? reference.images
    : [reference.coverImage];

  const brandName = reference.brand.name;
  const saved = isReferenceSaved(reference.id);

  const goToSlide = useCallback((index: number) => {
    const nextIndex = (index + slides.length) % slides.length;
    setActiveSlideIndex(nextIndex);
  }, [slides.length]);

  // Keyboard navigation for enlarged dialog (Escape to close, Left/Right arrows)
  useEffect(() => {
    if (!isOpen || !reference) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && slides.length > 1) {
        goToSlide(activeSlideIndex - 1);
      } else if (e.key === 'ArrowRight' && slides.length > 1) {
        goToSlide(activeSlideIndex + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, reference, slides.length, activeSlideIndex, onClose, goToSlide]);

  const handleSave = () => {
    if (userRole === 'Guest') {
      openAuthModal('Log in to save inspiration');
      return;
    }
    toggleSaveReference(reference.id);
  };

  const handleCopy = async () => {
    try {
      const currentImageUrl = slides[activeSlideIndex] || reference.coverImage;
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(currentImageUrl);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      addToast({
        title: 'Image link copied',
        description: 'Design asset link copied to clipboard.',
        type: 'success',
      });
    } catch {
      addToast({
        title: 'Could not copy link',
        type: 'warning',
      });
    }
  };

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/references/${reference.id}`;
    const shareData = {
      title: `${brandName} on Referency`,
      text: `Check out ${brandName} design on Referency`,
      url: shareUrl,
    };
    try {
      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareUrl);
        addToast({
          title: 'Link copied',
          description: 'Reference link copied to clipboard.',
          type: 'success',
        });
      }
    } catch {
      // ignore
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${brandName} view`}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center p-3 sm:p-5 bg-neutral-950/65 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      {/* Main Modal Card (Full White, No Shadows, 10px Rounded) */}
      <div
        className="relative w-full max-w-6xl h-[86vh] sm:h-[88vh] rounded-[10px] bg-white text-neutral-900 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 shrink-0 bg-white">
          {/* Brand Logo Only */}
          <div className="flex items-center">
            <div
              className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center overflow-hidden rounded-full p-1.5"
              style={{
                backgroundColor: reference.brand.logoBg || '#111827',
              }}
            >
              {reference.brand.logoUrl ? (
                <img
                  src={reference.brand.logoUrl}
                  alt={`${brandName} logo`}
                  className="h-full w-full object-contain"
                />
              ) : (
                <span
                  className="text-[10px] font-bold"
                  style={{ color: reference.brand.logoTextColor || '#ffffff' }}
                >
                  {reference.brand.logoText || brandName.slice(0, 2).toUpperCase()}
                </span>
              )}
            </div>
          </div>

          {/* Close Button Only */}
          <button
            type="button"
            aria-label="Close enlarged view"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 hover:text-neutral-950 transition-colors"
            title="Close"
          >
            <Close size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Image Canvas / Viewport */}
        <div className="relative flex flex-1 items-center justify-center bg-white p-4 sm:p-6 overflow-hidden">
          <img
            src={slides[activeSlideIndex] || reference.coverImage}
            alt={`${brandName} slide ${activeSlideIndex + 1}`}
            className="max-h-[62vh] sm:max-h-[66vh] w-auto max-w-full object-contain transition-transform duration-200 rounded-[10px]"
          />

          {/* Navigation Arrows */}
          {slides.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() => goToSlide(activeSlideIndex - 1)}
                className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-neutral-100/90 hover:bg-neutral-200 text-neutral-800 transition-all hover:scale-105 active:scale-95"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => goToSlide(activeSlideIndex + 1)}
                className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-neutral-100/90 hover:bg-neutral-200 text-neutral-800 transition-all hover:scale-105 active:scale-95"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Bottom Info & Action Bar */}
        <div className="relative flex items-center justify-between px-5 sm:px-6 py-4 shrink-0 bg-white">
          {/* Left: Found in category */}
          <div className="flex items-center gap-2 text-xs text-neutral-500 font-medium">
            <span className="hidden sm:inline">Found in</span>
            <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-[11px] font-semibold text-neutral-800">
              {reference.category}
            </span>
          </div>

          {/* Center: Action Pill (Save, Copy, Share - Absolutely Centered) */}
          <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-1 rounded-full bg-neutral-100 p-1">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded-full bg-neutral-950 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-neutral-800"
            >
              <BookmarkSharp size={13} className={saved ? "text-white" : "text-neutral-400"} />
              <span>{saved ? 'Saved' : 'Save'}</span>
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-full hover:bg-neutral-200 text-neutral-800 px-3.5 py-1.5 text-xs font-medium transition-colors"
            >
              {copied ? (
                <Check size={13} className="text-emerald-600" />
              ) : (
                <Copy size={13} />
              )}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              type="button"
              aria-label="Share reference"
              onClick={handleShare}
              className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-neutral-200 text-neutral-600 hover:text-neutral-950 transition-colors"
              title="Share reference"
            >
              <ShareIcon size={14} aria-hidden="true" />
            </button>
          </div>

          {/* Right: Generate with XENI */}
          <div className="flex items-center text-right ml-auto">
            <div className="group/modal-tooltip relative">
              <a
                href="https://xenilabs.app"
                target="_blank"
                rel="noopener noreferrer"
                className="hover-fill-dark inline-flex items-center justify-center rounded-full bg-neutral-950 hover:bg-neutral-800 px-4 py-2 text-xs font-semibold text-white transition-colors"
              >
                <span className="flex items-center gap-1.5 leading-none">
                  <span>Generate with</span>
                  <img
                    src={xeniLogo}
                    alt="XENI"
                    className="h-[10.5px] sm:h-[11px] w-auto object-contain shrink-0 -translate-y-[1px] brightness-100"
                  />
                </span>
              </a>

              {/* Tooltip */}
              <div
                role="tooltip"
                className="pointer-events-none absolute bottom-full right-0 mb-2 hidden group-hover/modal-tooltip:flex group-focus-within/modal-tooltip:flex whitespace-nowrap rounded-lg bg-neutral-950/95 px-3 py-1.5 text-xs font-normal text-white shadow-xl backdrop-blur-sm z-50 animate-in fade-in duration-150"
              >
                <span>Generate AI designs inspired by this reference with XENI</span>
                <span className="absolute top-full right-6 border-4 border-transparent border-t-neutral-950/95" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
