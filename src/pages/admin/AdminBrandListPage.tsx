import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { 
  Table, 
  TableHeader, 
  TableBody, 
  TableHead, 
  TableRow, 
  TableCell 
} from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card } from '../../components/ui/card';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '../../components/ui/dialog';
import { 
  RiSearchLine, 
  RiAddLine, 
  RiBuilding4Line, 
  RiInstagramLine, 
  RiArrowRightSLine,
  RiUploadCloudLine,
  RiCheckLine
} from '@remixicon/react';

export const AdminBrandListPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { 
    adminBrands: brands, 
    adminReferences: references,
    adminCategories: categories,
    addAdminCategory: addCategory,
    addBrand,
    addToast
  } = useAppStore();

  // Add Brand Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newBrandName, setNewBrandName] = useState('');
  const [newBrandDescription, setNewBrandDescription] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(categories[0] || 'Skincare & Beauty');
  const [isAddingNewCategory, setIsAddingNewCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [logoMode, setLogoMode] = useState<'upload' | 'url'>('upload');
  const [logoPreview, setLogoPreview] = useState<string>('');
  const [logoUrlInput, setLogoUrlInput] = useState('');
  const logoBg = '#0F172A';
  const logoTextColor = '#FFFFFF';

  // Filter Tab: "Published" | "In Review" | "Rejected"
  const getInitialTab = (): 'Published' | 'In Review' | 'Rejected' => {
    const s = searchParams.get('status');
    if (s === 'in-review') return 'In Review';
    if (s === 'rejected') return 'Rejected';
    return 'Published';
  };
  const [activeTab, setActiveTab] = useState<'Published' | 'In Review' | 'Rejected'>(getInitialTab);
  const [search, setSearch] = useState('');
  
  useEffect(() => {
    const s = searchParams.get('status');
    if (s === 'in-review') {
      setActiveTab('In Review');
    } else if (s === 'rejected') {
      setActiveTab('Rejected');
    }
  }, [searchParams]);

  // Calculate references count per brand (total, grid, vertical, pending, rejected)
  const brandRefCounts = useMemo(() => {
    const counts: Record<string, { total: number; grid: number; vertical: number; pending: number; rejected: number }> = {};
    for (const b of brands) {
      const bRefs = references.filter(r => r.brandId === b.id || r.brand.name.toLowerCase() === b.name.toLowerCase());
      const grid = bRefs.filter(r => r.contentType === 'Grid' || r.format === 'Carousel' || r.format === 'Single Post').length;
      const vertical = bRefs.filter(r => r.contentType === 'Vertical' || r.format === 'Story' || r.format === 'Reel / Motion').length;
      const pending = bRefs.filter(r => r.status === 'Menunggu Review').length;
      const rejected = bRefs.filter(r => r.status === 'Ditolak' || r.status === 'rejected').length;
      counts[b.id || b.name] = { total: bRefs.length, grid, vertical, pending, rejected };
    }
    return counts;
  }, [brands, references]);

  // Total in-review counter (pending brands + pending references)
  const pendingBrandsCount = useMemo(() => {
    return brands.filter(b => b.status === 'Menunggu Review').length;
  }, [brands]);

  const pendingRefsCount = useMemo(() => {
    return references.filter(r => r.status === 'Menunggu Review').length;
  }, [references]);

  const totalInReviewCount = pendingBrandsCount + pendingRefsCount;

  // Total rejected counter (rejected brands + rejected references)
  const rejectedBrandsCount = useMemo(() => {
    return brands.filter(b => b.status === 'Ditolak').length;
  }, [brands]);

  const rejectedRefsCount = useMemo(() => {
    return references.filter(r => r.status === 'Ditolak' || r.status === 'rejected').length;
  }, [references]);

  const totalRejectedCount = rejectedBrandsCount + rejectedRefsCount;

  // Published vs In Review vs Rejected classification
  const filteredBrands = useMemo(() => {
    return brands.filter(b => {
      const bCounts = brandRefCounts[b.id || b.name] || { total: 0, grid: 0, vertical: 0, pending: 0, rejected: 0 };
      const isBrandInReview = b.status === 'Menunggu Review' || b.status === 'Draft' || bCounts.pending > 0;
      const isBrandPublished = b.status === 'Disetujui';
      const isBrandRejected = b.status === 'Ditolak' || bCounts.rejected > 0;

      if (activeTab === 'Published' && !isBrandPublished) return false;
      if (activeTab === 'In Review' && !isBrandInReview) return false;
      if (activeTab === 'Rejected' && !isBrandRejected) return false;

      if (search.trim()) {
        const q = search.toLowerCase().trim();
        const matchName = b.name.toLowerCase().includes(q);
        const matchCat = b.category.toLowerCase().includes(q);
        const matchIg = b.instagramAccount?.username.toLowerCase().includes(q);
        if (!matchName && !matchCat && !matchIg) return false;
      }
      return true;
    });
  }, [brands, activeTab, brandRefCounts, search]);

  const publishedCount = useMemo(() => {
    return brands.filter(b => b.status === 'Disetujui').length;
  }, [brands]);

  const handleTabChange = (tab: 'Published' | 'In Review' | 'Rejected') => {
    setActiveTab(tab);
    if (tab === 'In Review') {
      setSearchParams({ status: 'in-review' });
    } else if (tab === 'Rejected') {
      setSearchParams({ status: 'rejected' });
    } else {
      setSearchParams({});
    }
  };

  const getWordCount = (str: string) => {
    const trimmed = str.trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  };

  const resetAddForm = () => {
    setNewBrandName('');
    setNewBrandDescription('');
    setSelectedCategory(categories[0] || 'Skincare & Beauty');
    setIsAddingNewCategory(false);
    setNewCategoryName('');
    setLogoMode('upload');
    setLogoPreview('');
    setLogoUrlInput('');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      addToast({
        title: 'Unsupported File Format',
        type: 'warning'
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setLogoPreview(result);
    };
    reader.readAsDataURL(file);
  };

  const handleApplyLogoUrl = () => {
    if (logoUrlInput.trim()) {
      setLogoPreview(logoUrlInput.trim());
    }
  };

  const handleSaveBrand = (submitForReview: boolean) => {
    if (!newBrandName.trim()) {
      addToast({
        title: 'Brand Name is Required',
        type: 'warning'
      });
      return;
    }

    if (getWordCount(newBrandDescription) > 25) {
      addToast({
        title: 'Description Too Long',
        description: 'Brand description cannot exceed 25 words.',
        type: 'warning'
      });
      return;
    }

    let finalCategory = selectedCategory;
    if (isAddingNewCategory) {
      if (!newCategoryName.trim()) {
        addToast({
          title: 'New Category Name is Required',
          type: 'warning'
        });
        return;
      }
      addCategory(newCategoryName.trim());
      finalCategory = newCategoryName.trim();
    }

    const initials = newBrandName.trim().slice(0, 2).toUpperCase();

    addBrand({
      name: newBrandName.trim(),
      description: newBrandDescription.trim(),
      category: finalCategory,
      logoUrl: logoPreview || undefined,
      logoText: initials,
      logoBg,
      logoTextColor
    }, submitForReview);

    setIsAddModalOpen(false);
    resetAddForm();
    if (submitForReview) {
      setActiveTab('In Review');
    }
  };

  return (
    <div className="space-y-5">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-neutral-900">Content Management</h1>
        </div>

        <Button size="sm" onClick={() => setIsAddModalOpen(true)} className="gap-1.5 cursor-pointer">
          <RiAddLine className="w-4 h-4" />
          <span>Add Brand</span>
        </Button>
      </div>

      {/* Filter Tabs: Published & In Review & Rejected */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-1 bg-neutral-100 p-1 rounded-lg text-xs overflow-x-auto">
          <button
            type="button"
            onClick={() => handleTabChange('Published')}
            className={`px-3 py-1.5 rounded-md font-medium transition cursor-pointer ${
              activeTab === 'Published'
                ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            Published ({publishedCount})
          </button>
          
          <button
            type="button"
            onClick={() => handleTabChange('In Review')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition cursor-pointer ${
              activeTab === 'In Review'
                ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <span>In Review</span>
            {totalInReviewCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-neutral-950 border-0 leading-none">
                {totalInReviewCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleTabChange('Rejected')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition cursor-pointer ${
              activeTab === 'Rejected'
                ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <span>Rejected</span>
            <span className="text-neutral-400">
              ({totalRejectedCount})
            </span>
          </button>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-64">
          <RiSearchLine className="w-3.5 h-3.5 text-neutral-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <Input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search brand or sync handle..."
            className="pl-8 h-8 text-xs"
          />
        </div>
      </div>

      {/* Brand Table */}
      {filteredBrands.length === 0 ? (
        <Card className="p-8 text-center">
          <RiBuilding4Line className="w-8 h-8 text-neutral-300 mx-auto mb-2" />
          <h3 className="text-xs font-semibold text-neutral-800">
            {activeTab === 'In Review' 
              ? 'No brands or references pending review' 
              : activeTab === 'Rejected'
              ? 'No rejected brands or references found'
              : 'No published brands found'}
          </h3>
        </Card>
      ) : (
        <Card className="overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[24%]">Brand</TableHead>
                <TableHead className="w-[15%]">Category</TableHead>
                <TableHead className="w-[15%]">Requestor</TableHead>
                <TableHead className="w-[12%]">Status</TableHead>
                <TableHead className="w-[16%]">References</TableHead>
                <TableHead className="w-[12%]">Sync</TableHead>
                <TableHead className="w-[6%] text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBrands.map((brand) => {
                const counts = brandRefCounts[brand.id || brand.name] || { total: 0, grid: 0, vertical: 0, pending: 0 };

                return (
                  <TableRow key={brand.id || brand.name}>
                    {/* Brand Logo & Name */}
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <div
                          className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full p-1.5 shadow-2xs border border-neutral-100"
                          style={{
                            backgroundColor: brand.logoBg || '#0F172A',
                            color: brand.logoTextColor || '#FFFFFF'
                          }}
                        >
                          {brand.logoUrl ? (
                            <img
                              src={brand.logoUrl}
                              alt={brand.name}
                              className="h-full w-full object-contain"
                              onError={(e) => {
                                (e.target as HTMLElement).style.display = 'none';
                              }}
                            />
                          ) : (
                            <span className="text-[10px] font-bold">
                              {brand.logoText || brand.name.slice(0, 2).toUpperCase()}
                            </span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <Link 
                            to={`/internal/brands/${brand.id || brand.name}`}
                            className="font-semibold text-neutral-900 hover:text-neutral-700 truncate block text-xs"
                          >
                            {brand.name}
                          </Link>
                        </div>
                      </div>
                    </TableCell>

                    {/* Category */}
                    <TableCell>
                      <Badge variant="outline" className="text-[10px] font-normal">
                        {brand.category}
                      </Badge>
                    </TableCell>

                    {/* Requestor */}
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-xs font-medium text-neutral-800 truncate">
                          {brand.submittedBy ? brand.submittedBy.replace(/\s*\(Admin\)/, '').replace(/\s*\(Contributor\)/, '').replace(/\s*\(Curator\)/, '').replace(/\s*\(Super Admin\)/, '') : 'David Miller'}
                        </span>
                        <span className="text-[10px] text-neutral-400 truncate">
                          {brand.submittedBy?.includes('Super Admin') ? 'Super Admin' : 'Contributor'}
                        </span>
                      </div>
                    </TableCell>

                    {/* Status Brand (Clean badge only, no description) */}
                    <TableCell>
                      {brand.status === 'Disetujui' ? (
                        <Badge variant="success">Published</Badge>
                      ) : brand.status === 'Menunggu Review' ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-amber-500 text-neutral-950 border-0">
                          In Review
                        </span>
                      ) : brand.status === 'Ditolak' ? (
                        <Badge variant="destructive">Rejected</Badge>
                      ) : (
                        <Badge variant="secondary">Draft</Badge>
                      )}
                    </TableCell>

                    {/* References & Pending/Rejected Badge */}
                    <TableCell>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-semibold text-xs text-neutral-900">
                          {counts.total} {counts.total === 1 ? 'Reference' : 'References'}
                        </span>
                        {counts.pending > 0 && activeTab !== 'Rejected' && (
                          <span className="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-amber-500 text-neutral-950 border-0 leading-none">
                            {counts.pending} Needs Review
                          </span>
                        )}
                        {counts.rejected > 0 && activeTab === 'Rejected' && (
                          <span className="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-rose-100 text-rose-700 border-0 leading-none">
                            {counts.rejected} Rejected
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-neutral-400 mt-0.5">
                        {counts.grid} Grid • {counts.vertical} Story
                      </div>
                    </TableCell>

                    {/* Sync Column Header 'SYNC' */}
                    <TableCell>
                      {brand.instagramAccount ? (
                        <div className="flex items-center gap-1.5 text-xs text-neutral-700">
                          <RiInstagramLine className="w-3.5 h-3.5 text-pink-600 shrink-0" />
                          <span className="font-medium truncate">@{brand.instagramAccount.username}</span>
                        </div>
                      ) : (
                        <span className="text-neutral-400 text-[11px]">—</span>
                      )}
                    </TableCell>

                    {/* Action (Detail only, approvals handled inside brand detail page) */}
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" asChild className="h-7 px-2 text-xs">
                        <Link to={`/internal/brands/${brand.id || brand.name}`}>
                          <span>Detail</span>
                          <RiArrowRightSLine className="w-3.5 h-3.5 text-neutral-400 ml-0.5" />
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* Add Brand Modal */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent className="max-w-md w-full" onClose={() => { setIsAddModalOpen(false); resetAddForm(); }}>
          <DialogHeader>
            <DialogTitle className="text-sm font-bold text-neutral-900">Add New Brand</DialogTitle>
          </DialogHeader>

          <div className="py-2 space-y-4">
            {/* Brand Logo */}
            <div className="space-y-2">
              <label className="block text-xs font-medium text-neutral-700">Brand Logo</label>
              
              <div className="flex items-center gap-3 p-3 rounded-lg bg-neutral-50 border border-neutral-200">
                <div className="relative shrink-0">
                  <div 
                    className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center font-bold text-xs border border-neutral-200 p-1.5 bg-white shadow-xs"
                    style={{ backgroundColor: logoBg, color: logoTextColor }}
                  >
                    {logoPreview ? (
                      <img
                        src={logoPreview}
                        alt="Logo Preview"
                        className="w-full h-full object-contain"
                      />
                    ) : newBrandName.trim() ? (
                      newBrandName.trim().slice(0, 2).toUpperCase()
                    ) : (
                      <RiBuilding4Line className="w-5 h-5 opacity-60" />
                    )}
                  </div>
                </div>

                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-1.5">
                    <Button
                      type="button"
                      variant={logoMode === 'upload' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setLogoMode('upload')}
                      className="h-6 text-[11px] px-2.5"
                    >
                      Upload File
                    </Button>
                    <Button
                      type="button"
                      variant={logoMode === 'url' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setLogoMode('url')}
                      className="h-6 text-[11px] px-2.5"
                    >
                      Image URL
                    </Button>
                  </div>

                  {logoMode === 'upload' ? (
                    <label className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-dashed border-neutral-300 hover:border-neutral-400 bg-white cursor-pointer text-xs text-neutral-600 transition">
                      <RiUploadCloudLine className="w-3.5 h-3.5 text-neutral-400" />
                      <span>Choose image file</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </label>
                  ) : (
                    <div className="flex gap-1.5">
                      <Input
                        type="url"
                        value={logoUrlInput}
                        onChange={(e) => setLogoUrlInput(e.target.value)}
                        placeholder="https://..."
                        className="h-7 text-xs"
                      />
                      <Button type="button" size="sm" onClick={handleApplyLogoUrl} className="h-7 text-xs shrink-0">
                        Apply
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Brand Name */}
            <div className="space-y-1">
              <label className="block text-xs font-medium text-neutral-700">Brand Name *</label>
              <Input
                type="text"
                value={newBrandName}
                onChange={(e) => setNewBrandName(e.target.value)}
                placeholder="e.g. Acme Studio, Fore Coffee"
                className="h-8 text-xs"
              />
            </div>

            {/* Brand Description (max 25 words) */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-medium text-neutral-700">Brand Description</label>
                <span className={`text-[10px] ${
                  getWordCount(newBrandDescription) > 25 ? 'text-rose-500 font-bold' : 'text-neutral-400'
                }`}>
                  {getWordCount(newBrandDescription)} / 25 words
                </span>
              </div>
              <textarea
                rows={2}
                value={newBrandDescription}
                onChange={(e) => setNewBrandDescription(e.target.value)}
                placeholder="Short description of the brand (max 25 words)..."
                className={`w-full px-3 py-2 text-xs rounded-lg border bg-white text-neutral-900 focus:outline-none focus:ring-1 resize-none ${
                  getWordCount(newBrandDescription) > 25
                    ? 'border-rose-400 focus:ring-rose-400'
                    : 'border-neutral-200 focus:ring-neutral-400'
                }`}
              />
              {getWordCount(newBrandDescription) > 25 && (
                <p className="text-[10px] text-rose-500">Brand description exceeds maximum limit of 25 words.</p>
              )}
            </div>

            {/* Category */}
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-neutral-700">Category *</label>
              {!isAddingNewCategory ? (
                <div className="space-y-1.5">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full h-8 px-2.5 rounded-lg border border-neutral-200 bg-white text-xs text-neutral-800 font-medium focus:outline-none focus:ring-1 focus:ring-neutral-400"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsAddingNewCategory(true)}
                    className="h-6 px-1 text-[11px] text-neutral-600 hover:text-neutral-900 gap-1"
                  >
                    <RiAddLine className="w-3 h-3" />
                    <span>Add New Category</span>
                  </Button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Input
                    type="text"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    placeholder="New category name..."
                    className="h-8 text-xs"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setIsAddingNewCategory(false)}
                    className="h-8 text-xs"
                  >
                    Cancel
                  </Button>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="pt-3 border-t border-neutral-100 flex items-center justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => { setIsAddModalOpen(false); resetAddForm(); }}
                className="h-8 text-xs"
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleSaveBrand(false)}
                className="h-8 text-xs"
              >
                Save Draft
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={() => handleSaveBrand(true)}
                className="h-8 text-xs gap-1.5"
              >
                <RiCheckLine className="w-3.5 h-3.5" />
                <span>Submit for Review</span>
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

    </div>
  );
};