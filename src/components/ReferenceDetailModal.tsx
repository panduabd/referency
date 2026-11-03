import React, { useState, useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Close as X, ChevronLeft, ChevronRight, Bookmark, FolderPlus, Share as Share2, ExternalLink } from 'pixelarticons/react';
import { Button03 } from '@/components/ui/pixel-broke-button';

export const ReferenceDetailModal: React.FC = () => {
  const {
    activeDetailReferenceId,
    closeDetailModal,
    references,
    userRole,
    isBookmarked,
    toggleBookmark,
    openAuthModal,
    openSaveToCollectionModal,
    addToast
  } = useAppStore();

  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const activeReference = references.find((r) => r.id === activeDetailReferenceId);

  // List of approved references for navigation
  const approvedRefs = references.filter((r) => r.status === 'approved');
  const currentIndex = approvedRefs.findIndex((r) => r.id === activeDetailReferenceId);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex !== -1 && currentIndex < approvedRefs.length - 1;

  useEffect(() => {
    setCurrentSlideIndex(0);
    setCopiedHex(null);
  }, [activeDetailReferenceId]);

  // Keyboard navigation listener (Escape to close, Left/Right arrows)
  useEffect(() => {
    if (!activeDetailReferenceId) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeDetailModal();
      } else if (e.key === 'ArrowLeft' && hasPrev) {
        useAppStore.getState().openDetailModal(approvedRefs[currentIndex - 1].id);
      } else if (e.key === 'ArrowRight' && hasNext) {
        useAppStore.getState().openDetailModal(approvedRefs[currentIndex + 1].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDetailReferenceId, hasPrev, hasNext, currentIndex, approvedRefs, closeDetailModal]);

  if (!activeReference) return null;

  const slides = activeReference.images && activeReference.images.length > 0 
    ? activeReference.images 
    : [activeReference.coverImage];

  const bookmarked = isBookmarked(activeReference.id);

  const copyToClipboard = async (text: string, label: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedHex(text);
      setTimeout(() => setCopiedHex(null), 2000);
      addToast({
        title: `${label} copied to clipboard`,
        description: text,
        type: 'success'
      });
    } catch {
      addToast({
        title: 'Could not copy',
        description: text,
        type: 'warning'
      });
    }
  };

  const handleBookmarkToggle = () => {
    if (userRole === 'Guest') {
      openAuthModal('Sign in to save this reference');
      return;
    }
    toggleBookmark(activeReference.id);
  };

  const handleSaveToCollection = () => {
    if (userRole === 'Guest') {
      openAuthModal('Sign in to save to your custom boards');
      return;
    }
    openSaveToCollectionModal(activeReference.id);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-neutral-950/80 backdrop-blur-md transition-opacity"
        onClick={closeDetailModal}
      />

      {/* Modal Container */}
      <div 
        className="relative w-full max-w-5xl max-h-[92vh] bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Close Button */}
        <Button03
          onClick={closeDetailModal}
          variant="ghost"
          size="icon-sm"
          className="absolute top-4 right-4 z-20 text-neutral-700 dark:text-neutral-200"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </Button03>

        {/* Previous / Next Reference Floating Arrows */}
        {hasPrev && (
          <Button03
            onClick={() => useAppStore.getState().openDetailModal(approvedRefs[currentIndex - 1].id)}
            variant="secondary"
            size="icon"
            className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-20"
            title="Previous reference (Arrow Left)"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button03>
        )}
        {hasNext && (
          <Button03
            onClick={() => useAppStore.getState().openDetailModal(approvedRefs[currentIndex + 1].id)}
            variant="secondary"
            size="icon"
            className="hidden md:flex absolute right-[23rem] top-1/2 -translate-y-1/2 z-20"
            title="Next reference (Arrow Right)"
          >
            <ChevronRight className="w-5 h-5" />
          </Button03>
        )}

        {/* Left: Asset Canvas & Slide Carousel */}
        <div className="flex-1 bg-neutral-950 flex flex-col items-center justify-center p-4 sm:p-6 overflow-hidden relative">
          
          {/* Main Slide Image */}
          <div className="relative w-full h-[380px] sm:h-[480px] md:h-[540px] flex items-center justify-center">
            <img
              src={slides[currentSlideIndex]}
              alt={`${activeReference.title} slide ${currentSlideIndex + 1}`}
              className="max-w-full max-h-full object-contain rounded-xl shadow-2xl transition-all duration-300"
            />
          </div>

          {/* Slide Navigation Dots / Thumbnails (if carousel) */}
          {slides.length > 1 && (
            <div className="mt-4 flex items-center gap-2 z-10">
              <Button03
                disabled={currentSlideIndex === 0}
                onClick={() => setCurrentSlideIndex(prev => Math.max(0, prev - 1))}
                variant="ghost"
                size="icon-sm"
                className="text-white"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button03>

              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md">
                {slides.map((_, idx) => (
                  <Button03
                    key={idx}
                    variant="unstyled"
                    onClick={() => setCurrentSlideIndex(idx)}
                    className={`h-2 rounded-full transition-all ${
                      currentSlideIndex === idx ? 'w-6 bg-white' : 'w-2 bg-white/40 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>

              <Button03
                disabled={currentSlideIndex === slides.length - 1}
                onClick={() => setCurrentSlideIndex(prev => Math.min(slides.length - 1, prev + 1))}
                variant="ghost"
                size="icon-sm"
                className="text-white"
              >
                <ChevronRight className="w-4 h-4" />
              </Button03>
            </div>
          )}
        </div>

        {/* Right: Inspector Sidebar */}
        <div className="w-full md:w-80 lg:w-96 bg-white dark:bg-neutral-900 p-6 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-full border-t md:border-t-0 md:border-l border-neutral-200 dark:border-neutral-800">
          
          <div className="space-y-6">
            
            {/* Header: Title & Badges */}
            <div>
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="px-2.5 py-0.5 text-xs font-semibold bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 rounded-md">
                  {activeReference.format}
                </span>
                <span className="px-2.5 py-0.5 text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 rounded-md">
                  {activeReference.category || activeReference.industry}
                </span>
                {activeReference.isNew && (
                  <span className="px-2 py-0.5 rounded-full border border-blue-600 dark:border-blue-500 text-blue-600 dark:text-blue-400 text-[10px] font-semibold">
                    NEW
                  </span>
                )}
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-neutral-50 leading-snug">
                {activeReference.title}
              </h2>
            </div>

            {/* Brand Profile Card (Per-Brand Curation) */}
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-100 dark:border-neutral-800">
              <div className="flex items-center gap-3 min-w-0">
                <div 
                  className="w-11 h-11 rounded-xl shrink-0 flex items-center justify-center font-bold text-xs shadow-sm overflow-hidden border border-neutral-200/60 dark:border-neutral-700/60"
                  style={{ 
                    backgroundColor: activeReference.brand?.logoBg || '#1E293B',
                    color: activeReference.brand?.logoTextColor || '#FFFFFF' 
                  }}
                >
                  <span className="truncate px-1 tracking-tight text-center font-extrabold">
                    {activeReference.brand?.logoText || activeReference.brand?.name?.slice(0, 3).toUpperCase() || 'REF'}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-neutral-900 dark:text-neutral-100 truncate">
                    {activeReference.brand?.name || activeReference.creator?.name || 'Brand'}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                    {activeReference.category || activeReference.industry}
                  </p>
                </div>
              </div>

              {activeReference.brand?.website && (
                <a
                  href={activeReference.brand.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700 shrink-0"
                  title="Visit brand website"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>

            {/* Color Palette Inspector */}
            {activeReference.colors && activeReference.colors.length > 0 && (
              <div>
                <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2.5">
                  Color Palette (Click to copy)
                </h4>
                <div className="grid grid-cols-3 gap-2">
                  {activeReference.colors.map((hex) => {
                    const isCopied = copiedHex === hex;
                    return (
                      <Button03
                        key={hex}
                        variant="unstyled"
                        onClick={() => copyToClipboard(hex, 'Color code')}
                        className="group flex items-center gap-2 p-2 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 transition text-left"
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-black/10 shrink-0"
                          style={{ backgroundColor: hex }}
                        />
                        <span className="text-xs font-mono text-neutral-700 dark:text-neutral-300 truncate">
                          {isCopied ? 'Copied!' : hex}
                        </span>
                      </Button03>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Typography Specs */}
            {activeReference.fonts && activeReference.fonts.length > 0 && (
              <div>
                <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">
                  Typography Specs
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeReference.fonts.map((font) => (
                    <span
                      key={font}
                      className="px-2.5 py-1 text-xs font-medium rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
                    >
                      {font}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Style Tags */}
            {activeReference.style && activeReference.style.length > 0 && (
              <div>
                <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">
                  Design Tags
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeReference.style.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs rounded-full border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Action CTAs Bottom */}
          <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800 space-y-2 mt-6">
            <div className="grid grid-cols-2 gap-2">
              <Button03
                onClick={handleSaveToCollection}
                variant="primary"
                size="md"
                className="w-full"
              >
                <FolderPlus className="w-4 h-4 mr-1 text-brand-400" />
                <span>Save to Board</span>
              </Button03>

              <Button03
                onClick={handleBookmarkToggle}
                variant={bookmarked ? 'selected' : 'secondary'}
                size="md"
                className="w-full"
              >
                <Bookmark className={`w-4 h-4 mr-1 ${bookmarked ? 'fill-current' : ''}`} />
                <span>{bookmarked ? 'Saved' : 'Quick Save'}</span>
              </Button03>
            </div>

            <Button03
              onClick={() => copyToClipboard(window.location.href, 'Link')}
              variant="link"
              size="sm"
              className="w-full flex items-center justify-center gap-2 py-2 text-xs text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 transition"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Copy reference link</span>
            </Button03>
          </div>

        </div>

      </div>
    </div>
  );
};
