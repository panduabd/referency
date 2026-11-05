import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { ReferenceItem } from '../../types';
import { InstagramScrapeModal } from '../../components/admin/InstagramScrapeModal';
import { generateMockInstagramPosts } from '../../lib/adminMockData';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '../../components/ui/dialog';
import { 
  RiArrowLeftLine, 
  RiInstagramLine, 
  RiRefreshLine, 
  RiCheckLine, 
  RiEyeLine, 
  RiSparklingLine,
  RiCheckboxCircleFill,
  RiCheckboxBlankCircleLine
} from '@remixicon/react';

export const AdminBrandSyncPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { 
    adminBrands: brands, 
    adminReferences: references, 
    batchSubmitSyncItems, 
    submitScrapedReferences,
    addToast 
  } = useAppStore();

  const brand = brands.find(b => b.id === id || b.name.toLowerCase() === id?.toLowerCase());

  // Form Sync state
  const [username, setUsername] = useState(brand?.instagramAccount?.username || '');
  const [autoResync, setAutoResync] = useState(brand?.instagramAccount?.autoResyncEnabled ?? true);
  const [isSyncing, setIsSyncing] = useState(false);

  // Scrape Results Modal state
  const [isScrapeModalOpen, setIsScrapeModalOpen] = useState(false);
  const [scrapedPosts, setScrapedPosts] = useState<ReferenceItem[]>([]);
  const [activeScrapeHandle, setActiveScrapeHandle] = useState('');

  // Tab & selection
  const [activeTab, setActiveTab] = useState<'Grid' | 'Vertical'>('Grid');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [previewItem, setPreviewItem] = useState<ReferenceItem | null>(null);

  if (!brand) {
    return (
      <div className="p-8 text-center text-xs text-neutral-500">
        Brand not found.
      </div>
    );
  }

  const brandReferences = references.filter(
    r => r.brandId === brand.id || r.brand.name.toLowerCase() === brand.name.toLowerCase()
  );

  const gridItems = useMemo(() => {
    return brandReferences.filter(r => r.contentType === 'Grid' || r.format === 'Carousel' || r.format === 'Single Post');
  }, [brandReferences]);

  const verticalItems = useMemo(() => {
    return brandReferences.filter(r => r.contentType === 'Vertical' || r.format === 'Story' || r.format === 'Reel / Motion');
  }, [brandReferences]);

  const currentTabItems = activeTab === 'Grid' ? gridItems : verticalItems;

  const handleRunSync = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanHandle = username.trim().replace(/^@/, '');
    if (!cleanHandle) {
      addToast({
        title: 'Instagram Handle is Required',
        type: 'warning'
      });
      return;
    }

    setIsSyncing(true);
    setActiveScrapeHandle(cleanHandle);
    setTimeout(() => {
      if (brand) {
        const posts = generateMockInstagramPosts(brand, cleanHandle, 6);
        setScrapedPosts(posts);
        setIsScrapeModalOpen(true);
      }
      setIsSyncing(false);
    }, 650);
  };

  const handleSimulateResync = () => {
    if (!brand) return;
    const cleanHandle = (brand.instagramAccount?.username || username).trim().replace(/^@/, '');
    if (!cleanHandle) return;

    setIsSyncing(true);
    setActiveScrapeHandle(cleanHandle);
    setTimeout(() => {
      const posts = generateMockInstagramPosts(brand, cleanHandle, 6);
      setScrapedPosts(posts);
      setIsScrapeModalOpen(true);
      setIsSyncing(false);
    }, 650);
  };

  const handleSubmitScrapedForReview = (selectedItems: ReferenceItem[]) => {
    if (!brand.id || selectedItems.length === 0) return;
    submitScrapedReferences(brand.id, selectedItems, activeScrapeHandle);
    setIsScrapeModalOpen(false);
  };

  const handleSelectAll = () => {
    const eligibleIds = currentTabItems
      .filter(item => item.status === 'Belum Dipilih')
      .map(item => item.id);
    setSelectedIds(prev => Array.from(new Set([...prev, ...eligibleIds])));
  };

  const handleDeselectAll = () => {
    const currentTabItemIds = new Set(currentTabItems.map(i => i.id));
    setSelectedIds(prev => prev.filter(id => !currentTabItemIds.has(id)));
  };

  const toggleSelectItem = (itemId: string) => {
    setSelectedIds(prev => 
      prev.includes(itemId) ? prev.filter(id => id !== itemId) : [...prev, itemId]
    );
  };

  const handleSubmitSelected = () => {
    if (selectedIds.length === 0) {
      addToast({
        title: 'Please Select Items First',
        type: 'warning'
      });
      return;
    }

    batchSubmitSyncItems(selectedIds);
    setSelectedIds([]);
  };

  return (
    <div className="space-y-6">
      
      {/* Breadcrumb */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="sm" asChild className="h-8 px-2 text-xs text-neutral-600">
          <Link to={`/internal/brands/${brand.id}`} className="gap-1.5">
            <RiArrowLeftLine className="w-4 h-4" />
            <span>Back to {brand.name}</span>
          </Link>
        </Button>
      </div>

      {/* Sync Instagram Card */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-pink-100 text-pink-600 flex items-center justify-center">
              <RiInstagramLine className="w-4 h-4" />
            </div>
            <div>
              <CardTitle className="text-sm font-bold">Instagram Sync: {brand.name}</CardTitle>
            </div>
          </div>

          {brand.instagramAccount && (
            <Button
              variant="outline"
              size="sm"
              disabled={isSyncing}
              onClick={handleSimulateResync}
              className="h-8 text-xs gap-1.5"
            >
              <RiRefreshLine className="w-3.5 h-3.5 text-neutral-400" />
              <span>Simulate Monthly Re-sync</span>
            </Button>
          )}
        </CardHeader>

        <CardContent>
          <form onSubmit={handleRunSync} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <div className="md:col-span-6 space-y-1">
              <label className="block text-xs font-medium text-neutral-700">Public Instagram Handle</label>
              <div className="relative">
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-neutral-400 text-xs">@</span>
                <Input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. nike or starbucks"
                  className="pl-7 h-9 text-xs"
                />
              </div>
            </div>

            <div className="md:col-span-4 space-y-1">
              <label className="block text-xs font-medium text-neutral-700">Re-sync Schedule</label>
              <label className="flex items-center gap-2 h-9 px-3 rounded-lg border border-neutral-200 bg-neutral-50/50 cursor-pointer text-xs text-neutral-700">
                <input
                  type="checkbox"
                  checked={autoResync}
                  onChange={(e) => setAutoResync(e.target.checked)}
                  className="rounded text-neutral-900"
                />
                <span>Monthly Auto Re-sync</span>
              </label>
            </div>

            <div className="md:col-span-2">
              <Button type="submit" disabled={isSyncing} className="w-full h-9 text-xs gap-1.5">
                {isSyncing ? (
                  <>
                    <RiRefreshLine className="w-3.5 h-3.5 animate-spin" />
                    <span>Syncing...</span>
                  </>
                ) : (
                  <>
                    <RiSparklingLine className="w-3.5 h-3.5" />
                    <span>Sync Now</span>
                  </>
                )}
              </Button>
            </div>
          </form>

          {brand.instagramAccount && (
            <div className="mt-3 pt-3 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-500">
              <span>Account: <strong>@{brand.instagramAccount.username}</strong></span>
              <span>Next re-sync: <strong>{brand.instagramAccount.nextSyncAt ? new Date(brand.instagramAccount.nextSyncAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Manual'}</strong></span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Curation Area */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-neutral-100">
          {/* Format Tabs */}
          <div className="flex items-center gap-1 bg-neutral-100 p-0.5 rounded-lg text-xs">
            <button
              type="button"
              onClick={() => setActiveTab('Grid')}
              className={`px-3 py-1 rounded-md font-medium transition cursor-pointer ${
                activeTab === 'Grid' ? 'bg-white text-neutral-900 shadow-xs font-semibold' : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Grid Posts ({gridItems.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('Vertical')}
              className={`px-3 py-1 rounded-md font-medium transition cursor-pointer ${
                activeTab === 'Vertical' ? 'bg-white text-neutral-900 shadow-xs font-semibold' : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Vertical Stories ({verticalItems.length})
            </button>
          </div>

          {/* Action Toolbar */}
          <div className="flex items-center gap-2 flex-wrap">
            <Button
              variant="outline"
              size="sm"
              onClick={handleSelectAll}
              className="h-7 text-xs"
            >
              Select All
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDeselectAll}
              className="h-7 text-xs text-neutral-500"
            >
              Deselect All
            </Button>
            <Button
              size="sm"
              onClick={handleSubmitSelected}
              disabled={selectedIds.length === 0}
              className="h-7 text-xs gap-1 bg-emerald-600 hover:bg-emerald-700"
            >
              <RiCheckLine className="w-3.5 h-3.5" />
              <span>Submit for Review ({selectedIds.length})</span>
            </Button>
          </div>
        </CardHeader>

        <CardContent className="pt-4">
          {currentTabItems.length === 0 ? (
            <div className="py-12 text-center text-xs text-neutral-400">
              <RiInstagramLine className="w-8 h-8 text-neutral-300 mx-auto mb-2" />
              <p>No synced content available in this tab yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
              {currentTabItems.map((item) => {
                const isSelected = selectedIds.includes(item.id);
                const isVertical = activeTab === 'Vertical';
                const isAlreadySubmitted = item.status === 'Menunggu Review';
                const isApproved = item.status === 'Disetujui' || item.status === 'approved';

                return (
                  <div
                    key={item.id}
                    className={`group border rounded-xl overflow-hidden transition flex flex-col bg-white ${
                      isSelected ? 'border-neutral-900 ring-2 ring-neutral-900/10' : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-neutral-100 cursor-pointer ${isVertical ? 'aspect-[9/16]' : 'aspect-square'}`}
                      onClick={() => {
                        if (!isAlreadySubmitted && !isApproved) {
                          toggleSelectItem(item.id);
                        } else {
                          setPreviewItem(item);
                        }
                      }}
                    >
                      <img
                        src={item.coverImage}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-102 transition duration-200"
                      />

                      {/* Checkbox Overlay */}
                      {!isAlreadySubmitted && !isApproved ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSelectItem(item.id);
                          }}
                          className="absolute top-2 left-2 p-0.5 rounded-full bg-white/90 backdrop-blur-xs text-neutral-900 shadow-xs"
                        >
                          {isSelected ? (
                            <RiCheckboxCircleFill className="w-4 h-4 text-neutral-950" />
                          ) : (
                            <RiCheckboxBlankCircleLine className="w-4 h-4 text-neutral-400" />
                          )}
                        </button>
                      ) : (
                        <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-white/90 text-[9px] font-bold text-neutral-800 shadow-xs">
                          {item.status === 'Disetujui' || item.status === 'approved' ? 'Published' : 'In Review'}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPreviewItem(item);
                        }}
                        className="absolute top-2 right-2 p-1 rounded-md bg-white/90 backdrop-blur-xs text-neutral-700 opacity-0 group-hover:opacity-100 transition shadow-xs"
                        title="Preview"
                      >
                        <RiEyeLine className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="p-2.5 flex-1 flex flex-col justify-between">
                      <p className="font-medium text-neutral-900 text-xs line-clamp-1 leading-snug">
                        {item.title}
                      </p>
                      <div className="mt-2 pt-2 border-t border-neutral-100 flex items-center justify-between text-[11px]">
                        <Badge 
                          variant={
                            item.status === 'Disetujui' || item.status === 'approved' ? 'success' :
                            item.status === 'Menunggu Review' ? 'warning' : 'secondary'
                          }
                          className="text-[9px] px-1.5 py-0"
                        >
                          {item.status === 'Disetujui' || item.status === 'approved' ? 'Published' : item.status === 'Menunggu Review' ? 'In Review' : 'Unselected'}
                        </Badge>

                        {!isAlreadySubmitted && !isApproved && (
                          <button
                            type="button"
                            onClick={() => toggleSelectItem(item.id)}
                            className="text-xs font-semibold text-neutral-900 hover:underline"
                          >
                            {isSelected ? 'Deselect' : 'Select'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Preview Dialog */}
      {previewItem && (
        <Dialog open={!!previewItem} onOpenChange={(open) => !open && setPreviewItem(null)}>
          <DialogContent onClose={() => setPreviewItem(null)} className="max-w-lg p-4">
            <DialogHeader className="pb-2">
              <DialogTitle className="text-xs font-bold text-neutral-900 line-clamp-1">
                {previewItem.title}
              </DialogTitle>
              <p className="text-[11px] text-neutral-400">
                {previewItem.format} • Status: {previewItem.status === 'Disetujui' || previewItem.status === 'approved' ? 'Published' : previewItem.status === 'Menunggu Review' ? 'In Review' : previewItem.status}
              </p>
            </DialogHeader>
            <div className="max-h-[60vh] bg-neutral-950 rounded-lg flex items-center justify-center overflow-hidden my-2">
              <img
                src={previewItem.coverImage}
                alt={previewItem.title}
                className="max-h-[55vh] w-auto object-contain"
              />
            </div>
            <div className="flex justify-end pt-2">
              <Button size="sm" variant="outline" onClick={() => setPreviewItem(null)}>
                Close
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Instagram Scrape Preview & Curation Modal */}
      {brand && (
        <InstagramScrapeModal
          open={isScrapeModalOpen}
          onOpenChange={setIsScrapeModalOpen}
          brand={brand}
          handle={activeScrapeHandle || brand.instagramAccount?.username || username}
          items={scrapedPosts}
          onSubmitForReview={handleSubmitScrapedForReview}
        />
      )}

    </div>
  );
};