import React, { useEffect, useState, useRef, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { ReferenceCard } from '../components/ReferenceCard';
import { 
  ArrowLeft, 
  Lock, 
  Earth as Globe, 
  Trash as Trash2, 
  Folder as FolderX, 
  ArrowRight,
  Close as X 
} from 'pixelarticons/react';
import iconColor from '../../image/ICONLOGO_COLOR.png';
import iconWhite from '../../image/ICONLOGO_WHITE.png';

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface UseCollectionDialogFocusOptions {
  isOpen: boolean;
  dialogRef: React.RefObject<HTMLElement | null>;
  initialFocusRef?: React.RefObject<HTMLElement | null>;
  fallbackRef?: React.RefObject<HTMLElement | null>;
  getFallbackElement?: () => HTMLElement | null;
  onClose: () => void;
  triggerElementRef?: React.MutableRefObject<HTMLElement | null>;
}

function useCollectionDialogFocus({
  isOpen,
  dialogRef,
  initialFocusRef,
  fallbackRef,
  getFallbackElement,
  onClose,
  triggerElementRef,
}: UseCollectionDialogFocusOptions) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const previousActiveElementRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        const timer = setTimeout(() => {
          const trigger = triggerElementRef?.current || previousActiveElementRef.current;
          if (trigger && document.body.contains(trigger)) {
            trigger.focus();
          } else if (fallbackRef?.current && document.body.contains(fallbackRef.current)) {
            fallbackRef.current.focus();
          } else if (getFallbackElement) {
            const fallbackEl = getFallbackElement();
            if (fallbackEl && document.body.contains(fallbackEl)) {
              fallbackEl.focus();
            }
          }
        }, 16);
        return () => clearTimeout(timer);
      }
      return;
    }

    if (!wasOpenRef.current) {
      wasOpenRef.current = true;
      if (!triggerElementRef?.current) {
        previousActiveElementRef.current = document.activeElement as HTMLElement | null;
      }

      const focusTimer = setTimeout(() => {
        if (!dialogRef.current) return;
        if (initialFocusRef?.current && document.body.contains(initialFocusRef.current)) {
          initialFocusRef.current.focus();
          return;
        }
        const rawElements = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
        const focusable = rawElements.filter(
          (el) => !el.hasAttribute('disabled') && (el.offsetParent !== null || el.getClientRects().length > 0)
        );
        if (focusable.length > 0) {
          focusable[0].focus();
        } else {
          dialogRef.current.setAttribute('tabindex', '-1');
          dialogRef.current.focus();
        }
      }, 20);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (!dialogRef.current) return;

        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          onCloseRef.current();
          return;
        }

        if (e.key === 'Tab') {
          const rawElements = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
          const focusable = rawElements.filter(
            (el) => !el.hasAttribute('disabled') && (el.offsetParent !== null || el.getClientRects().length > 0)
          );
          if (focusable.length === 0) {
            e.preventDefault();
            return;
          }
          const first = focusable[0];
          const last = focusable[focusable.length - 1];

          if (e.shiftKey) {
            if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
              e.preventDefault();
              last.focus();
            }
          } else {
            if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
              e.preventDefault();
              first.focus();
            }
          }
        }
      };

      window.addEventListener('keydown', handleKeyDown, true);

      return () => {
        clearTimeout(focusTimer);
        window.removeEventListener('keydown', handleKeyDown, true);
      };
    }
  }, [isOpen, dialogRef, initialFocusRef, fallbackRef, getFallbackElement, triggerElementRef]);
}

