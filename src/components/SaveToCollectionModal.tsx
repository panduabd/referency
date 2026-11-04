import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Close as X, Check, Lock, Plus } from 'pixelarticons/react';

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

  if (!saveToCollectionRefId) return null;

  const targetRef = references.find((r) => r.id === saveToCollectionRefId);
  if (!targetRef) return null;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setNewError('');
    const res = createCollection(newTitle);
    if (!res.success) {
      setNewError(res.error || 'Failed to create collection');
      return;
    }
    // Auto-add reference to the newly created collection
    const newlyCreated = useAppStore.getState().collections.find(c => c.title === newTitle.trim());
    if (newlyCreated) {
      toggleReferenceInCollection(newlyCreated.id, saveToCollectionRefId);
    }
    setNewTitle('');
    setIsCreatingNew(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm transition-opacity"
        onClick={closeSaveToCollectionModal}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-2xl p-6 animate-in fade-in zoom-in-95 duration-200">
        
        <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-800">
          <div className="flex items-center gap-3">
            <img
              src={targetRef.coverImage}
              alt={targetRef.title}
              className="w-12 h-12 rounded-lg object-cover border border-neutral-200 dark:border-neutral-700"
            />
            <div>
              <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 line-clamp-1">
                Save to Collection
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-1">
                {targetRef.title}
              </p>
            </div>
          </div>

          <button
            onClick={closeSaveToCollectionModal}
            className="p-1.5 rounded-full text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Collections Checklist */}
        <div className="py-4 space-y-1.5 max-h-60 overflow-y-auto">
          {collections.map((col) => {
            const isChecked = col.referenceIds.includes(saveToCollectionRefId);

            return (
              <button
                key={col.id}
                onClick={() => toggleReferenceInCollection(col.id, saveToCollectionRefId)}
                className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-800/60 border border-transparent hover:border-neutral-200 dark:hover:border-neutral-700 transition text-left"
              >
                <div className="flex items-center gap-2.5 truncate">
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center border transition ${
                    isChecked
                      ? 'bg-brand-600 border-brand-600 text-white'
                      : 'border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800'
                  }`}>
                    {isChecked && <Check className="w-3.5 h-3.5" />}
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
                  {col.referenceIds.length} items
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
                placeholder="Collection name (e.g. Fintech Carousels)..."
                maxLength={50}
                autoFocus
                className="w-full px-3 py-2 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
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
                className="px-3 py-1.5 text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-semibold rounded-lg shadow-sm"
              >
                Create & Add
              </button>
            </div>
          </form>
        ) : (
          <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800">
            <button
              onClick={() => setIsCreatingNew(true)}
              className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-950/40 rounded-xl transition"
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
