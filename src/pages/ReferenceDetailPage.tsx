import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { 
  RiArrowLeftLine as ArrowLeft, 
  RiBookmarkLine as Bookmark, 
  RiBookmarkFill as BookmarkSharp, 
  RiFileCopyLine as Copy, 
  RiCheckLine as Check, 
  RiCloseLine as Close, 
  RiArrowLeftSLine as ChevronLeft, 
  RiArrowRightSLine as ChevronRight,
  RiShareForwardLine as ShareIcon
} from '@remixicon/react';
import xeniLogo from '../../image/XENI WHITE.png';
import { useAppStore } from '../store/useAppStore';
import { DiscoverFooter } from '../components/DiscoverFooter';
import { Tabs } from '@/components/ui/vercel-tabs';
import { cn } from '@/lib/utils';

const DETAIL_TABS = [
  { id: 'grid', label: 'Grid Posts' },
  { id: 'vertical', label: 'Vertical Stories' },
];

export const ReferenceDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'grid' | 'vertical'>('grid');
  const [copiedCardIndex, setCopiedCardIndex] = useState<number | null>(null);

  const { 
    references, 
    userRole, 
    openAuthModal, 
    toggleSaveBrand, 
    toggleSaveReference, 
    isBrandSaved, 
    isReferenceSaved, 
    addToast 
  } = useAppStore();

  const reference = references.find((r) => r.id === id && r.status === 'approved');

  const baseSlides = reference
    ? reference.images && reference.images.length > 0
      ? reference.images
      : [reference.coverImage]
    : [];

  // Generate 20 sample mock cards (4 rows of 5 cards)
  const cards = useMemo(() => {
    if (!reference) return [];
    return Array.from({ length: 20 }, (_, idx) => {
      return baseSlides[idx % baseSlides.length] || reference.coverImage;
    });
  }, [baseSlides, reference]);

  const slideQuery = searchParams.get('slide');
  const activeSlideIndex =
    slideQuery !== null && !isNaN(Number(slideQuery))
      ? Math.max(0, Math.min(cards.length - 1, parseInt(slideQuery, 10)))
      : null;

  const isEnlargedOpen = activeSlideIndex !== null && cards.length > 0;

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
      const nextIndex = (index + cards.length) % cards.length;
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.set('slide', String(nextIndex));
          return next;
        },
        { replace: true }
      );
    },
    [cards.length, setSearchParams]
  );

  // Keyboard navigation for enlarged dialog (Escape to close, Left/Right arrows)
  useEffect(() => {
    if (!isEnlargedOpen || activeSlideIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeEnlarged();
      } else if (e.key === 'ArrowLeft' && cards.length > 1) {
        goToSlide(activeSlideIndex - 1);
      } else if (e.key === 'ArrowRight' && cards.length > 1) {
        goToSlide(activeSlideIndex + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isEnlargedOpen, activeSlideIndex, cards.length, closeEnlarged, goToSlide]);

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
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Discover
          </Link>
        </main>
      </div>
    );
  }

  const brandName = reference.brand.name;
  const saved = isBrandSaved(reference.id);
  const isDetailSaved = isReferenceSaved(reference.id);

  const handleSave = () => {
    if (userRole === 'Guest') {
      openAuthModal('Log in to save your inspiration');
      return;
    }
    toggleSaveBrand(reference.id);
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

  const handleCopyCard = async (imageUrl: string, index: number) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(imageUrl);
      }
      setCopiedCardIndex(index);
      setTimeout(() => setCopiedCardIndex(null), 2000);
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

  const handleSaveCard = () => {
    if (userRole === 'Guest') {
      openAuthModal('Log in to save inspiration');
      return;
    }
    toggleSaveReference(reference.id);
  };

  const handleShare = async () => {
    const shareData = {
      title: `${brandName} on Referency`,
      text: `Check out ${brandName} design on Referency`,
      url: window.location.href,
    };
    try {
      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        addToast({
          title: 'Link copied',
          description: 'Reference link copied to clipboard.',
          type: 'success',
        });
      }
    } catch {
      // ignore cancelled
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-96px)] flex-col bg-white text-neutral-950">
      {/* Brand Header: Full width darker footer-like gradient with soft white fade towards bottom */}
      <section
        aria-label={`${brandName} profile`}
        className="reference-detail-header w-full border-none text-white shadow-none"
      >
        <div className="site-container pt-6 pb-16 sm:pt-8 sm:pb-24">
          {/* Discover navigation flush left with logo */}
          <div className="mb-5 sm:mb-6">
            <Link
              to="/discover"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 transition-colors hover:text-white group"
            >
              <ArrowLeft size={16} aria-hidden="true" className="transition-transform group-hover:-translate-x-0.5" />
              <span>Discover</span>
            </Link>
          </div>

          <div className="flex flex-col gap-5 sm:gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-6 min-w-0">
              {/* Mobile top row: Logo on left, Brand Name + Category on right */}
              <div className="flex items-center gap-3.5 sm:gap-6 sm:contents">
                {/* Brand logo */}
                <div
                  className="flex h-[72px] w-[72px] sm:h-28 sm:w-28 md:h-32 md:w-32 shrink-0 items-center justify-center overflow-hidden rounded-2xl p-3 sm:p-4 shadow-none"
                  style={{
                    backgroundColor: reference.brand.logoBg || '#111827'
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
                      className="flex h-full w-full items-center justify-center font-bold text-xl sm:text-3xl"
                      style={{
                        color: reference.brand.logoTextColor || '#ffffff'
                      }}
                    >
                      {reference.brand.logoText || brandName.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>

                {/* Brand Name & Category next to logo on mobile */}
                <div className="min-w-0 sm:hidden">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="text-xl font-bold tracking-tight text-white">
                      {brandName}
                    </h1>
                    {reference.isNew && (
                      <span className="rounded-full border border-white/40 bg-white/10 px-2 py-0.5 text-[9px] font-semibold text-white">
                        NEW
                      </span>
                    )}
                  </div>

                  <p className="mt-0.5 text-xs font-semibold text-white/80">
                    {reference.category}
                  </p>
                </div>
              </div>

              {/* Description below logo on mobile; Full Title, Category & Description on desktop */}
              <div className="min-w-0">
                <div className="hidden sm:block">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {brandName}
                    </h1>
                    {reference.isNew && (
                      <span className="rounded-full border border-white/40 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                        NEW
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-xs font-semibold text-white/80 sm:text-sm">
                    {reference.category}
                  </p>
                </div>

                <p className="mt-1 sm:mt-2 max-w-2xl text-xs font-medium leading-relaxed text-white/90 sm:text-sm">
                  {reference.title}
                </p>
              </div>
            </div>

            {/* Action buttons on the right */}
            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 self-start sm:self-center sm:ml-auto flex-wrap">
              {/* Generate with XENI Button with Tooltip */}
              <div className="group/tooltip relative">
                <a
                  href="https://xenilabs.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-fill-light inline-flex items-center justify-center rounded-full border border-white/30 bg-white/15 px-4 sm:px-5 py-2 sm:py-2.5 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/25"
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
                  className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover/tooltip:flex group-focus-within/tooltip:flex whitespace-nowrap rounded-lg bg-neutral-950/95 px-3 py-1.5 text-xs font-normal text-white shadow-xl backdrop-blur-sm z-50 animate-in fade-in duration-150"
                >
                  <span>Generate AI designs inspired by this reference with XENI</span>
                  <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-neutral-950/95" />
                </div>
              </div>

              <button
                type="button"
                onClick={handleSave}
                aria-label={saved ? `Remove ${brandName} from saved` : `Save ${brandName}`}
                className="hover-fill-light flex h-9 w-9 sm:h-auto sm:w-auto items-center justify-center sm:inline-flex sm:gap-2 rounded-full bg-white sm:px-6 sm:py-2.5 text-xs font-semibold text-neutral-950 shadow-sm transition-colors hover:bg-neutral-100"
                title={saved ? `Remove ${brandName} from saved` : `Save ${brandName}`}
              >
                {saved ? (
                  <BookmarkSharp size={16} aria-hidden="true" className="text-neutral-950" />
                ) : (
                  <Bookmark size={16} aria-hidden="true" className="text-neutral-950" />
                )}
                <span className="hidden sm:inline">{saved ? 'Saved' : 'Save'}</span>
              </button>

              <button
                type="button"
                aria-label="Copy reference link"
                onClick={handleCopyLink}
                className="hover-fill-light flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25"
                title="Copy reference link"
              >
                {copied ? (
                  <Check size={18} aria-hidden="true" />
                ) : (
                  <Copy size={18} aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                aria-label="Share reference"
                onClick={handleShare}
                className="hover-fill-light flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25"
                title="Share reference"
              >
                <ShareIcon size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main content below header */}
      <main className="site-container w-full flex-1 pt-8 pb-20 sm:pt-10 sm:pb-28">
        {/* Gallery with Grid and Vertical Tabs */}
        <section aria-label={`${brandName} media`} className="mt-2">
          <div className="mb-6">
            <Tabs
              tabs={DETAIL_TABS}
              activeTab={activeTab}
              onTabChange={(tabId) => setActiveTab(tabId as 'grid' | 'vertical')}
            />
          </div>

          <div
            className={cn(
              "mt-6 grid gap-4 sm:gap-6",
              "grid-cols-2 min-[480px]:grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5"
            )}
          >
            {cards.map((image, index) => (
              <div
                key={index}
                className={cn(
                  "group/item relative w-full overflow-hidden rounded-[8px] bg-[#E5E7EB] text-left",
                  activeTab === 'grid' ? "aspect-[3/4]" : "aspect-[9/16]"
                )}
              >
                <button
                  type="button"
                  onClick={() => goToSlide(index)}
                  aria-label={`View enlarged slide ${index + 1}`}
                  className="absolute inset-0 h-full w-full cursor-pointer focus-visible:outline-offset-[-3px] focus-visible:outline-neutral-950"
                >
                  <img
                    src={image}
                    alt={`${brandName} design ${index + 1}`}
                    loading="lazy"
                    width={activeTab === 'grid' ? 600 : 540}
                    height={activeTab === 'grid' ? 800 : 960}
                    className="h-full w-full object-cover transition-transform duration-200 group-hover/item:scale-[1.02]"
                  />
                </button>

                {/* Hover Action Buttons: Copy and Save small bottom-right */}
                <div className="absolute bottom-2.5 right-2.5 z-20 flex items-center gap-1.5 opacity-0 transition-opacity duration-200 group-hover/item:opacity-100 group-focus-within/item:opacity-100">
                  <button
                    type="button"
                    aria-label={`Copy design ${index + 1} link`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopyCard(image, index);
                    }}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-neutral-900 shadow-md backdrop-blur-sm transition-all hover:scale-105 hover:bg-white active:scale-95"
                    title="Copy link"
                  >
                    {copiedCardIndex === index ? (
                      <Check size={14} aria-hidden="true" className="text-emerald-600" />
                    ) : (
                      <Copy size={14} aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    aria-label={`Save design ${index + 1} to All saved`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSaveCard();
                    }}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-neutral-900 shadow-md backdrop-blur-sm transition-all hover:scale-105 hover:bg-white active:scale-95"
                    title={isDetailSaved ? "Saved" : "Save"}
                  >
                    {isDetailSaved ? (
                      <BookmarkSharp size={14} aria-hidden="true" className="text-neutral-950" />
                    ) : (
                      <Bookmark size={14} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <DiscoverFooter />

      {/* Routed Mobbin-style Full White Enlarged View Dialog */}
      {isEnlargedOpen && activeSlideIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${brandName} ${activeTab === 'grid' ? 'Grid Posts' : 'Vertical Stories'} view`}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center p-3 sm:p-5 bg-neutral-950/65 backdrop-blur-md animate-in fade-in duration-200"
          onClick={closeEnlarged}
        >
          {/* Main Modal Card (Full White, No Shadows, 10px Rounded) */}
          <div
            className="relative w-full max-w-6xl h-[86vh] sm:h-[88vh] rounded-[10px] bg-white text-neutral-900 flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Modal Header */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 shrink-0 bg-white">
              {/* Brand Logo Only (Text removed, no shadow) */}
              <div className="flex items-center">
                <div
                  className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center overflow-hidden rounded-full p-1.5"
                  style={{
                    backgroundColor: reference.brand.logoBg || '#111827'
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

              {/* Close Button Only (No stroke, no shadow) */}
              <button
                type="button"
                aria-label="Close enlarged view"
                onClick={closeEnlarged}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 hover:text-neutral-950 transition-colors"
                title="Close"
              >
                <Close size={18} aria-hidden="true" />
              </button>
            </div>

            {/* Image Canvas / Viewport (Background #ffffff, no shadows, no stroke) */}
            <div className="relative flex flex-1 items-center justify-center bg-white p-4 sm:p-6 overflow-hidden">
              <img
                src={cards[activeSlideIndex]}
                alt={`${brandName} ${activeTab} ${activeSlideIndex + 1}`}
                className="max-h-[62vh] sm:max-h-[66vh] w-auto max-w-full object-contain transition-transform duration-200 rounded-[10px]"
              />

              {/* Navigation Arrows (No shadow, no stroke) */}
              {cards.length > 1 && (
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
                  onClick={handleSaveCard}
                  className="inline-flex items-center gap-1.5 rounded-full bg-neutral-950 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-neutral-800"
                >
                  <BookmarkSharp size={13} className={isDetailSaved ? "text-white" : "text-neutral-400"} />
                  <span>{isDetailSaved ? 'Saved' : 'Save'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleCopyCard(cards[activeSlideIndex], activeSlideIndex)}
                  className="inline-flex items-center gap-1.5 rounded-full hover:bg-neutral-200 text-neutral-800 px-3.5 py-1.5 text-xs font-medium transition-colors"
                >
                  {copiedCardIndex === activeSlideIndex ? (
                    <Check size={13} className="text-emerald-600" />
                  ) : (
                    <Copy size={13} />
                  )}
                  <span>{copiedCardIndex === activeSlideIndex ? 'Copied' : 'Copy'}</span>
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

              {/* Right: Generate with XENI (Replaces Grid/Vertical) */}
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
      )}
    </div>
  );
};
