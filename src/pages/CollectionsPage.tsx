import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { Collection } from '../types';
import { ReferenceCard } from '../components/ReferenceCard';
import { GlassFolder, ArtPreset, FolderFile } from '../components/ui/glass-folder-cards';
import { 
  RiAddLine as Plus, 
  RiDeleteBinLine as Trash2, 
  RiArrowRightLine as ArrowRight, 
  RiCloseLine as X
} from '@remixicon/react';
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

export const CollectionsPage: React.FC = () => {
  const navigate = useNavigate();
  const { 
    userRole, 
    collections, 
    references, 
    openAuthModal, 
    createCollection, 
    deleteCollection, 
    updateCollection 
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<'collections' | 'all'>('collections');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingCollection, setEditingCollection] = useState<Collection | null>(null);
  const [collectionToDelete, setCollectionToDelete] = useState<Collection | null>(null);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isPrivate, setIsPrivate] = useState(true);
  const [formError, setFormError] = useState('');

  const lastFocusedElementRef = useRef<HTMLElement | null>(null);
  const headerCreateBtnRef = useRef<HTMLButtonElement | null>(null);
  const emptyCreateBtnRef = useRef<HTMLButtonElement | null>(null);
  const formDialogRef = useRef<HTMLDivElement | null>(null);
  const deleteDialogRef = useRef<HTMLDivElement | null>(null);
  const titleInputRef = useRef<HTMLInputElement | null>(null);
  const cancelDeleteBtnRef = useRef<HTMLButtonElement | null>(null);

  const getFallbackElement = useCallback(
    () =>
      headerCreateBtnRef.current ||
      emptyCreateBtnRef.current ||
      document.querySelector<HTMLElement>('[data-testid="header-create-collection-btn"]') ||
      document.querySelector<HTMLElement>('[data-testid="empty-create-collection-btn"]') ||
      document.querySelector<HTMLElement>('[data-testid="tab-collections"]'),
    []
  );

  const restoreFocus = useCallback(() => {
    requestAnimationFrame(() => {
      const trigger = lastFocusedElementRef.current;
      if (trigger && document.body.contains(trigger)) {
        trigger.focus();
      } else {
        const fallback = getFallbackElement();
        if (fallback && document.body.contains(fallback)) {
          fallback.focus();
        }
      }
    });
  }, [getFallbackElement]);

  const handleCloseFormModal = useCallback(() => {
    setIsCreateModalOpen(false);
    setEditingCollection(null);
    setFormError('');
    restoreFocus();
  }, [restoreFocus]);

  const handleCloseDeleteModal = useCallback(() => {
    setCollectionToDelete(null);
    restoreFocus();
  }, [restoreFocus]);

  // Accessibility hooks for both dialogs
  useCollectionDialogFocus({
    isOpen: isCreateModalOpen || Boolean(editingCollection),
    dialogRef: formDialogRef,
    initialFocusRef: titleInputRef,
    fallbackRef: headerCreateBtnRef,
    getFallbackElement,
    onClose: handleCloseFormModal,
    triggerElementRef: lastFocusedElementRef,
  });

  useCollectionDialogFocus({
    isOpen: Boolean(collectionToDelete),
    dialogRef: deleteDialogRef,
    initialFocusRef: cancelDeleteBtnRef,
    fallbackRef: headerCreateBtnRef,
    getFallbackElement,
    onClose: handleCloseDeleteModal,
    triggerElementRef: lastFocusedElementRef,
  });

  // Determine data visibility based on user role
  const isGuest = userRole === 'Guest';
  
  // For guests, hide mock user collections and saved references
  const visibleCollections = isGuest ? [] : collections;
  const folderCollections = visibleCollections.filter((c) => c.id !== 'col-default-references');
  const customCollections = folderCollections.filter((c) => !c.isDefault);
  const totalDefaultItems = folderCollections.filter((c) => c.isDefault).reduce((sum, c) => sum + c.referenceIds.length, 0);
  
  // All saved reference items across visible collections
  const allSavedRefIds = Array.from(new Set(visibleCollections.flatMap((c) => c.referenceIds)));
  const allSavedReferences = isGuest ? [] : references.filter((r) => allSavedRefIds.includes(r.id));

  // Determine if completely empty (guests or user with no custom collections and empty default collection)
  const isCompletelyEmpty = isGuest || (customCollections.length === 0 && totalDefaultItems === 0);

  const handleOpenCreate = (e?: React.MouseEvent) => {
    lastFocusedElementRef.current = (e?.currentTarget as HTMLElement) || (document.activeElement as HTMLElement | null);
    if (isGuest) {
      openAuthModal('Sign in required to create collections');
      return;
    }
    setTitle('');
    setDescription('');
    setIsPrivate(true);
    setFormError('');
    setIsCreateModalOpen(true);
  };

  const handleOpenEdit = (col: Collection, e?: React.MouseEvent) => {
    e?.preventDefault?.();
    e?.stopPropagation?.();
    lastFocusedElementRef.current = (e?.currentTarget as HTMLElement) || null;
    setEditingCollection(col);
    setTitle(col.title);
    setDescription(col.description || '');
    setIsPrivate(col.isPrivate);
    setFormError('');
  };

  const handleOpenDelete = (col: Collection, e?: React.MouseEvent) => {
    e?.preventDefault?.();
    e?.stopPropagation?.();
    if (col.isDefault) return;
    lastFocusedElementRef.current = (e?.currentTarget as HTMLElement) || null;
    setCollectionToDelete(col);
  };

  const handleConfirmDelete = () => {
    if (!collectionToDelete) return;
    const targetId = collectionToDelete.id;
    deleteCollection(targetId);
    handleCloseDeleteModal();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (editingCollection) {
      const res = updateCollection(editingCollection.id, { title, description, isPrivate });
      if (!res.success) {
        setFormError(res.error || 'Failed to update');
        return;
      }
      handleCloseFormModal();
    } else {
      const res = createCollection(title, description, isPrivate);
      if (!res.success) {
        setFormError(res.error || 'Failed to create');
        return;
      }
      handleCloseFormModal();
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B0C0E] pb-24 text-neutral-900 dark:text-neutral-50">
      <main className="site-container pt-8 sm:pt-10">
        
        {/* Header Section (Hidden before login / for guests) */}
        {!isGuest && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-neutral-50">
                Collections
              </h1>
            </div>

            <button
              ref={headerCreateBtnRef}
              type="button"
              data-testid="header-create-collection-btn"
              onClick={handleOpenCreate}
              className="hover-fill-light inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-5 py-2 text-xs sm:text-sm font-semibold text-neutral-900 dark:text-neutral-100 transition"
            >
              <Plus className="w-4 h-4" />
              <span>Create collection</span>
            </button>
          </div>
        )}

        {/* Empty State for Guests or Empty Libraries */}
        {isCompletelyEmpty ? (
          <div
            data-testid="saved-empty-state"
            className={`flex flex-col items-center justify-center text-center px-4 ${
              isGuest ? 'min-h-[calc(100vh-180px)] py-12' : 'py-20 sm:py-28'
            }`}
          >
            <div className="relative mb-10 flex items-center justify-center">
              <div className="relative flex items-center justify-center h-28 w-48">
                {/* Visual inspiration stacked cards matching reference composition */}
                <div className="w-14 h-20 sm:w-16 sm:h-24 bg-neutral-100 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 rounded-[8px] -rotate-12 absolute -translate-x-7 sm:-translate-x-8" />
                <div className="w-14 h-20 sm:w-16 sm:h-24 bg-neutral-100 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 rounded-[8px] rotate-12 absolute translate-x-7 sm:translate-x-8" />
                <div className="relative z-10 w-16 h-24 sm:w-20 sm:h-28 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-[10px] shadow-sm flex items-center justify-center p-3">
                  <img src={iconColor} alt="Referency" className="w-8 h-8 sm:w-9 sm:h-9 dark:hidden object-contain" />
                  <img src={iconWhite} alt="Referency" className="w-8 h-8 sm:w-9 sm:h-9 hidden dark:block object-contain" />
                </div>
              </div>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-neutral-50">
              Gather your inspiration
            </h2>
            <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400 mt-4 max-w-md leading-relaxed">
              Start saving anything you find interesting and neatly organize it into collections.
            </p>

            <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3">
              {isGuest ? (
                <>
                  <button
                    type="button"
                    data-testid="guest-login-btn"
                    onClick={() => openAuthModal('Log in to save your inspiration')}
                    className="hover-fill-dark rounded-full bg-neutral-950 px-6 py-2.5 text-xs sm:text-sm font-semibold text-white transition"
                  >
                    Log in
                  </button>
                  <button
                    ref={emptyCreateBtnRef}
                    type="button"
                    data-testid="guest-create-collection-btn"
                    onClick={() => openAuthModal('Sign in required to create collections')}
                    className="hover-fill-light rounded-full border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-5 py-2.5 text-xs sm:text-sm font-semibold text-neutral-900 dark:text-neutral-100 transition"
                  >
                    Create collection
                  </button>
                </>
              ) : (
                <>
                  <button
                    ref={emptyCreateBtnRef}
                    type="button"
                    data-testid="empty-create-collection-btn"
                    onClick={handleOpenCreate}
                    className="hover-fill-dark inline-flex items-center gap-2 rounded-full bg-neutral-950 px-6 py-2.5 text-xs sm:text-sm font-semibold text-white transition"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Create collection</span>
                  </button>
                  <Link
                    to="/discover"
                    className="hover-fill-light inline-flex items-center gap-2 rounded-full border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-5 py-2.5 text-xs sm:text-sm font-semibold text-neutral-900 dark:text-neutral-100 transition"
                  >
                    <span>Explore Discover</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </>
              )}
            </div>
          </div>
        ) : (
          <div>
            {/* Functional Tabs */}
            <div className="flex items-center gap-2 mb-6 border-b border-neutral-100 dark:border-neutral-800/80 pb-4">
              <button
                type="button"
                data-testid="tab-collections"
                onClick={() => setActiveTab('collections')}
                className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition ${
                  activeTab === 'collections'
                    ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950'
                    : 'hover-fill-light text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white'
                }`}
              >
                <span>Collections</span>
                <span className={`ml-1.5 text-xs ${activeTab === 'collections' ? 'text-neutral-300 dark:text-neutral-600' : 'text-neutral-400'}`}>
                  {folderCollections.length}
                </span>
              </button>

              <button
                type="button"
                data-testid="tab-all-saved"
                onClick={() => setActiveTab('all')}
                className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition ${
                  activeTab === 'all'
                    ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950'
                    : 'hover-fill-light text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white'
                }`}
              >
                <span>All saved</span>
                <span className={`ml-1.5 text-xs ${activeTab === 'all' ? 'text-neutral-300 dark:text-neutral-600' : 'text-neutral-400'}`}>
                  {allSavedReferences.length}
                </span>
              </button>
            </div>

            {/* Tab: Collections Grid (Interactive Glass Folder Cards - 4 Columns on Desktop) */}
            {activeTab === 'collections' && (
              <div data-testid="collections-grid" className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pt-2">
                {folderCollections.map((col, index) => {
                  const memberRefs = references.filter((r) => col.referenceIds.includes(r.id));
                  const ART_CYCLE: ArtPreset[] = ['aurora', 'dusk', 'ember', 'verdant', 'glacier'];
                  const artPreset = ART_CYCLE[index % ART_CYCLE.length];

                  const folderFiles: FolderFile[] = memberRefs.length > 0
                    ? memberRefs.slice(0, 4).map((r) => ({
                        name: r.brand.name || r.title.slice(0, 20),
                        meta: r.category || 'Reference',
                        image: r.coverImage,
                        href: `/references/${r.id}`
                      }))
                    : [
                        { name: 'Empty Collection', meta: '0 references' }
                      ];

                  const folderMenu = [
                    {
                      label: 'Open Board',
                      onSelect: () => navigate(`/collections/${col.id}`)
                    },
                    ...(!col.isDefault ? [
                      {
                        label: 'Edit Collection',
                        onSelect: () => handleOpenEdit(col)
                      },
                      {
                        label: 'Delete Collection',
                        danger: true,
                        onSelect: () => handleOpenDelete(col)
                      }
                    ] : [])
                  ];

                  return (
                    <div
                      key={col.id}
                      data-testid={`collection-card-${col.id}`}
                      className="w-full flex justify-center"
                    >
                      <GlassFolder
                        label={col.title}
                        meta={`${col.referenceIds.length} ${col.referenceIds.length === 1 ? 'reference' : 'references'}`}
                        art={artPreset}
                        seed={index * 13 + 5}
                        files={folderFiles}
                        action="more"
                        menu={folderMenu}
                        appearDelay={index * 60}
                        onCardClick={() => navigate(`/collections/${col.id}`)}
                        onFileSelect={(file) => {
                          if (file.href) navigate(file.href);
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            )}

            {/* Tab: All Saved References Grid */}
            {activeTab === 'all' && (
              <div>
                {allSavedReferences.length === 0 ? (
                  <div className="text-center py-16 text-neutral-500">
                    <p className="text-sm font-medium">No saved references yet</p>
                    <Link
                      to="/discover"
                      className="hover-fill-light mt-3 inline-flex items-center gap-1.5 rounded-full border border-neutral-300 dark:border-neutral-700 px-4 py-2 text-xs font-semibold text-neutral-900 dark:text-neutral-100"
                    >
                      <span>Explore Discover</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                    {allSavedReferences.map((ref) => (
                      <ReferenceCard key={ref.id} reference={ref} isGated={false} />
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>
        )}

      </main>

      {/* Create / Edit Collection Dialog (Exactly 10px corners) */}
      {(isCreateModalOpen || editingCollection) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm transition-opacity"
            onClick={handleCloseFormModal}
          />

          <div 
            ref={formDialogRef}
            role="dialog" 
            aria-modal="true" 
            aria-labelledby="collection-dialog-title"
            className="relative w-full max-w-md bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-[10px] shadow-2xl p-6 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200"
          >
            <button
              type="button"
              onClick={handleCloseFormModal}
              aria-label="Close dialog"
              className="hover-fill-light absolute top-4 right-4 p-1.5 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 rounded-full transition"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Referency Icon Branding */}
            <div className="flex items-center gap-2 mb-3">
              <img src={iconColor} alt="" className="w-5 h-5 dark:hidden object-contain" aria-hidden="true" />
              <img src={iconWhite} alt="" className="w-5 h-5 hidden dark:block object-contain" aria-hidden="true" />
            </div>

            <h3 id="collection-dialog-title" className="text-lg font-bold text-neutral-950 dark:text-neutral-50 mb-4">
              {editingCollection ? 'Edit collection' : 'Create collection'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label 
                  htmlFor="collection-title-input" 
                  className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5"
                >
                  Collection title *
                </label>
                <input
                  id="collection-title-input"
                  ref={titleInputRef}
                  type="text"
                  data-testid="collection-title-input"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Modern Brand Identities"
                  maxLength={50}
                  required
                  className="w-full px-3.5 py-2.5 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-[8px] text-sm focus:outline-none focus:ring-2 focus:ring-neutral-950 dark:focus:ring-white text-neutral-900 dark:text-neutral-100"
                />
                <span className="text-[11px] text-neutral-400 mt-1 block text-right">
                  {title.length}/50
                </span>
              </div>

              <div>
                <label 
                  htmlFor="collection-desc-input" 
                  className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5"
                >
                  Description (optional)
                </label>
                <textarea
                  id="collection-desc-input"
                  value={description}
                  data-testid="collection-desc-input"
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What is this collection about?"
                  rows={2}
                  className="w-full px-3.5 py-2 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-[8px] text-sm focus:outline-none focus:ring-2 focus:ring-neutral-950 dark:focus:ring-white text-neutral-900 dark:text-neutral-100"
                />
              </div>

              {formError && (
                <p data-testid="collection-form-error" className="text-xs text-rose-500 font-medium">{formError}</p>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  data-testid="cancel-collection-btn"
                  onClick={handleCloseFormModal}
                  className="hover-fill-light px-4 py-2 text-xs font-semibold text-neutral-600 dark:text-neutral-400 rounded-full transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  data-testid="submit-collection-btn"
                  className="hover-fill-dark px-5 py-2 bg-neutral-950 text-white rounded-full text-xs sm:text-sm font-semibold transition"
                >
                  {editingCollection ? 'Save changes' : 'Create collection'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog (Exactly 10px corners, mobile viewport-safe scroll) */}
      {collectionToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm transition-opacity"
            onClick={handleCloseDeleteModal}
          />

          <div 
            ref={deleteDialogRef}
            role="dialog" 
            aria-modal="true" 
            aria-labelledby="delete-dialog-title"
            className="relative w-full max-w-sm bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-[10px] shadow-2xl p-6 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200"
          >
            <div className="w-9 h-9 rounded-full bg-rose-50 dark:bg-rose-950/50 text-rose-600 flex items-center justify-center mb-3">
              <Trash2 className="w-4 h-4" />
            </div>

            <h3 id="delete-dialog-title" className="text-base font-bold text-neutral-950 dark:text-neutral-50">
              Delete collection
            </h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 mb-5 leading-relaxed">
              Are you sure you want to delete <strong className="text-neutral-900 dark:text-neutral-100">"{collectionToDelete.title}"</strong>? References inside will remain in your library.
            </p>

            <div className="flex items-center justify-end gap-2">
              <button
                ref={cancelDeleteBtnRef}
                type="button"
                data-testid="cancel-delete-btn"
                onClick={handleCloseDeleteModal}
                className="hover-fill-light px-4 py-2 text-xs font-semibold text-neutral-600 dark:text-neutral-400 rounded-full transition"
              >
                Cancel
              </button>
              <button
                type="button"
                data-testid="confirm-delete-btn"
                onClick={handleConfirmDelete}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold rounded-full transition"
              >
                Delete collection
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
