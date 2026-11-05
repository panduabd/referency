import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { ReferenceCard } from '../components/ReferenceCard';
import { EnlargedReferenceModal } from '../components/EnlargedReferenceModal';
import { ReferenceItem } from '../types';
import { 
  RiArrowLeftLine as ArrowLeft, 
  RiLockLine as Lock, 
  RiFolderLine as FolderX, 
  RiArrowRightLine as ArrowRight, 
} from '@remixicon/react';
import iconColor from '../../image/ICONLOGO_COLOR.png';
import iconWhite from '../../image/ICONLOGO_WHITE.png';

export const CollectionDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { 
    userRole, 
    collections, 
    references, 
    openAuthModal, 
  } = useAppStore();

  const [selectedRef, setSelectedRef] = useState<ReferenceItem | null>(null);
  const [selectedSlideIndex, setSelectedSlideIndex] = useState<number>(0);
  const backToSavedRef = useRef<HTMLAnchorElement | null>(null);

  // Route Guard: Guest cannot view collection detail
  useEffect(() => {
    if (userRole === 'Guest') {
      navigate('/discover');
      openAuthModal('Sign in required to view collections');
    }
  }, [userRole, navigate, openAuthModal]);

  const collection = collections.find((c) => c.id === id);

  // 404 State if collection not found
  if (!collection) {
    return (
      <div data-testid="collection-not-found" className="min-h-screen bg-white dark:bg-[#0B0C0E] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-[8px] bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-400 mb-4">
          <FolderX className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-neutral-950 dark:text-neutral-50">
          Collection not found
        </h2>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-sm">
          The collection you are looking for may have been removed or does not exist.
        </p>
        <Link
          to="/collections"
          data-testid="back-to-collections-btn"
          className="hover-fill-dark mt-6 inline-flex items-center gap-2 px-6 py-2.5 bg-neutral-950 text-white text-xs sm:text-sm font-semibold rounded-full transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Collections</span>
        </Link>
      </div>
    );
  }

  // Find references inside this collection
  const memberReferences = references.filter((r) => collection.referenceIds.includes(r.id));

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B0C0E] pb-24 text-neutral-900 dark:text-neutral-50">
      <main className="site-container pt-8 sm:pt-10">
        
        {/* Back Link */}
        <div className="mb-6">
          <Link
            ref={backToSavedRef}
            to="/collections"
            data-testid="back-to-saved-link"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition group"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Collections</span>
          </Link>
        </div>

        {/* Board Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-neutral-100 dark:border-neutral-800/80">
          <div>
            {collection.isDefault && (
              <div className="flex items-center gap-2 mb-2">
                <span data-testid="badge-default-collection" className="flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold bg-neutral-950/80 backdrop-blur-md text-white rounded-full">
                  <Lock className="w-3 h-3 text-amber-400" />
                  <span>Default</span>
                </span>
              </div>
            )}

            <h1 data-testid="collection-detail-title" className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-neutral-50">
              {collection.title}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span data-testid="collection-count-badge" className="text-xs font-semibold px-3 py-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
              {memberReferences.length} {memberReferences.length === 1 ? 'Reference' : 'References'}
            </span>
          </div>
        </div>

        {/* Board Content Grid */}
        {memberReferences.length === 0 ? (
          <div data-testid="collection-empty-state" className="py-24 text-center flex flex-col items-center justify-center">
            <div className="relative mb-10 flex items-center justify-center h-28 w-48">
              <div className="w-14 h-20 sm:w-16 sm:h-24 bg-neutral-100 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 rounded-[8px] -rotate-6 absolute -translate-x-6 sm:-translate-x-7" />
              <div className="relative z-10 w-16 h-24 sm:w-20 sm:h-28 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-[10px] shadow-sm flex items-center justify-center p-3">
                <img src={iconColor} alt="Referency" className="w-8 h-8 sm:w-9 sm:h-9 dark:hidden object-contain" />
                <img src={iconWhite} alt="Referency" className="w-8 h-8 sm:w-9 sm:h-9 hidden dark:block object-contain" />
              </div>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-950 dark:text-neutral-50">
              No references in this collection yet
            </h3>
            <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400 mt-3 max-w-sm leading-relaxed">
              Browse the Discover wall and save references to add them here.
            </p>
            <Link
              to="/discover"
              data-testid="collection-explore-discover-btn"
              className="hover-fill-dark mt-8 inline-flex items-center gap-2 px-6 py-2.5 bg-neutral-950 text-white text-xs sm:text-sm font-semibold rounded-full transition"
            >
              <span>Explore Discover</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <div data-testid="collection-references-grid" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 pt-6">
            {memberReferences.map((ref) => (
              <div key={ref.id} data-testid={`ref-item-${ref.id}`} className="relative group">
                <ReferenceCard
                  reference={ref}
                  isGated={false}
                  onImageClick={(item, slideIdx) => {
                    setSelectedRef(item);
                    setSelectedSlideIndex(slideIdx);
                  }}
                />
              </div>
            ))}
          </div>
        )}

      </main>

      {/* Enlarged Reference Modal (Same as ReferenceDetailPage) */}
      <EnlargedReferenceModal
        reference={selectedRef}
        initialSlideIndex={selectedSlideIndex}
        isOpen={Boolean(selectedRef)}
        onClose={() => setSelectedRef(null)}
      />
    </div>
  );
};
