import React from 'react';
import { ReferenceItem } from '../types';
import { useAppStore } from '../store/useAppStore';
import { Bookmark, FolderPlus, Layers } from 'lucide-react';

interface ReferenceCardProps {
  reference: ReferenceItem;
  isGated?: boolean;
}

export const ReferenceCard: React.FC<ReferenceCardProps> = ({ reference, isGated = false }) => {
  const { 
    userRole, 
    isBookmarked, 
    toggleBookmark, 
    openAuthModal, 
    openDetailModal, 
    openSaveToCollectionModal 
  } = useAppStore();

  const bookmarked = isBookmarked(reference.id);

  const handleCardClick = () => {
    if (isGated) {
      openAuthModal('Sign up to unlock the entire curated library of 1,000+ references');
      return;
    }
    openDetailModal(reference.id);
  };

  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (userRole === 'Guest') {
      openAuthModal('Sign in to save this reference to your collections');
      return;
    }
    toggleBookmark(reference.id);
  };

  const handleSaveToCollectionClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (userRole === 'Guest') {
      openAuthModal('Sign in to organize references into collections');
      return;
    }
    openSaveToCollectionModal(reference.id);
  };

  return (
    <div 
      onClick={handleCardClick}
      className={`group relative flex flex-col bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800/90 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
        isGated ? 'select-none filter blur-[6px] opacity-75' : ''
      }`}
    >
      {/* Cover Image Container */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800">
        <img
          src={reference.coverImage}
          alt={reference.title}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-1.5">
            <span className="px-2.5 py-1 text-[11px] font-semibold bg-neutral-900/80 backdrop-blur-md text-white rounded-md tracking-wide">
              {reference.format}
            </span>
            {reference.images && reference.images.length > 1 && (
              <span className="flex items-center gap-1 px-2 py-1 text-[11px] font-semibold bg-neutral-900/80 backdrop-blur-md text-white rounded-md">
                <Layers className="w-3 h-3" />
                <span>{reference.images.length}</span>
              </span>
            )}
          </div>

          {/* Quick Bookmark Action Button */}
          {!isGated && (
            <button
              onClick={handleBookmarkClick}
              className={`pointer-events-auto p-2 rounded-full transition backdrop-blur-md shadow-md ${
                bookmarked
                  ? 'bg-brand-600 text-white hover:bg-brand-500 scale-105'
                  : 'bg-white/80 dark:bg-neutral-900/80 text-neutral-700 dark:text-neutral-200 hover:bg-white dark:hover:bg-neutral-900 opacity-90 group-hover:opacity-100'
              }`}
              title={bookmarked ? 'Remove from Saved' : 'Quick Bookmark'}
            >
              <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
            </button>
          )}
        </div>

        {/* Hover Quick Action: "Save to Collection" button */}
        {!isGated && (
          <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={handleSaveToCollectionClick}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white/95 dark:bg-neutral-900/95 text-neutral-900 dark:text-neutral-100 rounded-lg text-xs font-semibold shadow-lg backdrop-blur-md hover:bg-white dark:hover:bg-neutral-800 transition"
            >
              <FolderPlus className="w-3.5 h-3.5 text-brand-500" />
              <span>Save to Board</span>
            </button>
          </div>
        )}
      </div>

      {/* Card Info Footer */}
      <div className="p-3.5 flex flex-col justify-between flex-1 gap-2">
        <div>
          <h4 className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-neutral-100 line-clamp-1 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition">
            {reference.title}
          </h4>
        </div>

        <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 pt-1 border-t border-neutral-100 dark:border-neutral-800/60">
          {/* Creator */}
          <div className="flex items-center gap-2 truncate">
            <img
              src={reference.creator.avatar}
              alt={reference.creator.name}
              className="w-5 h-5 rounded-full object-cover shrink-0"
            />
            <span className="truncate font-medium text-neutral-700 dark:text-neutral-300">
              {reference.creator.name}
            </span>
          </div>

          {/* Industry badge */}
          <span className="shrink-0 text-[11px] px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 font-medium">
            {reference.industry}
          </span>
        </div>
      </div>
    </div>
  );
};
