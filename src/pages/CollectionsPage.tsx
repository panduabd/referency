import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { Collection } from '../types';
import { Plus, Folder as FolderLock, Folder, Lock, Earth as Globe, Trash as Trash2, Pencil as Edit3, ArrowRight } from 'pixelarticons/react';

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

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingCollection, setEditingCollection] = useState<Collection | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isPrivate, setIsPrivate] = useState(true);
  const [formError, setFormError] = useState('');

  // Route Guard: Guest cannot view collections
  useEffect(() => {
    if (userRole === 'Guest') {
      navigate('/discover');
      openAuthModal('Sign in required to access your collections');
    }
  }, [userRole, navigate, openAuthModal]);

  if (userRole === 'Guest') return null;

  const handleOpenCreate = () => {
    setTitle('');
    setDescription('');
    setIsPrivate(true);
    setFormError('');
    setIsCreateModalOpen(true);
  };

  const handleOpenEdit = (col: Collection, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setEditingCollection(col);
    setTitle(col.title);
    setDescription(col.description || '');
    setIsPrivate(col.isPrivate);
    setFormError('');
  };

  const handleDelete = (col: Collection, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (col.isDefault) return;
    if (window.confirm(`Are you sure you want to delete "${col.title}"? References inside will remain in your library.`)) {
      deleteCollection(col.id);
    }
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
      setEditingCollection(null);
    } else {
      const res = createCollection(title, description, isPrivate);
      if (!res.success) {
        setFormError(res.error || 'Failed to create');
        return;
      }
      setIsCreateModalOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0B0C0E] pb-24">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-200 dark:border-neutral-800">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 flex items-center gap-2">
              <span>My Moodboard Collections</span>
              <span className="text-xs font-normal px-2.5 py-0.5 rounded-full bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
                {collections.length} boards
              </span>
            </h1>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
              Organize visual references, client moodboards, and typography inspirations.
            </p>
          </div>

          <button
            onClick={handleOpenCreate}
            className="flex items-center gap-2 px-4 py-2.5 bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 text-xs sm:text-sm font-semibold rounded-xl shadow-sm transition self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Board</span>
          </button>
        </div>

        {/* Collections Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
          
          {collections.map((col) => {
            // Find thumbnail images from references in this collection
            const memberRefs = references.filter((r) => col.referenceIds.includes(r.id));
            const thumbs = memberRefs.slice(0, 3).map((r) => r.coverImage);

            return (
              <Link
                key={col.id}
                to={`/collections/${col.id}`}
                className="group relative flex flex-col bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800/90 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Visual Stack Thumbnails */}
                <div className="relative h-44 w-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center overflow-hidden">
                  {thumbs.length > 0 ? (
                    <div className="grid grid-cols-3 w-full h-full gap-0.5">
                      <div className="col-span-2 h-full">
                        <img
                          src={thumbs[0]}
                          alt=""
                          className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="col-span-1 flex flex-col gap-0.5 h-full">
                        {thumbs[1] ? (
                          <img
                            src={thumbs[1]}
                            alt=""
                            className="w-full h-1/2 object-cover transition duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-1/2 bg-neutral-200 dark:bg-neutral-750" />
                        )}
                        {thumbs[2] ? (
                          <img
                            src={thumbs[2]}
                            alt=""
                            className="w-full h-1/2 object-cover transition duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-1/2 bg-neutral-200 dark:bg-neutral-750" />
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center text-neutral-400">
                      {col.isDefault ? (
                        <FolderLock className="w-10 h-10 mb-2 opacity-50" />
                      ) : (
                        <Folder className="w-10 h-10 mb-2 opacity-50" />
                      )}
                      <span className="text-xs">No references saved yet</span>
                    </div>
                  )}

                  {/* Privacy / System Lock Badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    {col.isDefault ? (
                      <span className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-neutral-900/80 backdrop-blur-md text-white rounded-md">
                        <Lock className="w-3 h-3 text-amber-400" />
                        <span>System Default</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium bg-neutral-900/80 backdrop-blur-md text-white rounded-md">
                        {col.isPrivate ? <Lock className="w-3 h-3" /> : <Globe className="w-3 h-3" />}
                        <span>{col.isPrivate ? 'Private' : 'Public'}</span>
                      </span>
                    )}
                  </div>

                  {/* Actions Menu (Edit / Delete) for non-default */}
                  {!col.isDefault && (
                    <div className="absolute top-3 right-3 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                      <button
                        onClick={(e) => handleOpenEdit(col, e)}
                        className="p-1.5 rounded-lg bg-white/90 dark:bg-neutral-900/90 text-neutral-700 dark:text-neutral-200 hover:bg-white dark:hover:bg-neutral-800 shadow-md backdrop-blur-md"
                        title="Edit collection"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => handleDelete(col, e)}
                        className="p-1.5 rounded-lg bg-white/90 dark:bg-neutral-900/90 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950 shadow-md backdrop-blur-md"
                        title="Delete collection"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Collection Meta */}
                <div className="p-4 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition truncate">
                      {col.title}
                    </h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 line-clamp-1">
                      {col.description || 'Curated visual design board.'}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs text-neutral-500">
                    <span className="font-semibold text-neutral-700 dark:text-neutral-300">
                      {col.referenceIds.length} {col.referenceIds.length === 1 ? 'item' : 'items'}
                    </span>
                    <span className="flex items-center gap-1 text-brand-600 dark:text-brand-400 font-medium group-hover:translate-x-0.5 transition-transform">
                      <span>Open board</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}

        </div>

      </main>

      {/* Create / Edit Collection Modal */}
      {(isCreateModalOpen || editingCollection) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm"
            onClick={() => {
              setIsCreateModalOpen(false);
              setEditingCollection(null);
            }}
          />

          <div className="relative w-full max-w-md bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-2xl p-6 animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 mb-1">
              {editingCollection ? 'Edit Collection' : 'Create New Collection'}
            </h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-4">
              Group your design inspirations by theme, client project, or aesthetic.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                  Collection Title *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Modern SaaS UI Inspiration"
                  maxLength={50}
                  required
                  autoFocus
                  className="w-full px-3.5 py-2.5 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 text-neutral-900 dark:text-neutral-100"
                />
                <span className="text-[11px] text-neutral-400 mt-1 block text-right">
                  {title.length}/50 characters
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                  Description (Optional)
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What is this collection about?"
                  rows={2}
                  className="w-full px-3.5 py-2 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 text-neutral-900 dark:text-neutral-100"
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700">
                <div>
                  <p className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                    Private Collection
                  </p>
                  <p className="text-[11px] text-neutral-500">
                    Only you can view this moodboard board.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={isPrivate}
                  onChange={(e) => setIsPrivate(e.target.checked)}
                  className="w-4 h-4 text-brand-600 rounded focus:ring-brand-500"
                />
              </div>

              {formError && (
                <p className="text-xs text-rose-500">{formError}</p>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreateModalOpen(false);
                    setEditingCollection(null);
                  }}
                  className="px-4 py-2 text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 text-xs sm:text-sm font-semibold rounded-xl shadow-sm transition"
                >
                  {editingCollection ? 'Save Changes' : 'Create Board'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
