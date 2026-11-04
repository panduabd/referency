import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Bookmark, 
  BookmarkSharp, 
  Copy, 
  Check, 
  Close, 
  ChevronLeft, 
  ChevronRight 
} from 'pixelarticons/react';
import { useAppStore } from '../store/useAppStore';
import { ReferenceCard } from '../components/ReferenceCard';

export const ReferenceDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [copied, setCopied] = useState(false);

  const { 
    references, 
    userRole, 
    openAuthModal, 
    toggleBookmark, 
    isBookmarked, 
    addToast 
  } = useAppStore();

  const reference = references.find((r) => r.id === id && r.status === 'approved');

  const slides = reference
    ? reference.images && reference.images.length > 0
      ? reference.images
      : [reference.coverImage]
    : [];

  const slideQuery = searchParams.get('slide');
  const activeSlideIndex =
    slideQuery !== null && !isNaN(Number(slideQuery))
      ? Math.max(0, Math.min(slides.length - 1, parseInt(slideQuery, 10)))
      : null;

  const isEnlargedOpen = activeSlideIndex !== null && slides.length > 0;

  const closeEnlarged = useCallback(() => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete('slide');
        return next;
      },
      { replace: true }
    );
  }, [setSearchParams]);

  const goToSlide = useCallback(
    (index: number) => {
      const nextIndex = (index + slides.length) % slides.length;
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.set('slide', String(nextIndex));
          return next;
        },
        { replace: true }
      );
    },
    [slides.length, setSearchParams]
  );

  // Keyboard navigation for enlarged dialog (Escape to close, Left/Right arrows)
  useEffect(() => {
    if (!isEnlargedOpen || activeSlideIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeEnlarged();
      } else if (e.key === 'ArrowLeft' && slides.length > 1) {
        goToSlide(activeSlideIndex - 1);
      } else if (e.key === 'ArrowRight' && slides.length > 1) {
        goToSlide(activeSlideIndex + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isEnlargedOpen, activeSlideIndex, slides.length, closeEnlarged, goToSlide]);

  if (!reference) {
    return (
      <div className="flex min-h-[calc(100vh-96px)] flex-col bg-white text-neutral-950">
        <main className="site-container flex flex-1 flex-col items-center justify-center py-20 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-neutral-950">
            Reference not found
          </h1>
          <p className="mt-2 text-sm text-neutral-500 max-w-md">
            This brand reference is unavailable, pending approval, or does not exist.
          </p>
          <Link
            to="/discover"
            className="hover-fill-dark mt-6 inline-flex items-center gap-2 rounded-full bg-neutral-950 px-6 py-2.5 text-xs font-semibold text-white"
          >
            <ArrowLeft width={16} height={16} aria-hidden="true" />
            Back to Discover
          </Link>
        </main>
      </div>
    );
  }

  const brandName = reference.brand.name;
  const saved = isBookmarked(reference.id);

  const moreBrandPosts = references.filter(
    (r) =>
      r.status === 'approved' &&
      r.id !== reference.id &&
      r.brand.name.trim().toLowerCase() === brandName.trim().toLowerCase()
  );

  const handleSave = () => {
    if (userRole === 'Guest') {
      openAuthModal('Log in to save your inspiration');
      return;
    }
    const isNowSaved = toggleBookmark(reference.id);
    addToast({
      title: isNowSaved ? `Saved ${brandName}` : `Removed ${brandName}`,
      description: isNowSaved ? 'Saved to your inspiration.' : 'Removed from your inspiration.',
      type: 'success'
    });
  };

  const handleCopyLink = async () => {
    try {
      const shareUrl = `${window.location.origin}/references/${reference.id}`;
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = shareUrl;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      addToast({
        title: 'Link copied',
        description: 'Reference link copied to clipboard.',
        type: 'success'
      });
    } catch {
      addToast({
        title: 'Could not copy link',
        type: 'warning'
      });
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-96px)] flex-col bg-white text-neutral-950">
      <main className="site-container w-full flex-1 pt-6 pb-20 sm:pt-8 sm:pb-28">
        {/* Back navigation */}
        <div className="mb-6 sm:mb-8">
          <Link
            to="/discover"
            className="hover-fill-light inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold text-neutral-600 transition-colors hover:text-neutral-950"
          >
            <ArrowLeft width={16} height={16} aria-hidden="true" />
            Back to Discover
          </Link>
        </div>

        {/* Brand Header */}
        <section aria-label={`${brandName} profile`} className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
          <div className="flex h-18 w-18 sm:h-20 sm:w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950 text-white">
            {reference.brand.logoUrl ? (
              <img
                src={reference.brand.logoUrl}
                alt=""
                className="h-full w-full object-cover grayscale"
              />
            ) : (
              <span
                className="flex h-full w-full items-center justify-center font-bold text-base sm:text-lg"
                style={{
                  backgroundColor: reference.brand.logoBg || '#0f172a',
                  color: reference.brand.logoTextColor || '#ffffff'
                }}
              >
                {reference.brand.logoText || brandName.slice(0, 2).toUpperCase()}
              </span>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                {brandName}
              </h1>
              {reference.isNew && (
                <span className="rounded-full border border-blue-600/40 px-2.5 py-0.5 text-[10px] font-semibold text-blue-600">
                  NEW
                </span>
              )}
            </div>

            <p className="mt-1 text-xs font-medium text-neutral-500 sm:text-sm">
              {reference.category}
            </p>

            <p className="mt-2 max-w-2xl text-xs font-medium leading-relaxed text-neutral-600 sm:text-sm">
              {reference.title}
            </p>

            {/* Action buttons */}
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={handleSave}
                aria-label={saved ? `Remove ${brandName} from saved` : `Save ${brandName}`}
                className="hover-fill-dark inline-flex items-center gap-2 rounded-full bg-neutral-950 px-6 py-2.5 text-xs font-semibold text-white transition-colors"
              >
                {saved ? (
                  <BookmarkSharp width={16} height={16} aria-hidden="true" />
                ) : (
                  <Bookmark width={16} height={16} aria-hidden="true" />
                )}
                <span>{saved ? 'Saved' : 'Save'}</span>
              </button>

              <button
                type="button"
                aria-label="Copy reference link"
                onClick={handleCopyLink}
                className="hover-fill-light flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-neutral-700 transition-colors hover:text-neutral-950 sm:h-10 sm:w-10"
              >
                {copied ? (
                  <Check width={18} height={18} aria-hidden="true" />
                ) : (
                  <Copy width={18} height={18} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Gallery of Brand Posts */}
        <section aria-label={`${brandName} posts`} className="mt-10 sm:mt-12">
          <div className="border-b border-neutral-100 pb-3">
            <h2 className="text-sm font-semibold text-neutral-950">
              <span>Posts</span> ({slides.length})
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {slides.map((image, index) => (
              <button
                key={index}
                type="button"
                onClick={() => goToSlide(index)}
                aria-label={`View enlarged slide ${index + 1} of ${slides.length}`}
                className="group/item relative aspect-[3/4] w-full overflow-hidden rounded-[8px] bg-[#E5E7EB] text-left focus-visible:outline-offset-[-3px]"
              >
                <img
                  src={image}
                  alt={`${brandName} design, slide ${index + 1}`}
                  loading="lazy"
                  width={600}
                  height={800}
                  className="h-full w-full object-cover transition-transform duration-200 group-hover/item:scale-[1.02]"
                />
                <span className="absolute bottom-2.5 right-2.5 rounded-[4px] bg-neutral-950/70 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm opacity-90">
                  {index + 1} / {slides.length}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* More approved posts from same brand if any */}
        {moreBrandPosts.length > 0 && (
          <section aria-label={`More references from ${brandName}`} className="mt-14 sm:mt-16">
            <div className="border-b border-neutral-100 pb-3">
              <h2 className="text-base font-bold text-neutral-950">
                More from {brandName}
              </h2>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {moreBrandPosts.map((ref) => (
                <ReferenceCard key={ref.id} reference={ref} />
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Routed Enlarged View Dialog (10px corners, keyboard accessible) */}
      {isEnlargedOpen && activeSlideIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${brandName} slide ${activeSlideIndex + 1}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/70 backdrop-blur-sm"
          onClick={closeEnlarged}
        >
          <div
            className="relative max-h-[92vh] max-w-4xl w-full overflow-hidden rounded-[10px] bg-white shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top modal header */}
            <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-3">
              <span className="text-xs font-semibold text-neutral-600">
                Slide {activeSlideIndex + 1} of {slides.length}
              </span>
              <button
                type="button"
                aria-label="Close enlarged view"
                onClick={closeEnlarged}
                className="hover-fill-light flex h-8 w-8 items-center justify-center rounded-full text-neutral-500 hover:text-neutral-950"
              >
                <Close width={18} height={18} aria-hidden="true" />
              </button>
            </div>

            {/* Image viewport */}
            <div className="relative flex flex-1 items-center justify-center bg-neutral-100 p-4 sm:p-6 overflow-hidden">
              <img
                src={slides[activeSlideIndex]}
                alt={`${brandName} slide ${activeSlideIndex + 1}`}
                className="max-h-[75vh] w-auto max-w-full rounded-[8px] object-contain shadow-sm"
              />

              {slides.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous slide"
                    onClick={() => goToSlide(activeSlideIndex - 1)}
                    className="hover-fill-light absolute left-4 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-neutral-800 shadow-md"
                  >
                    <ChevronLeft width={20} height={20} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next slide"
                    onClick={() => goToSlide(activeSlideIndex + 1)}
                    className="hover-fill-light absolute right-4 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-neutral-800 shadow-md"
                  >
                    <ChevronRight width={20} height={20} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