export const CollectionDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { 
    userRole, 
    collections, 
    references, 
    openAuthModal, 
    removeReferenceFromCollection, 
    removeReferenceFromAllCollections
  } = useAppStore();

  const [confirmDialogRefId, setConfirmDialogRefId] = useState<string | null>(null);
  const lastFocusedElementRef = useRef<HTMLElement | null>(null);
  const confirmDialogRef = useRef<HTMLDivElement | null>(null);
  const cancelRemoveBtnRef = useRef<HTMLButtonElement | null>(null);
  const backToSavedRef = useRef<HTMLAnchorElement | null>(null);

  // Route Guard: Guest cannot view collection detail
  useEffect(() => {
    if (userRole === 'Guest') {
      navigate('/discover');
      openAuthModal('Sign in required to view collections');
    }
  }, [userRole, navigate, openAuthModal]);

  const getDetailFallbackElement = useCallback(
    () =>
      backToSavedRef.current ||
      document.querySelector<HTMLElement>('[data-testid="back-to-saved-link"]') ||
      document.querySelector<HTMLElement>('[data-testid="collection-explore-discover-btn"]'),
    []
  );

  const restoreFocus = useCallback(() => {
    requestAnimationFrame(() => {
      const trigger = lastFocusedElementRef.current;
      if (trigger && document.body.contains(trigger)) {
        trigger.focus();
      } else {
        const fallback = getDetailFallbackElement();
        if (fallback && document.body.contains(fallback)) {
          fallback.focus();
        }
      }
    });
  }, [getDetailFallbackElement]);

  const handleCloseConfirmDialog = useCallback(() => {
    setConfirmDialogRefId(null);
    restoreFocus();
  }, [restoreFocus]);

  // Accessibility hook before early returns
  useCollectionDialogFocus({
    isOpen: Boolean(confirmDialogRefId),
    dialogRef: confirmDialogRef,
    initialFocusRef: cancelRemoveBtnRef,
    fallbackRef: backToSavedRef,
    getFallbackElement: getDetailFallbackElement,
    onClose: handleCloseConfirmDialog,
    triggerElementRef: lastFocusedElementRef,
  });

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
          className="hover-fill-dark mt-6 inline-flex items-center gap-2 px-6 py-2.5 bg-neutral-950 text-white text-xs sm:text-sm font-semibold rounded-full shadow-sm transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Saved</span>
        </Link>
      </div>
    );
  }

  // Find references inside this collection
  const memberReferences = references.filter((r) => collection.referenceIds.includes(r.id));

  const handleOpenConfirmDialog = (refId: string, triggerEl?: HTMLElement | null) => {
    lastFocusedElementRef.current = triggerEl || (document.activeElement as HTMLElement | null);
    setConfirmDialogRefId(refId);
  };

  const handleRemove = (refId: string, triggerEl?: HTMLElement | null) => {
    if (collection.isDefault) {
      // Trigger confirmation dialog for default collection
      handleOpenConfirmDialog(refId, triggerEl);
    } else {
      lastFocusedElementRef.current = triggerEl || (document.activeElement as HTMLElement | null);
      removeReferenceFromCollection(collection.id, refId);
      restoreFocus();
    }
  };

  const handleDefaultRemoveConfirm = (removeAll: boolean) => {
    if (!confirmDialogRefId) return;
    if (removeAll) {
      removeReferenceFromAllCollections(confirmDialogRefId);
    } else {
      removeReferenceFromCollection(collection.id, confirmDialogRefId);
    }
    handleCloseConfirmDialog();
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B0C0E] pb-24 text-neutral-900 dark:text-neutral-50">
      <main className="site-container pt-8 sm:pt-10">
        
        {/* Back Link */}
        <Link
          ref={backToSavedRef}
          to="/collections"
          data-testid="back-to-saved-link"
          className="hover-fill-light inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Saved</span>
        </Link>

        {/* Board Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-neutral-100 dark:border-neutral-800/80">
          <div>
            <div className="flex items-center gap-2 mb-2">
              {collection.isDefault ? (
                <span data-testid="badge-default-collection" className="flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold bg-neutral-950/80 backdrop-blur-md text-white rounded-full">
                  <Lock className="w-3 h-3 text-amber-400" />
                  <span>Default</span>
                </span>
              ) : (
                <span data-testid="badge-custom-collection" className="flex items-center gap-1 px-2.5 py-0.5 text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-full">
                  {collection.isPrivate ? <Lock className="w-3 h-3" /> : <Globe className="w-3 h-3" />}
                  <span>{collection.isPrivate ? 'Private' : 'Public'}</span>
                </span>
              )}
              <span className="text-xs text-neutral-400">
                Created {new Date(collection.createdAt).toLocaleDateString()}
              </span>
            </div>

            <h1 data-testid="collection-detail-title" className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-neutral-50">
              {collection.title}
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-2xl">
              {collection.description || 'Visual inspiration collection.'}
            </p>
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
            <div className="relative mb-6 flex items-center justify-center">
              <div className="w-16 h-20 bg-neutral-100 dark:bg-neutral-800/80 rounded-[8px] -rotate-6 absolute -left-3 shadow-sm" />
              <div className="relative z-10 w-16 h-20 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-[8px] flex items-center justify-center shadow-md p-3">
                <img src={iconColor} alt="Referency" className="w-8 h-8 dark:hidden object-contain" />
                <img src={iconWhite} alt="Referency" className="w-8 h-8 hidden dark:block object-contain" />
              </div>
            </div>

            <h3 className="text-lg font-bold text-neutral-950 dark:text-neutral-50">
              No references in this collection yet
            </h3>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-sm">
              Browse the Discover wall and save references to add them here.
            </p>
            <Link
              to="/discover"
              data-testid="collection-explore-discover-btn"
              className="hover-fill-dark mt-6 inline-flex items-center gap-2 px-6 py-2.5 bg-neutral-950 text-white text-xs sm:text-sm font-semibold rounded-full shadow-sm transition"
            >
              <span>Explore Discover</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <div data-testid="collection-references-grid" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 pt-6">
            {memberReferences.map((ref) => (
              <div key={ref.id} data-testid={`ref-item-${ref.id}`} className="relative group">
                <ReferenceCard reference={ref} isGated={false} />

                {/* Sibling Remove Action Button */}
                <button
                  type="button"
                  data-testid={`remove-ref-${ref.id}`}
                  onClick={(e) => handleRemove(ref.id, e.currentTarget)}
                  aria-label="Remove from this collection"
                  title="Remove from this collection"
                  className="hover-fill-light absolute top-3 left-3 z-20 p-2 rounded-full bg-white/95 dark:bg-neutral-900/95 text-rose-600 hover:text-rose-700 shadow-md backdrop-blur-md opacity-0 group-hover:opacity-100 focus:opacity-100 transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}

      </main>

      {/* Confirmation Dialog for Default Collection Removal (Exactly 10px corners) */}
      {confirmDialogRefId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm transition-opacity"
            onClick={handleCloseConfirmDialog}
          />

          <div 
            ref={confirmDialogRef}
            role="dialog" 
            aria-modal="true" 
            aria-labelledby="remove-dialog-title"
            className="relative w-full max-w-md bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-[10px] shadow-2xl p-6 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200"
          >
            <button
              type="button"
              data-testid="close-remove-dialog-btn"
              onClick={handleCloseConfirmDialog}
              aria-label="Close dialog"
              className="hover-fill-light absolute top-4 right-4 p-1.5 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 rounded-full transition"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Referency Icon Branding */}
            <div className="flex items-center gap-2 mb-2">
              <img src={iconColor} alt="" className="w-4 h-4 dark:hidden object-contain" aria-hidden="true" />
              <img src={iconWhite} alt="" className="w-4 h-4 hidden dark:block object-contain" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-wider uppercase text-neutral-500">
                Referency Library
              </span>
            </div>

            <h3 id="remove-dialog-title" className="text-base font-bold text-neutral-950 dark:text-neutral-50">
              Remove saved reference
            </h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 mb-5 leading-relaxed">
              You are removing this item from your default <strong>All Saved References</strong> collection.
            </p>

            <div className="space-y-2">
              <button
                type="button"
                data-testid="remove-from-all-btn"
                onClick={() => handleDefaultRemoveConfirm(true)}
                className="w-full py-2.5 px-4 bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-semibold rounded-full transition text-center shadow-sm"
              >
                Remove from All Collections
              </button>

              <button
                type="button"
                data-testid="unlink-from-default-btn"
                onClick={() => handleDefaultRemoveConfirm(false)}
                className="hover-fill-light w-full py-2.5 px-4 border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 text-xs sm:text-sm font-medium rounded-full transition text-center"
              >
                Unlink from Default View Only
              </button>

              <button
                ref={cancelRemoveBtnRef}
                type="button"
                data-testid="cancel-remove-btn"
                onClick={handleCloseConfirmDialog}
                className="hover-fill-light w-full py-2 text-xs font-semibold text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-300 text-center rounded-full transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
