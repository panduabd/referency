import React, { useState, useRef, useCallback } from 'react';
import { useAppStore } from '../store/useAppStore';
import { RiCloseLine as X, RiCheckLine as Check, RiLockLine as Lock, RiAddLine as Plus } from '@remixicon/react';
import iconLogoColor from '../../image/ICONLOGO_COLOR.png';
import iconLogoWhite from '../../image/ICONLOGO_WHITE.png';
import { useDialogAccessibility } from '../lib/useDialogAccessibility';

export const SaveToCollectionModal: React.FC = () => {
  const {
    saveToCollectionRefId,
    closeSaveToCollectionModal,
    references,
    collections,
    toggleReferenceInCollection,
    createCollection
  } = useAppStore();

  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newError, setNewError] = useState('');
  const dialogRef = useRef<HTMLDivElement>(null);

  const isOpen = Boolean(saveToCollectionRefId);

  const handleClose = useCallback(() => {
    setIsCreatingNew(false);
    setNewTitle('');
    setNewError('');
    closeSaveToCollectionModal();
  }, [closeSaveToCollectionModal]);

  useDialogAccessibility({
    isOpen,
    onClose: handleClose,
    dialogRef,
  });

  if (!saveToCollectionRefId) return null;

  const targetRef = references.find((r) => r.id === saveToCollectionRefId);
  if (!targetRef) return null;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setNewError('');
    const trimmed = newTitle.trim();
    if (!trimmed) {
      setNewError('Collection title cannot be empty');
      return;
    }
    const res = createCollection(trimmed);
    if (!res.success) {
      setNewError(res.error || 'Failed to create collection');
      return;
    }
    // Auto-add reference to the newly created collection
    const newlyCreated = useAppStore.getState().collections.find(c => c.title === trimmed);
    if (newlyCreated) {
      toggleReferenceInCollection(newlyCreated.id, saveToCollectionRefId);
    }
    setNewTitle('');
    setIsCreatingNew(false);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm transition-opacity"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div 
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="save-collection-title"
        className="relative w-full max-w-md bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-[10px] shadow-2xl p-6 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-800">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={targetRef.coverImage}
              alt={targetRef.title}
              className="w-11 h-11 rounded-[8px] object-cover border border-neutral-200 dark:border-neutral-700 shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <img
                  src={iconLogoColor}
                  alt="Referency"
                  className="w-3.5 h-3.5 object-contain dark:hidden shrink-0"
                />
                <img
                  src={iconLogoWhite}
                  alt="Referency"
                  className="w-3.5 h-3.5 object-contain hidden dark:block shrink-0"
                />
                <h3 id="save-collection-title" className="text-sm font-bold text-neutral-900 dark:text-neutral-100 truncate">
                  Save to Collection
                </h3>
              </div>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate mt-0.5">
                {targetRef.brand?.name ? `${targetRef.brand.name} • ${targetRef.title}` : targetRef.title}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close save dialog"
            className="p-1.5 rounded-full text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition shrink-0 ml-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Collections Checklist */}
        <div className="py-3 space-y-1 max-h-60 overflow-y-auto">
          {collections.map((col) => {
            const isChecked = col.referenceIds.includes(saveToCollectionRefId);

            return (
              <button
                type="button"
                key={col.id}
                onClick={() => toggleReferenceInCollection(col.id, saveToCollectionRefId)}
                aria-pressed={isChecked}
                className="w-full flex items-center justify-between p-2.5 rounded-[8px] hover:bg-neutral-50 dark:hover:bg-neutral-800/60 border border-transparent hover:border-neutral-200 dark:hover:border-neutral-700 transition text-left"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className={`w-4 h-4 rounded-[4px] flex items-center justify-center border transition shrink-0 ${
                    isChecked
                      ? 'bg-neutral-900 dark:bg-white border-neutral-900 dark:border-white text-white dark:text-neutral-900'
                      : 'border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800'
                  }`}>
                    {isChecked && <Check className="w-3 h-3" />}
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-neutral-900 dark:text-neutral-100 truncate">
                    {col.title}
                  </span>
                  {col.isDefault && (
                    <span title="System default collection">
                      <Lock className="w-3 h-3 text-neutral-400 shrink-0" />
                    </span>
                  )}
                </div>

                <span className="text-xs text-neutral-400 shrink-0 ml-2">
                  {col.referenceIds.length} {col.referenceIds.length === 1 ? 'item' : 'items'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Create new collection inline */}
        {isCreatingNew ? (
          <form onSubmit={handleCreate} className="pt-3 border-t border-neutral-100 dark:border-neutral-800 space-y-2">
            <div>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Collection name…"
                maxLength={50}
                autoFocus
                className="w-full px-3 py-2 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-[8px] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-neutral-950 dark:focus:ring-neutral-300"
              />
              {newError && (
                <p className="text-[11px] text-rose-500 mt-1">{newError}</p>
              )}
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsCreatingNew(false);
                  setNewTitle('');
                  setNewError('');
                }}
                className="px-3 py-1.5 text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 rounded-full"
              >
                Cancel
              </button>
              <button
                type="submit"
                aria-label="Create collection"
                className="px-4 py-1.5 bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 text-xs font-semibold rounded-full transition"
              >
                Create & Add
              </button>
            </div>
          </form>
        ) : (
          <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800">
            <button
              type="button"
              onClick={() => setIsCreatingNew(true)}
              className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Collection</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
