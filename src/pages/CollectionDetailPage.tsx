import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { ReferenceCard } from '../components/ReferenceCard';
import { ArrowLeft, Lock, Earth as Globe, Trash as Trash2, Folder as FolderX, Grid2x22 as Layers, WarningDiamond as AlertCircle } from 'pixelarticons/react';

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
      <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0B0C0E] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-400 mb-4">
          <FolderX className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
          Collection Not Found
        </h2>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-sm">
          The collection board you are looking for may have been removed or the link is invalid.
        </p>
        <Link
          to="/collections"
          className="mt-6 flex items-center gap-2 px-5 py-2.5 bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 text-sm font-semibold rounded-xl shadow-sm transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Collections</span>
        </Link>
      </div>
    );
  }

  // Find references inside this collection
  const memberReferences = references.filter((r) => collection.referenceIds.includes(r.id));

  const handleRemove = (refId: string) => {
    if (collection.isDefault) {
      // Trigger confirmation dialog for default collection
      setConfirmDialogRefId(refId);
    } else {
      removeReferenceFromCollection(collection.id, refId);
    }
  };

  const handleDefaultRemoveConfirm = (removeAll: boolean) => {
    if (!confirmDialogRefId) return;
    if (removeAll) {
      removeReferenceFromAllCollections(confirmDialogRefId);
    } else {
      removeReferenceFromCollection(collection.id, confirmDialogRefId);
    }
    setConfirmDialogRefId(null);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0B0C0E] pb-24">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        
        {/* Back Link */}
        <Link
          to="/collections"
          className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200 transition mb-4"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Collections</span>
        </Link>

        {/* Board Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-neutral-200 dark:border-neutral-800">
          <div>
            <div className="flex items-center gap-2 mb-2">
              {collection.isDefault ? (
                <span className="flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-md">
                  <Lock className="w-3 h-3 text-amber-400" />
                  <span>Default Board</span>
                </span>
              ) : (
                <span className="flex items-center gap-1 px-2.5 py-0.5 text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 rounded-md">
                  {collection.isPrivate ? <Lock className="w-3 h-3" /> : <Globe className="w-3 h-3" />}
                  <span>{collection.isPrivate ? 'Private' : 'Public'}</span>
                </span>
              )}
              <span className="text-xs text-neutral-400">
                Created {new Date(collection.createdAt).toLocaleDateString()}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
              {collection.title}
            </h1>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-2xl">
              {collection.description || 'Curated visual moodboard collection.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
              {memberReferences.length} {memberReferences.length === 1 ? 'Reference' : 'References'}
            </span>
          </div>
        </div>

        {/* Board Content Grid */}
        {memberReferences.length === 0 ? (
          <div className="py-24 text-center flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-2xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-400 mb-4">
              <Layers className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
              No references in this board yet
            </h3>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-sm">
              Browse the Discover Wall to add inspiring social media carousels and UI designs.
            </p>
            <Link
              to="/discover"
              className="mt-5 px-5 py-2.5 bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 text-xs sm:text-sm font-semibold rounded-xl shadow-sm transition"
            >
              Explore Discover Wall
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 pt-8">
            {memberReferences.map((ref) => (
              <div key={ref.id} className="relative group">
                <ReferenceCard reference={ref} isGated={false} />

                {/* Remove from Collection Action button */}
                <button
                  onClick={() => handleRemove(ref.id)}
                  className="absolute top-3 left-3 z-20 p-2 rounded-full bg-white/90 dark:bg-neutral-900/90 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/80 shadow-md backdrop-blur-md opacity-0 group-hover:opacity-100 transition"
                  title="Remove from this collection"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}

      </main>

      {/* Confirmation Dialog for Default Collection Unlink */}
      {confirmDialogRefId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm"
            onClick={() => setConfirmDialogRefId(null)}
          />

          <div className="relative w-full max-w-md bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-2xl p-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="w-10 h-10 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-500 flex items-center justify-center mb-3">
              <AlertCircle className="w-5 h-5" />
            </div>

            <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
              Remove Saved Reference
            </h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 mb-5 leading-relaxed">
              You are removing this item from your default <strong>All Saved References</strong> collection. How would you like to proceed?
            </p>

            <div className="space-y-2.5">
              <button
                onClick={() => handleDefaultRemoveConfirm(true)}
                className="w-full py-2.5 px-4 bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold rounded-xl transition text-center shadow-sm"
              >
                Remove from All Collections
              </button>

              <button
                onClick={() => handleDefaultRemoveConfirm(false)}
                className="w-full py-2.5 px-4 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-900 dark:text-neutral-100 text-xs sm:text-sm font-medium rounded-xl transition text-center"
              >
                Unlink from Default View Only
              </button>

              <button
                onClick={() => setConfirmDialogRefId(null)}
                className="w-full py-2 text-xs text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 text-center"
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
