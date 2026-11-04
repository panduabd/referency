import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { Check, Close as X, Star, Search, Plus } from 'pixelarticons/react';

export const AdminCurationPage: React.FC = () => {
  const { 
    references, 
    updateReferenceStatus, 
    toggleFeatured, 
    updateReferenceTags,
    addToast
  } = useAppStore();

  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [adminSearch, setAdminSearch] = useState('');
  const [editingTagsRefId, setEditingTagsRefId] = useState<string | null>(null);
  const [newTagInput, setNewTagInput] = useState('');

  const filtered = references.filter((ref) => {
    if (statusFilter !== 'all' && ref.status !== statusFilter) return false;
    if (adminSearch.trim()) {
      const q = adminSearch.toLowerCase().trim();
      return (
        ref.title.toLowerCase().includes(q) ||
        (ref.brand?.name || '').toLowerCase().includes(q) ||
        (ref.creator?.name || '').toLowerCase().includes(q) ||
        ref.industry.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const pendingCount = references.filter(r => r.status === 'pending').length;
  const approvedCount = references.filter(r => r.status === 'approved').length;
  const rejectedCount = references.filter(r => r.status === 'rejected').length;

  const handleAddTag = (refId: string) => {
    const trimmed = newTagInput.trim();
    if (!trimmed) return;
    const target = references.find(r => r.id === refId);
    if (!target) return;
    if (!target.style.includes(trimmed)) {
      updateReferenceTags(refId, [...target.style, trimmed]);
      addToast({
        title: 'Tag added',
        description: `#${trimmed} attached to reference.`,
        type: 'success'
      });
    }
    setNewTagInput('');
    setEditingTagsRefId(null);
  };

  const handleRemoveTag = (refId: string, tagToRemove: string) => {
    const target = references.find(r => r.id === refId);
    if (!target) return;
    updateReferenceTags(refId, target.style.filter(t => t !== tagToRemove));
  };

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            <span>Reference Curation Table</span>
            <span className="text-xs font-mono font-normal px-2 py-0.5 rounded bg-neutral-800 text-neutral-400">
              {references.length} total
            </span>
          </h1>
          <p className="text-xs text-neutral-400 mt-0.5">
            Approve or reject submissions. Approved references materialize instantly on the public Discover Wall.
          </p>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1 bg-neutral-900 p-1 rounded-xl border border-neutral-800 self-start sm:self-auto text-xs font-medium">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1.5 rounded-lg transition ${
              statusFilter === 'all' ? 'bg-neutral-800 text-white shadow-sm' : 'text-neutral-400 hover:text-white'
            }`}
          >
            All ({references.length})
          </button>
          <button
            onClick={() => setStatusFilter('pending')}
            className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1 ${
              statusFilter === 'pending' ? 'bg-amber-950 text-amber-300 shadow-sm' : 'text-neutral-400 hover:text-white'
            }`}
          >
            <span>Pending</span>
            {pendingCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-amber-500 text-neutral-950 flex items-center justify-center text-[10px] font-bold">
                {pendingCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setStatusFilter('approved')}
            className={`px-3 py-1.5 rounded-lg transition ${
              statusFilter === 'approved' ? 'bg-emerald-950 text-emerald-300 shadow-sm' : 'text-neutral-400 hover:text-white'
            }`}
          >
            Approved ({approvedCount})
          </button>
          <button
            onClick={() => setStatusFilter('rejected')}
            className={`px-3 py-1.5 rounded-lg transition ${
              statusFilter === 'rejected' ? 'bg-rose-950 text-rose-300 shadow-sm' : 'text-neutral-400 hover:text-white'
            }`}
          >
            Rejected ({rejectedCount})
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
        <input
          type="text"
          value={adminSearch}
          onChange={(e) => setAdminSearch(e.target.value)}
          placeholder="Filter by title, creator, or industry..."
          className="w-full pl-9 pr-4 py-2 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-neutral-600 transition"
        />
      </div>

      {/* Curation Management Table */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-neutral-300">
            <thead className="bg-neutral-950/80 text-neutral-400 uppercase text-[10px] tracking-wider border-b border-neutral-800">
              <tr>
                <th className="py-3 px-4">Reference</th>
                <th className="py-3 px-4">Creator</th>
                <th className="py-3 px-4">Category & Format</th>
                <th className="py-3 px-4">Tags</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800/60 font-sans">
              {filtered.map((ref) => {
                const statusStyles = {
                  approved: 'bg-emerald-950/80 text-emerald-400 border-emerald-800/60',
                  pending: 'bg-amber-950/80 text-amber-400 border-amber-800/60',
                  rejected: 'bg-rose-950/80 text-rose-400 border-rose-800/60'
                };

                return (
                  <tr key={ref.id} className="hover:bg-neutral-850/40 transition">
                    
                    {/* Thumbnail & Title */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={ref.coverImage}
                          alt={ref.title}
                          className="w-10 h-10 rounded-lg object-cover border border-neutral-800 shrink-0"
                        />
                        <div className="min-w-0 max-w-xs">
                          <p className="font-semibold text-white truncate">
                            {ref.title}
                          </p>
                          <p className="text-[11px] text-neutral-500 truncate">
                            ID: {ref.id} • {new Date(ref.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Creator */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <img
                          src={ref.creator.avatar}
                          alt=""
                          className="w-5 h-5 rounded-full object-cover"
                        />
                        <span className="text-neutral-200 truncate">
                          {ref.creator.name}
                        </span>
                      </div>
                    </td>

                    {/* Category & Format */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="px-2 py-0.5 rounded bg-neutral-800 text-neutral-200 text-[11px] font-medium">
                          {ref.format}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-neutral-800/60 text-neutral-400 text-[11px]">
                          {ref.industry}
                        </span>
                      </div>
                    </td>

                    {/* Tags */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1 flex-wrap max-w-xs">
                        {ref.style.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-neutral-800 text-[10px] text-neutral-300"
                          >
                            <span>#{tag}</span>
                            <button
                              onClick={() => handleRemoveTag(ref.id, tag)}
                              className="text-neutral-500 hover:text-rose-400"
                            >
                              <X className="w-2.5 h-2.5" />
                            </button>
                          </span>
                        ))}

                        {editingTagsRefId === ref.id ? (
                          <div className="inline-flex items-center gap-1">
                            <input
                              type="text"
                              value={newTagInput}
                              onChange={(e) => setNewTagInput(e.target.value)}
                              placeholder="New tag..."
                              autoFocus
                              className="w-16 px-1.5 py-0.5 text-[10px] bg-neutral-950 border border-neutral-700 rounded text-white"
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') handleAddTag(ref.id);
                                if (e.key === 'Escape') setEditingTagsRefId(null);
                              }}
                            />
                            <button
                              onClick={() => handleAddTag(ref.id)}
                              className="text-emerald-400 hover:text-emerald-300"
                            >
                              <Check className="w-3 h-3" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              setEditingTagsRefId(ref.id);
                              setNewTagInput('');
                            }}
                            className="p-0.5 text-neutral-500 hover:text-neutral-300 rounded"
                            title="Add tag"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider border ${statusStyles[ref.status]}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          ref.status === 'approved' ? 'bg-emerald-400' :
                          ref.status === 'pending' ? 'bg-amber-400' : 'bg-rose-400'
                        }`} />
                        <span>{ref.status}</span>
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        
                        {/* Toggle Featured */}
                        <button
                          onClick={() => toggleFeatured(ref.id)}
                          className={`p-1.5 rounded-lg border transition ${
                            ref.isFeatured
                              ? 'border-amber-500/50 bg-amber-500/10 text-amber-400'
                              : 'border-neutral-800 text-neutral-500 hover:text-neutral-300'
                          }`}
                          title={ref.isFeatured ? 'Remove featured' : 'Mark as featured'}
                        >
                          <Star className={`w-3.5 h-3.5 ${ref.isFeatured ? 'fill-current' : ''}`} />
                        </button>

                        {/* Approve */}
                        <button
                          onClick={() => updateReferenceStatus(ref.id, 'approved')}
                          disabled={ref.status === 'approved'}
                          className={`p-1.5 rounded-lg border transition ${
                            ref.status === 'approved'
                              ? 'opacity-30 border-transparent cursor-not-allowed text-neutral-600'
                              : 'border-emerald-800/60 bg-emerald-950/40 text-emerald-400 hover:bg-emerald-900/60'
                          }`}
                          title="Approve Reference"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>

                        {/* Reject */}
                        <button
                          onClick={() => updateReferenceStatus(ref.id, 'rejected')}
                          disabled={ref.status === 'rejected'}
                          className={`p-1.5 rounded-lg border transition ${
                            ref.status === 'rejected'
                              ? 'opacity-30 border-transparent cursor-not-allowed text-neutral-600'
                              : 'border-rose-800/60 bg-rose-950/40 text-rose-400 hover:bg-rose-900/60'
                          }`}
                          title="Reject Reference"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
