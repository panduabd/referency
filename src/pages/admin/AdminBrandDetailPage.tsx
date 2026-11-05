import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { ReferenceItem, BrandStatus } from '../../types';
import { InstagramScrapeModal } from '../../components/admin/InstagramScrapeModal';
import { generateMockInstagramPosts } from '../../lib/adminMockData';
import { Card, CardHeader, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { 
  Table, 
  TableHeader, 
  TableBody, 
  TableHead, 
  TableRow, 
  TableCell 
} from '../../components/ui/table';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter 
} from '../../components/ui/dialog';
import { 
  RiArrowLeftLine, 
  RiBuilding4Line, 
  RiInstagramLine, 
  RiAddLine, 
  RiRefreshLine, 
  RiCheckLine, 
  RiCloseLine, 
  RiAlertLine, 
  RiArrowRightUpLine,
  RiSettings3Line,
  RiUploadCloudLine,
  RiEyeLine,
  RiLinkUnlinkM,
  RiCalendarCheckLine,
  RiFullscreenLine,
  RiDeleteBinLine,
  RiImageLine,
  RiArrowDownSLine,
  RiArrowUpSLine,
  RiCheckboxLine
} from '@remixicon/react';

interface ManualUploadCardItem {
  id: string;
  image: string;
  name: string;
  format: 'Grid' | 'Vertical';
  caption: string;
  sourceUrl: string;
}

export const AdminBrandDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { 
    adminBrands: brands, 
    adminReferences: references, 
    adminSession, 
    reviewBrand, 
    reviewReference, 
    batchReviewReferences,
    submitBrandForReview, 
    updateBrand, 
    updateBrandResyncSetting,
    connectInstagramAccount,
    addManualReference,
    submitScrapedReferences,
    addToast,
    adminCategories: categories
  } = useAppStore();

  const brand = brands.find(b => b.id === id || b.name.toLowerCase() === id?.toLowerCase());
  const isSuperAdmin = adminSession?.role === 'Super Admin';

  // Settings Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editName, setEditName] = useState(brand?.name || '');
  const [editCategory, setEditCategory] = useState(brand?.category || '');
  const [editDescription, setEditDescription] = useState(brand?.description || '');
  const [newIgUsername, setNewIgUsername] = useState('');
  const [newIgAutoResync, setNewIgAutoResync] = useState(true);

  React.useEffect(() => {
    if (brand) {
      setEditName(brand.name);
      setEditCategory(brand.category);
      setEditDescription(brand.description || '');
    }
  }, [brand, isEditModalOpen]);

  // Instagram Scrape Modal State
  const [isScraping, setIsScraping] = useState(false);
  const [scrapedPosts, setScrapedPosts] = useState<ReferenceItem[]>([]);
  const [isScrapeModalOpen, setIsScrapeModalOpen] = useState(false);
  const [scrapeHandle, setScrapeHandle] = useState('');
  const [inlineIgInput, setInlineIgInput] = useState('');

  // Add Reference Modal State ('choice' | 'sync' | 'manual')
  const [isAddRefModalOpen, setIsAddRefModalOpen] = useState(false);
  const [addRefView, setAddRefView] = useState<'choice' | 'sync' | 'manual'>('choice');

  // Manual Upload Modal Form State (Supports multi-image drag & drop + per-card fields)
  const [manualFormat, setManualFormat] = useState<'Grid' | 'Vertical'>('Grid');
  const [manualImageMode, setManualImageMode] = useState<'upload' | 'url'>('upload');
  const [manualItems, setManualItems] = useState<ManualUploadCardItem[]>([]);
  const [manualImageUrlInput, setManualImageUrlInput] = useState('');
  const [isDraggingFiles, setIsDraggingFiles] = useState(false);
  const [fullscreenManualImage, setFullscreenManualImage] = useState<{ url: string; name: string } | null>(null);
  const [expandedManualItemId, setExpandedManualItemId] = useState<string | null>(null);

  // Reference filter: In Review vs Published vs Rejected
  const [refFilterTab, setRefFilterTab] = useState<'In Review' | 'Published' | 'Rejected'>('In Review');
  const [selectedFormat, setSelectedFormat] = useState<'Grid' | 'Vertical'>('Grid');

  React.useEffect(() => {
    setSelectedFormat('Grid');
  }, [id]);
  
  // Reference Inspector Modal
  const [previewItem, setPreviewItem] = useState<ReferenceItem | null>(null);
  
  // Brand rejection dialog
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [rejectionNote, setRejectionNote] = useState('');

  // Single Reference rejection dialog
  const [rejectingRef, setRejectingRef] = useState<ReferenceItem | null>(null);
  const [refRejectNote, setRefRejectNote] = useState('');

  // Checkbox selection for reference items
  const [selectedRefIds, setSelectedRefIds] = useState<string[]>([]);
  const [isSelectMode, setIsSelectMode] = useState(false);
  const [isBatchRejectModalOpen, setIsBatchRejectModalOpen] = useState(false);
  const [batchRejectNote, setBatchRejectNote] = useState('');

  if (!brand) {
    return (
      <Card className="max-w-md mx-auto my-12 p-8 text-center">
        <RiBuilding4Line className="w-8 h-8 text-neutral-300 mx-auto mb-2" />
        <h2 className="text-sm font-bold text-neutral-900">Brand Not Found</h2>
        <p className="text-xs text-neutral-500 mt-1 mb-4">
          Brand with identifier "{id}" was not found.
        </p>
        <Button asChild size="sm">
          <Link to="/internal/brands">Back to Content Management</Link>
        </Button>
      </Card>
    );
  }

  // Get brand references
  const brandRefs = references.filter(
    r => r.brandId === brand.id || r.brand.name.toLowerCase() === brand.name.toLowerCase()
  );

  const isRefVertical = (r: ReferenceItem) => 
    r.contentType === 'Vertical' || r.format === 'Story' || r.format === 'Reel / Motion';

  const gridRefs = brandRefs.filter(r => !isRefVertical(r));
  const vertRefs = brandRefs.filter(r => isRefVertical(r));

  const isRefApproved = (r: ReferenceItem) => r.status === 'Disetujui' || r.status === 'approved';
  const isRefRejected = (r: ReferenceItem) => r.status === 'Ditolak' || r.status === 'rejected';
  const isRefInReview = (r: ReferenceItem) => !isRefApproved(r) && !isRefRejected(r);

  const publishedRefs = brandRefs.filter(isRefApproved);
  const inReviewRefs = brandRefs.filter(isRefInReview);
  const rejectedRefs = brandRefs.filter(isRefRejected);

  const gridInReview = gridRefs.filter(isRefInReview);
  const gridPublished = gridRefs.filter(isRefApproved);
  const gridRejected = gridRefs.filter(isRefRejected);

  const vertInReview = vertRefs.filter(isRefInReview);
  const vertPublished = vertRefs.filter(isRefApproved);
  const vertRejected = vertRefs.filter(isRefRejected);

  // Filtered references strictly by active tab and selected format (Default: Grid Posts)
  const filteredRefs =
    refFilterTab === 'In Review'
      ? selectedFormat === 'Grid'
        ? gridInReview
        : vertInReview
      : refFilterTab === 'Published'
      ? selectedFormat === 'Grid'
        ? gridPublished
        : vertPublished
      : selectedFormat === 'Grid'
      ? gridRejected
      : vertRejected;

  const currentGridCount =
    refFilterTab === 'In Review'
      ? gridInReview.length
      : refFilterTab === 'Published'
      ? gridPublished.length
      : gridRejected.length;

  const currentVertCount =
    refFilterTab === 'In Review'
      ? vertInReview.length
      : refFilterTab === 'Published'
      ? vertPublished.length
      : vertRejected.length;

  const isApproved = brand.status === 'Disetujui';
  const isPending = brand.status === 'Menunggu Review';
  const isDraft = brand.status === 'Draft';
  const isRejected = brand.status === 'Ditolak';

  const handleApproveCurrentRef = () => {
    if (!previewItem) return;
    reviewReference(previewItem.id, 'Disetujui');
    setPreviewItem(null);
  };

  // Selection helpers for batch actions
  const selectableRefs = filteredRefs.filter(isRefInReview);
  const allSelected = selectableRefs.length > 0 && selectableRefs.every(r => selectedRefIds.includes(r.id));

  const handleToggleSelectAll = () => {
    if (allSelected) {
      setSelectedRefIds([]);
    } else {
      setSelectedRefIds(selectableRefs.map(r => r.id));
    }
  };

  const handleToggleSelectItem = (refId: string) => {
    setSelectedRefIds(prev =>
      prev.includes(refId) ? prev.filter(id => id !== refId) : [...prev, refId]
    );
  };

  const handleApproveSelected = () => {
    if (selectedRefIds.length === 0) return;
    batchReviewReferences(selectedRefIds, 'Disetujui');
    setSelectedRefIds([]);
    setIsSelectMode(false);
  };

  const handleRejectSelected = (reason?: string) => {
    if (selectedRefIds.length === 0) return;
    batchReviewReferences(selectedRefIds, 'Ditolak', reason || 'Rejected by admin');
    setSelectedRefIds([]);
    setIsSelectMode(false);
    setIsBatchRejectModalOpen(false);
    setBatchRejectNote('');
  };

  const handleSaveEdit = () => {
    if (!brand.id) return;
    const words = editDescription.trim() ? editDescription.trim().split(/\s+/).length : 0;
    if (words > 25) {
      addToast({
        title: 'Description Too Long',
        description: 'Brand description cannot exceed 25 words.',
        type: 'warning'
      });
      return;
    }
    updateBrand(brand.id, {
      name: editName.trim() || brand.name,
      category: editCategory || brand.category,
      description: editDescription.trim()
    });
    setIsEditModalOpen(false);
  };

  const handleDisconnectSync = () => {
    if (!brand.id) return;
    updateBrand(brand.id, { instagramAccount: undefined });
    addToast({
      title: 'Instagram Disconnected',
      description: `Instagram sync has been unlinked from ${brand.name}.`,
      type: 'info'
    });
  };

  const handleConnectInstagramInSettings = () => {
    if (!brand.id || !newIgUsername.trim()) {
      addToast({
        title: 'Instagram Username Required',
        type: 'warning'
      });
      return;
    }
    const cleanHandle = newIgUsername.trim().replace(/^@/, '');
    connectInstagramAccount(brand.id, cleanHandle, newIgAutoResync);
    setNewIgUsername('');
  };

  const handleStartScrape = (customHandle?: string) => {
    if (!brand) return;
    const targetHandle = (customHandle || brand.instagramAccount?.username || inlineIgInput).trim().replace(/^@/, '');
    if (!targetHandle) {
      addToast({
        title: 'Instagram Handle Required',
        description: 'Please provide an Instagram handle to sync.',
        type: 'warning'
      });
      return;
    }

    setIsScraping(true);
    setScrapeHandle(targetHandle);

    setTimeout(() => {
      const posts = generateMockInstagramPosts(brand, targetHandle, 6);
      setScrapedPosts(posts);
      setIsScraping(false);
      setIsAddRefModalOpen(false);
      setAddRefView('choice');
      setIsScrapeModalOpen(true);
    }, 650);
  };

  const handleSubmitScrapedForReview = (selectedItems: ReferenceItem[]) => {
    if (!brand?.id || selectedItems.length === 0) return;
    submitScrapedReferences(brand.id, selectedItems, scrapeHandle);
    setRefFilterTab('In Review');
    setIsScrapeModalOpen(false);
  };

  const processUploadedFiles = (fileList: FileList | File[]) => {
    const files = Array.from(fileList);
    if (files.length === 0) return;

    const validFiles = files.filter((file) => file.type.startsWith('image/'));
    if (validFiles.length === 0) {
      addToast({
        title: 'Unsupported File Format',
        description: 'Please upload valid image files (JPG, PNG, WebP).',
        type: 'warning'
      });
      return;
    }

    if (validFiles.length < files.length) {
      addToast({
        title: 'Some files skipped',
        description: 'Only image files were added to the upload queue.',
        type: 'info'
      });
    }

    Promise.all(
      validFiles.map(
        (file, idx) =>
          new Promise<ManualUploadCardItem>((resolve) => {
            const reader = new FileReader();
            reader.onload = (event) => {
              resolve({
                id: `upload-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
                image: (event.target?.result as string) || '',
                name: file.name,
                format: manualFormat,
                caption: '',
                sourceUrl: ''
              });
            };
            reader.readAsDataURL(file);
          })
      )
    ).then((newCards) => {
      const valid = newCards.filter((c) => Boolean(c.image));
      setManualItems((prev) => {
        const next = [...prev, ...valid];
        return next;
      });
      if (valid.length > 0) {
        setExpandedManualItemId(valid[0].id);
      }
    });
  };

  const handleManualFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processUploadedFiles(e.target.files);
      e.target.value = '';
    }
  };

  const handleManualDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingFiles(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processUploadedFiles(e.dataTransfer.files);
    }
  };

  const handleApplyManualUrl = () => {
    const trimmed = manualImageUrlInput.trim();
    if (!trimmed) return;
    const newItem: ManualUploadCardItem = {
      id: `url-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      image: trimmed,
      name: `Image URL #${manualItems.length + 1}`,
      format: manualFormat,
      caption: '',
      sourceUrl: ''
    };
    setManualItems((prev) => [...prev, newItem]);
    setExpandedManualItemId(newItem.id);
    setManualImageUrlInput('');
  };

  const updateManualItem = (itemId: string, updates: Partial<ManualUploadCardItem>) => {
    setManualItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, ...updates } : item))
    );
  };

  const removeManualItem = (itemId: string) => {
    setManualItems((prev) => prev.filter((item) => item.id !== itemId));
    setExpandedManualItemId((prev) => (prev === itemId ? null : prev));
  };

  const handleManualFormatChange = (nextFormat: 'Grid' | 'Vertical') => {
    setManualFormat(nextFormat);
    setManualItems((prev) => prev.map((item) => ({ ...item, format: nextFormat })));
  };

  const resetManualForm = () => {
    setManualFormat('Grid');
    setManualImageMode('upload');
    setManualItems([]);
    setManualImageUrlInput('');
    setIsDraggingFiles(false);
    setFullscreenManualImage(null);
    setExpandedManualItemId(null);
  };

  const handleManualUploadSubmit = () => {
    if (!brand.id) return;
    if (manualItems.length === 0) {
      addToast({
        title: 'Reference Image Required',
        description: 'Please upload at least one image or provide an image URL.',
        type: 'warning'
      });
      return;
    }

    manualItems.forEach((item, idx) => {
      const defaultCaption = `${brand.name} ${item.format === 'Vertical' ? 'Vertical Story' : 'Grid Post'} #${idx + 1}`;
      addManualReference({
        brandId: brand.id!,
        title: item.caption.trim() || defaultCaption,
        image: item.image,
        contentType: item.format,
        format: item.format === 'Vertical' ? 'Story' : 'Single Post',
        sourceUrl: item.sourceUrl.trim() || undefined,
        submitForReview: true,
        silent: true
      });
    });

    addToast({
      title: 'Submitted for Review',
      description: `${manualItems.length} reference(s) submitted for Super Admin review.`,
      type: 'success'
    });

    setRefFilterTab('In Review');
    setSelectedFormat(manualItems[0]?.format || manualFormat);
    resetManualForm();
    setIsAddRefModalOpen(false);
    setAddRefView('choice');
  };

  const getStatusBadge = (status: BrandStatus) => {
    switch (status) {
      case 'Disetujui':
        return <Badge variant="success">Published</Badge>;
      case 'Menunggu Review':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-amber-500 text-neutral-950 border-0">
            In Review
          </span>
        );
      case 'Ditolak':
        return <Badge variant="destructive">Rejected</Badge>;
      default:
        return <Badge variant="secondary">Draft</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Breadcrumb */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="sm" asChild className="h-8 px-2 text-xs text-neutral-600">
          <Link to="/internal/brands" className="gap-1.5">
            <RiArrowLeftLine className="w-4 h-4" />
            <span>Back to Content Management</span>
          </Link>
        </Button>
        <span className="text-[11px] text-neutral-400 font-mono">ID: {brand.id}</span>
      </div>

      {/* Brand Header Card */}
      <Card className="overflow-hidden">
        
        {/* Dynamic Contextual Action Banner for Super Admin if Brand is Pending Review */}
        {isPending && isSuperAdmin && (
          <div className="bg-amber-500/10 border-b border-amber-500/20 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <span className={`w-2.5 h-2.5 rounded-full mt-1 shrink-0 ${inReviewRefs.length > 0 ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`} />
              <div>
                <span className="text-xs font-semibold text-neutral-900 block">
                  {inReviewRefs.length > 0 
                    ? `Brand Review Pending: ${inReviewRefs.length} reference request(s) must be approved first.`
                    : 'All reference requests approved! You can now approve and publish this brand.'}
                </span>
                <span className="text-[11px] text-neutral-500">
                  {inReviewRefs.length > 0
                    ? `Review flow: Super Admin must acc references (${gridInReview.length} Grid, ${vertInReview.length} Vertical) below before publishing brand.`
                    : 'Click "Approve & Publish Brand" below to change status to Published.'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {inReviewRefs.length > 0 ? (
                <Button
                  size="sm"
                  disabled
                  className="gap-1.5 text-xs h-8 bg-neutral-200 text-neutral-400 cursor-not-allowed border-0 shadow-none font-medium"
                  title="Approve all references below first before publishing this brand"
                >
                  <RiCheckLine className="w-3.5 h-3.5" />
                  <span>Approve References First ({inReviewRefs.length})</span>
                </Button>
              ) : (
                <Button
                  size="sm"
                  onClick={() => brand.id && reviewBrand(brand.id, 'Disetujui')}
                  className="gap-1.5 text-xs h-8 bg-emerald-600 hover:bg-emerald-700 text-white font-medium shadow-xs"
                >
                  <RiCheckLine className="w-3.5 h-3.5" />
                  <span>Approve & Publish Brand</span>
                </Button>
              )}

              <Button
                size="sm"
                variant="outline"
                onClick={() => setIsRejectModalOpen(true)}
                className="gap-1.5 text-xs h-8 text-rose-600 border-rose-200 hover:bg-rose-50 hover:text-rose-700"
              >
                <RiCloseLine className="w-3.5 h-3.5" />
                <span>Reject Brand</span>
              </Button>
            </div>
          </div>
        )}

        {/* Brand Rejection Banner if Rejected */}
        {isRejected && (
          <div className="bg-rose-50 border-b border-rose-200 px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2">
              <RiAlertLine className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div className="text-xs text-rose-900">
                <span className="font-semibold">Brand Rejected: </span>
                <span>"{brand.reviewNote || 'Revisions required for brand assets or identity.'}"</span>
              </div>
            </div>
            <Button
              size="sm"
              onClick={() => brand.id && submitBrandForReview(brand.id)}
              className="gap-1.5 text-xs h-7.5 shrink-0"
            >
              <RiRefreshLine className="w-3.5 h-3.5" />
              <span>Resubmit for Review</span>
            </Button>
          </div>
        )}

        {/* Brand Draft Banner if Draft */}
        {isDraft && (
          <div className="bg-neutral-50 border-b border-neutral-200 px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs text-neutral-600">
              <span className="font-semibold">Brand Draft: </span>
              <span>This brand is not yet submitted for Super Admin review.</span>
            </div>
            <Button
              size="sm"
              onClick={() => brand.id && submitBrandForReview(brand.id)}
              className="gap-1.5 text-xs h-7.5 shrink-0"
            >
              <RiCheckLine className="w-3.5 h-3.5" />
              <span>Submit for Review</span>
            </Button>
          </div>
        )}

        <CardContent className="p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            
            {/* Logo & Meta */}
            <div className="flex items-start gap-4">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full p-2.5 shadow-2xs border border-neutral-100 mt-0.5"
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
                  <span className="font-bold text-base">
                    {brand.logoText || brand.name.slice(0, 2).toUpperCase()}
                  </span>
                )}
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h1 className="text-xl font-bold tracking-tight text-neutral-900">
                    {brand.name}
                  </h1>
                  {getStatusBadge(brand.status || 'Draft')}
                </div>

                {brand.description && (
                  <p className="text-xs text-neutral-600 line-clamp-2 max-w-2xl pt-0.5">
                    {brand.description}
                  </p>
                )}

                <div className="flex items-center gap-2 text-xs text-neutral-500 flex-wrap pt-0.5">
                  <Badge variant="outline" className="text-[10px] font-normal">
                    {brand.category}
                  </Badge>

                  {brand.instagramAccount ? (
                    <>
                      <div className="flex items-center gap-1 text-neutral-700 font-medium">
                        <RiInstagramLine className="w-3.5 h-3.5 text-pink-600" />
                        <span>@{brand.instagramAccount.username}</span>
                      </div>
                      <Badge
                        variant="secondary"
                        className="text-[10px] font-medium text-neutral-600"
                      >
                        Monthly Resync: {brand.instagramAccount.autoResyncEnabled ? 'Active' : 'Off'}
                      </Badge>
                    </>
                  ) : (
                    <Badge variant="secondary" className="text-[10px] font-normal text-neutral-500">
                      Monthly Resync: Off
                    </Badge>
                  )}

                  {!isApproved && (
                    <span className="text-neutral-400">
                      • Requestor: {brand.submittedBy ? brand.submittedBy.replace(/\s*\(Admin\)/, '').replace(/\s*\(Contributor\)/, '').replace(/\s*\(Curator\)/, '').replace(/\s*\(Super Admin\)/, '') : 'David Miller'}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Contextual Action Buttons in Header */}
            <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
              {/* Only show Add Reference if Brand is Approved/Published */}
              {isApproved && (
                <Button 
                  size="sm" 
                  onClick={() => {
                    setAddRefView('choice');
                    setIsAddRefModalOpen(true);
                  }}
                  className="gap-1.5 text-xs h-8"
                >
                  <RiAddLine className="w-4 h-4" />
                  <span>Add Reference</span>
                </Button>
              )}

              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setEditName(brand.name);
                  setEditCategory(brand.category);
                  setIsEditModalOpen(true);
                }}
                className="gap-1.5 text-xs h-8 text-neutral-700"
              >
                <RiSettings3Line className="w-3.5 h-3.5 text-neutral-500" />
                <span>Settings</span>
              </Button>
            </div>

          </div>
        </CardContent>
      </Card>

      {/* Brand References Section */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-neutral-100">
          
          {/* Reference Status Tabs & Format Filter */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-1 bg-neutral-100 p-0.5 rounded-lg text-xs">
              <button
                type="button"
                onClick={() => {
                  setRefFilterTab('In Review');
                  setSelectedRefIds([]);
                  setIsSelectMode(false);
                }}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md font-medium transition cursor-pointer ${
                  refFilterTab === 'In Review'
                    ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                <span>In Review</span>
                {inReviewRefs.length > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-neutral-950 border-0 leading-none">
                    {inReviewRefs.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setRefFilterTab('Published');
                  setSelectedRefIds([]);
                  setIsSelectMode(false);
                }}
                className={`px-3 py-1 rounded-md font-medium transition cursor-pointer ${
                  refFilterTab === 'Published'
                    ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                Published ({publishedRefs.length})
              </button>

              <button
                type="button"
                onClick={() => {
                  setRefFilterTab('Rejected');
                  setSelectedRefIds([]);
                  setIsSelectMode(false);
                }}
                className={`px-3 py-1 rounded-md font-medium transition cursor-pointer ${
                  refFilterTab === 'Rejected'
                    ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                Rejected ({rejectedRefs.length})
              </button>
            </div>

            {/* Format Toggle: Grid Posts & Vertical Stories (Default: Grid Posts) */}
            <div className="flex items-center gap-1 bg-neutral-100 p-0.5 rounded-md text-xs">
              <button
                type="button"
                onClick={() => {
                  setSelectedFormat('Grid');
                  setSelectedRefIds([]);
                  setIsSelectMode(false);
                }}
                className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-medium transition cursor-pointer ${
                  selectedFormat === 'Grid' 
                    ? 'bg-white text-neutral-900 shadow-xs font-semibold' 
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                <span>Grid Posts</span>
                <span className="text-[10px] text-neutral-400">
                  ({currentGridCount})
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedFormat('Vertical');
                  setSelectedRefIds([]);
                  setIsSelectMode(false);
                }}
                className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-medium transition cursor-pointer ${
                  selectedFormat === 'Vertical' 
                    ? 'bg-white text-neutral-900 shadow-xs font-semibold' 
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                <span>Vertical Stories</span>
                <span className="text-[10px] text-neutral-400">
                  ({currentVertCount})
                </span>
              </button>
            </div>
          </div>

          {/* Action buttons for Selected References (Show / Hide Checkbox controls) */}
          {isSuperAdmin && refFilterTab === 'In Review' && filteredRefs.length > 0 && !isSelectMode && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsSelectMode(true)}
              className="gap-1.5 text-xs h-7.5 text-neutral-700 font-medium"
            >
              <RiCheckboxLine className="w-3.5 h-3.5 text-neutral-500" />
              <span>Select</span>
            </Button>
          )}

          {isSuperAdmin && refFilterTab === 'In Review' && isSelectMode && (
            <div className="flex items-center gap-2 flex-wrap">
              {selectedRefIds.length > 0 && (
                <>
                  <Button
                    size="sm"
                    onClick={handleApproveSelected}
                    className="gap-1.5 text-xs h-7.5 bg-emerald-600 hover:bg-emerald-700 text-white font-medium shadow-xs"
                  >
                    <RiCheckLine className="w-3.5 h-3.5" />
                    <span>Approve ({selectedRefIds.length})</span>
                  </Button>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setIsBatchRejectModalOpen(true);
                      setBatchRejectNote('');
                    }}
                    className="gap-1.5 text-xs h-7.5 text-rose-600 border-rose-200 hover:bg-rose-50 hover:text-rose-700 font-medium"
                  >
                    <RiCloseLine className="w-3.5 h-3.5" />
                    <span>Reject ({selectedRefIds.length})</span>
                  </Button>
                </>
              )}

              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setIsSelectMode(false);
                  setSelectedRefIds([]);
                }}
                className="h-7.5 text-xs text-neutral-500 hover:text-neutral-900 font-medium"
              >
                Cancel
              </Button>
            </div>
          )}

        </CardHeader>

        <CardContent className="p-0">
          {filteredRefs.length === 0 ? (
            <div className="py-12 text-center text-xs text-neutral-400">
              {refFilterTab === 'In Review' 
                ? `No ${selectedFormat === 'Grid' ? 'Grid Posts' : 'Vertical Stories'} pending review.` 
                : refFilterTab === 'Published'
                ? `No published ${selectedFormat === 'Grid' ? 'Grid Posts' : 'Vertical Stories'} found.`
                : `No rejected ${selectedFormat === 'Grid' ? 'Grid Posts' : 'Vertical Stories'} found.`}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  {isSuperAdmin && refFilterTab === 'In Review' && isSelectMode && (
                    <TableHead className="w-[44px] px-3 text-center">
                      <input
                        type="checkbox"
                        checked={allSelected}
                        onChange={handleToggleSelectAll}
                        className="w-4 h-4 rounded border-neutral-300 text-neutral-900 focus:ring-neutral-500 cursor-pointer accent-neutral-900"
                        title={allSelected ? 'Deselect all' : 'Select all'}
                      />
                    </TableHead>
                  )}
                  <TableHead className="w-[120px] sm:w-[140px]">Preview</TableHead>
                  <TableHead className="w-[36%]">Caption</TableHead>
                  <TableHead className="w-[13%]">Format</TableHead>
                  <TableHead className="w-[14%]">Requestor</TableHead>
                  <TableHead className="w-[11%]">Status</TableHead>
                  <TableHead className="w-[14%] text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRefs.map((ref) => {
                  const isVertical = isRefVertical(ref);
                  const isRefPending = isRefInReview(ref);
                  const isSelected = selectedRefIds.includes(ref.id);

                  return (
                    <TableRow 
                      key={ref.id} 
                      className={`hover:bg-neutral-50/70 transition ${isSelected ? 'bg-neutral-50/80' : ''}`}
                    >
                      {isSuperAdmin && refFilterTab === 'In Review' && isSelectMode && (
                        <TableCell className="w-[44px] px-3 py-3.5 align-middle text-center">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => handleToggleSelectItem(ref.id)}
                            className="w-4 h-4 rounded border-neutral-300 text-neutral-900 focus:ring-neutral-500 cursor-pointer accent-neutral-900"
                          />
                        </TableCell>
                      )}
                      {/* Large Thumbnail */}
                      <TableCell className="py-3.5 align-top">
                        <div 
                          onClick={() => setPreviewItem(ref)}
                          className={`relative overflow-hidden rounded-xl bg-neutral-100 cursor-pointer group shadow-2xs border border-neutral-200 shrink-0 ${
                            isVertical ? 'w-18 h-28 sm:w-20 sm:h-32' : 'w-20 h-20 sm:w-24 sm:h-24'
                          }`}
                        >
                          <img
                            src={ref.coverImage}
                            alt="Reference Preview"
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-200"
                          />
                          <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                            <span className="p-1 rounded-full bg-white/95 text-neutral-900 shadow-xs">
                              <RiEyeLine className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </div>
                      </TableCell>

                      {/* Caption & Details (Truncated to 2 lines) */}
                      <TableCell className="py-3.5 align-top">
                        <div className="space-y-1 pr-3">
                          <p 
                            onClick={() => setPreviewItem(ref)}
                            className="text-neutral-700 text-xs hover:text-neutral-950 cursor-pointer line-clamp-2 leading-relaxed"
                          >
                            {ref.title}
                          </p>
                          {ref.sourceUrl && (
                            <div className="flex items-center gap-2 text-[11px] text-neutral-400">
                              <a
                                href={ref.sourceUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-neutral-500 hover:text-neutral-900 hover:underline inline-flex items-center gap-0.5"
                              >
                                <span>Original Post</span>
                                <RiArrowRightUpLine className="w-3 h-3 text-neutral-400" />
                              </a>
                            </div>
                          )}
                        </div>
                      </TableCell>

                      {/* Format Badge */}
                      <TableCell className="py-3.5 align-top">
                        <Badge variant="outline" className="text-[10px] font-normal">
                          {isVertical ? 'Vertical Stories' : 'Grid Posts'}
                        </Badge>
                      </TableCell>

                      {/* Requestor Column */}
                      <TableCell className="py-3.5 align-top">
                        <div className="flex flex-col">
                          <span className="text-xs font-medium text-neutral-800 truncate">
                            {ref.submittedBy ? ref.submittedBy.replace(/\s*\(Admin\)/, '').replace(/\s*\(Contributor\)/, '').replace(/\s*\(Curator\)/, '').replace(/\s*\(Super Admin\)/, '') : 'David Miller'}
                          </span>
                          <span className="text-[10px] text-neutral-400 truncate">
                            {ref.submittedBy?.includes('Super Admin') ? 'Super Admin' : 'Contributor'}
                          </span>
                        </div>
                      </TableCell>

                      {/* Status Badge */}
                      <TableCell className="py-3.5 align-top">
                        {isRefApproved(ref) ? (
                          <Badge variant="success">Published</Badge>
                        ) : isRefRejected(ref) ? (
                          <Badge variant="destructive">Rejected</Badge>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500 text-neutral-950 border-0">
                            In Review
                          </span>
                        )}
                      </TableCell>

                      {/* Action Column */}
                      <TableCell className="py-3.5 text-right align-top">
                        <div className="flex items-center justify-end gap-1.5">
                          {isSuperAdmin && isRefPending && (
                            <>
                              <Button
                                size="sm"
                                onClick={() => reviewReference(ref.id, 'Disetujui')}
                                className="h-7 px-2.5 text-xs bg-emerald-600 hover:bg-emerald-700 text-white gap-1 font-medium shadow-2xs"
                                title="Approve Reference"
                              >
                                <RiCheckLine className="w-3.5 h-3.5" />
                                <span>Acc</span>
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setRejectingRef(ref);
                                  setRefRejectNote('');
                                }}
                                className="h-7 px-2 text-xs text-rose-600 border-rose-200 hover:bg-rose-50"
                                title="Reject Reference"
                              >
                                <RiCloseLine className="w-3.5 h-3.5" />
                              </Button>
                            </>
                          )}
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setPreviewItem(ref)}
                            className="h-7 px-2.5 text-xs text-neutral-800 hover:text-neutral-950 font-medium"
                          >
                            <span>Detail</span>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Add Reference Modal (Choice / Sync from Instagram / Manual Upload) */}
      <Dialog
        open={isAddRefModalOpen}
        onOpenChange={(open) => {
          setIsAddRefModalOpen(open);
          if (!open) {
            setAddRefView('choice');
            setFullscreenManualImage(null);
          }
        }}
      >
        <DialogContent
          onClose={() => {
            setIsAddRefModalOpen(false);
            setAddRefView('choice');
            setFullscreenManualImage(null);
          }}
          className={
            addRefView === 'manual'
              ? 'max-w-4xl w-[94vw] h-[82vh] min-h-[600px] max-h-[780px] flex flex-col justify-between overflow-hidden p-5 sm:p-6'
              : 'max-w-md'
          }
        >
          {addRefView === 'choice' && (
            <>
              <DialogHeader>
                <DialogTitle className="text-sm font-bold text-neutral-900">
                  Add References to {brand.name}
                </DialogTitle>
              </DialogHeader>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Option 1: Sync from Instagram (Opens Sync Modal View) */}
                <button
                  type="button"
                  onClick={() => setAddRefView('sync')}
                  className="p-4 rounded-xl border border-neutral-200 hover:border-pink-300 hover:bg-pink-50/20 transition flex flex-col items-center text-center group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center mb-2.5 group-hover:scale-105 transition">
                    <RiInstagramLine className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-neutral-900 block">
                    Sync from Instagram
                  </span>
                  <span className="text-[11px] text-neutral-500 mt-1 line-clamp-2">
                    Fetch latest posts and stories from the synced Instagram account.
                  </span>
                </button>

                {/* Option 2: Manual Upload (Opens Manual Upload Modal View) */}
                <button
                  type="button"
                  onClick={() => setAddRefView('manual')}
                  className="p-4 rounded-xl border border-neutral-200 hover:border-neutral-400 hover:bg-neutral-50 transition flex flex-col items-center text-center group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-neutral-100 text-neutral-700 flex items-center justify-center mb-2.5 group-hover:scale-105 transition">
                    <RiAddLine className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-neutral-900 block">
                    Manual Upload
                  </span>
                  <span className="text-[11px] text-neutral-500 mt-1 line-clamp-2">
                    Upload multiple images at once, select format, and attach captions per card.
                  </span>
                </button>
              </div>
              <DialogFooter>
                <Button variant="ghost" size="sm" onClick={() => setIsAddRefModalOpen(false)}>
                  Cancel
                </Button>
              </DialogFooter>
            </>
          )}

          {addRefView === 'sync' && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-sm font-bold text-neutral-900">
                  <RiInstagramLine className="w-4 h-4 text-pink-600" />
                  <span>Sync from Instagram</span>
                </DialogTitle>
              </DialogHeader>

              <div className="py-3 space-y-3">
                {brand.instagramAccount ? (
                  <>
                    <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center shrink-0">
                            <RiInstagramLine className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-bold text-neutral-900">
                                @{brand.instagramAccount.username}
                              </span>
                              <Badge variant="success" className="text-[10px]">
                                Synced
                              </Badge>
                            </div>
                            {brand.instagramAccount.lastSyncAt && (
                              <p className="text-[10px] text-neutral-400">
                                Last synced: {new Date(brand.instagramAccount.lastSyncAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                              </p>
                            )}
                          </div>
                        </div>

                        <Badge
                          variant="secondary"
                          className="text-[10px] font-medium text-neutral-600"
                        >
                          Monthly Resync: {brand.instagramAccount.autoResyncEnabled ? 'Active' : 'Off'}
                        </Badge>
                      </div>
                    </div>

                    <div className="p-3 rounded-lg bg-neutral-100/70 border border-neutral-200/80 flex items-center justify-between gap-2">
                      <p className="text-[11px] text-neutral-600 leading-relaxed">
                        Need to change the synced Instagram account or Monthly Re-sync schedule?
                      </p>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setIsAddRefModalOpen(false);
                          setAddRefView('choice');
                          setEditName(brand.name);
                          setEditCategory(brand.category);
                          setIsEditModalOpen(true);
                        }}
                        className="h-7 text-[11px] px-2.5 shrink-0 gap-1"
                      >
                        <RiSettings3Line className="w-3 h-3 text-neutral-500" />
                        <span>Settings</span>
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 text-left space-y-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center shrink-0">
                        <RiInstagramLine className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-neutral-900">
                          Sync Instagram {brand.name}
                        </p>
                        <p className="text-[11px] text-neutral-500">
                          Masukkan username Instagram publik untuk mengambil postingan terbaru.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-xs font-semibold">@</span>
                        <Input
                          type="text"
                          value={inlineIgInput}
                          onChange={(e) => setInlineIgInput(e.target.value)}
                          placeholder={`misal: ${brand.name.toLowerCase().replace(/\s+/g, '')}`}
                          className="pl-7 h-9 text-xs"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleStartScrape(inlineIgInput);
                            }
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <DialogFooter className="flex items-center justify-between sm:justify-between">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setAddRefView('choice')}
                >
                  Back
                </Button>
                <Button
                  type="button"
                  size="sm"
                  disabled={isScraping || (!brand.instagramAccount && !inlineIgInput.trim())}
                  onClick={() => handleStartScrape()}
                  className="gap-1.5 text-xs bg-neutral-900 hover:bg-neutral-800 text-white font-medium"
                >
                  <RiRefreshLine className={`w-3.5 h-3.5 ${isScraping ? 'animate-spin' : ''}`} />
                  <span>{isScraping ? 'Scraping Instagram...' : 'Sync Now'}</span>
                </Button>
              </DialogFooter>
            </>
          )}

          {addRefView === 'manual' && (
            <>
              <DialogHeader className="border-b border-neutral-100 pb-3 shrink-0">
                <DialogTitle className="text-base font-bold text-neutral-900">
                  Manual Reference Upload
                </DialogTitle>
                <p className="text-xs text-neutral-500">
                  Select format and upload multiple reference images on the left, then fill in the caption and post URL on each image card on the right.
                </p>
              </DialogHeader>

              {/* 2-Column Split Layout: Left for Format & Upload, Right for Uploaded Image Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-4 flex-1 min-h-0 overflow-y-auto lg:overflow-hidden">
                {/* Left Column: Format & Drag-and-Drop Multi-Image Upload */}
                <div className="lg:col-span-5 space-y-4 flex flex-col">
                  {/* Format Selector */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-neutral-700">
                      Format *
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleManualFormatChange('Grid')}
                        className={`px-3.5 py-2.5 rounded-xl border text-xs font-medium text-left transition cursor-pointer ${
                          manualFormat === 'Grid'
                            ? 'border-neutral-900 bg-neutral-900 text-white'
                            : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
                        }`}
                      >
                        <span className="block font-semibold">Grid Posts</span>
                        <span className={`text-[10px] ${manualFormat === 'Grid' ? 'text-neutral-300' : 'text-neutral-400'}`}>
                          1:1 or 4:5 Feed Post
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleManualFormatChange('Vertical')}
                        className={`px-3.5 py-2.5 rounded-xl border text-xs font-medium text-left transition cursor-pointer ${
                          manualFormat === 'Vertical'
                            ? 'border-neutral-900 bg-neutral-900 text-white'
                            : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
                        }`}
                      >
                        <span className="block font-semibold">Vertical Stories</span>
                        <span className={`text-[10px] ${manualFormat === 'Vertical' ? 'text-neutral-300' : 'text-neutral-400'}`}>
                          9:16 Vertical Story
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Image Upload / URL Field */}
                  <div className="space-y-2 flex-1 flex flex-col">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-medium text-neutral-700">
                        Reference Image *
                      </label>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setManualImageMode('upload')}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-medium cursor-pointer transition ${
                            manualImageMode === 'upload'
                              ? 'bg-neutral-900 text-white'
                              : 'text-neutral-500 hover:text-neutral-900'
                          }`}
                        >
                          Upload File
                        </button>
                        <button
                          type="button"
                          onClick={() => setManualImageMode('url')}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-medium cursor-pointer transition ${
                            manualImageMode === 'url'
                              ? 'bg-neutral-900 text-white'
                              : 'text-neutral-500 hover:text-neutral-900'
                          }`}
                        >
                          Image URL
                        </button>
                      </div>
                    </div>

                    {manualImageMode === 'upload' ? (
                      <label
                        onDragEnter={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setIsDraggingFiles(true);
                        }}
                        onDragOver={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          if (!isDraggingFiles) setIsDraggingFiles(true);
                        }}
                        onDragLeave={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setIsDraggingFiles(false);
                        }}
                        onDrop={handleManualDrop}
                        className={`flex flex-col items-center justify-center gap-2 p-6 min-h-[210px] rounded-xl border-2 border-dashed cursor-pointer text-center transition ${
                          isDraggingFiles
                            ? 'border-neutral-900 bg-neutral-100/90 ring-2 ring-neutral-900/10'
                            : 'border-neutral-300 hover:border-neutral-400 bg-neutral-50/70 hover:bg-neutral-50'
                        }`}
                      >
                        <div className="w-11 h-11 rounded-full bg-white border border-neutral-200 flex items-center justify-center shadow-2xs">
                          <RiUploadCloudLine className="w-5 h-5 text-neutral-600" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-semibold text-neutral-800">
                            {isDraggingFiles
                              ? 'Drop images here to add to queue'
                              : 'Drag & drop images here, or click to browse'}
                          </p>
                          <p className="text-[11px] text-neutral-500">
                            Upload multiple images at once (JPG, PNG, WebP)
                          </p>
                        </div>
                        <span className="mt-1 inline-flex items-center px-3 py-1 rounded-md bg-white border border-neutral-200 text-[11px] font-medium text-neutral-700 shadow-2xs">
                          Select Files
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={handleManualFileUpload}
                          className="hidden"
                        />
                      </label>
                    ) : (
                      <div className="p-4 rounded-xl border border-neutral-200 bg-neutral-50/60 space-y-2.5">
                        <p className="text-[11px] text-neutral-500">
                          Paste a direct image URL to add a new reference card to the right panel:
                        </p>
                        <div className="flex gap-1.5">
                          <Input
                            type="url"
                            value={manualImageUrlInput}
                            onChange={(e) => setManualImageUrlInput(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                handleApplyManualUrl();
                              }
                            }}
                            placeholder="https://images.unsplash.com/..."
                            className="h-8 text-xs bg-white"
                          />
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={handleApplyManualUrl}
                            className="h-8 text-xs shrink-0 bg-white"
                          >
                            Add Image
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* Queue Summary Info */}
                    <div className="p-3 rounded-xl bg-neutral-100/80 border border-neutral-200/70 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2 text-neutral-700">
                        <RiImageLine className="w-4 h-4 text-neutral-500" />
                        <span className="font-medium">
                          {manualItems.length} {manualItems.length === 1 ? 'image' : 'images'} ready
                        </span>
                      </div>
                      {manualItems.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setManualItems([])}
                          className="text-[11px] font-medium text-rose-600 hover:text-rose-700 hover:underline cursor-pointer"
                        >
                          Clear All
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Column: Uploaded Image Cards with Attached Caption & Original Post URL */}
                <div className="lg:col-span-7 flex flex-col min-h-0 border-t lg:border-t-0 lg:border-l border-neutral-100 pt-4 lg:pt-0 lg:pl-6">
                  <div className="flex items-center justify-between mb-2.5 shrink-0">
                    <span className="text-xs font-semibold text-neutral-800">
                      Uploaded Image Cards ({manualItems.length})
                    </span>
                    <span className="text-[11px] text-neutral-400">
                      Click thumbnail to view fullscreen
                    </span>
                  </div>

                  {manualItems.length === 0 ? (
                    <div className="flex-1 min-h-[260px] rounded-xl border border-dashed border-neutral-200 bg-neutral-50/50 flex flex-col items-center justify-center p-6 text-center">
                      <RiImageLine className="w-8 h-8 text-neutral-300 mb-2" />
                      <p className="text-xs font-semibold text-neutral-700">
                        No images uploaded yet
                      </p>
                      <p className="text-[11px] text-neutral-400 max-w-xs mt-1 leading-relaxed">
                        Drag & drop or choose multiple images on the left. Each uploaded image will appear here as a card with its own Caption and Original Post URL.
                      </p>
                    </div>
                  ) : (
                    <div className="max-h-[54vh] overflow-y-auto pr-1 space-y-2.5">
                      {manualItems.map((item, idx) => {
                        const isExpanded = expandedManualItemId === item.id;
                        const isVertical = item.format === 'Vertical';

                        return (
                          <div
                            key={item.id}
                            className={`rounded-xl border transition overflow-hidden ${
                              isExpanded
                                ? 'border-neutral-300 bg-white shadow-2xs'
                                : 'border-neutral-200 bg-neutral-50/70 hover:border-neutral-300'
                            }`}
                          >
                            {/* Accordion Header Row */}
                            <div className="p-3 flex items-center justify-between gap-3">
                              <div
                                className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer select-none"
                                onClick={() => setExpandedManualItemId(isExpanded ? null : item.id)}
                              >
                                {/* Clickable Thumbnail to view fullscreen */}
                                <div
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setFullscreenManualImage({ url: item.image, name: item.name });
                                  }}
                                  title="Click image to view fullscreen"
                                  className={`relative group overflow-hidden rounded-lg border border-neutral-200 bg-white cursor-pointer shrink-0 transition hover:scale-105 ${
                                    isVertical ? 'w-10 h-14' : 'w-11 h-11'
                                  }`}
                                >
                                  <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-cover"
                                  />
                                  <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                                    <span className="p-1 rounded-full bg-white/95 text-neutral-900 shadow-xs">
                                      <RiFullscreenLine className="w-3 h-3" />
                                    </span>
                                  </div>
                                </div>

                                {/* Item Info */}
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded bg-neutral-900 text-white text-[10px] font-bold shrink-0">
                                      #{idx + 1}
                                    </span>
                                    <p className="text-xs font-semibold text-neutral-900 truncate max-w-[180px] sm:max-w-[260px]">
                                      {item.name}
                                    </p>
                                    <Badge variant="outline" className="text-[10px] font-normal py-0">
                                      {isVertical ? 'Vertical Stories' : 'Grid Posts'}
                                    </Badge>
                                  </div>

                                  {/* Caption Preview status */}
                                  <p className="text-[11px] text-neutral-500 truncate mt-0.5">
                                    {item.caption.trim() ? (
                                      <span className="text-neutral-700 italic">"{item.caption.trim()}"</span>
                                    ) : (
                                      <span className="text-neutral-400 font-normal">• Belum ada context description</span>
                                    )}
                                  </p>
                                </div>
                              </div>

                              {/* Right Controls: Remove & Expand/Collapse */}
                              <div className="flex items-center gap-1 shrink-0">
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removeManualItem(item.id)}
                                  className="h-7 w-7 p-0 text-neutral-400 hover:text-rose-600 hover:bg-rose-50"
                                  title="Remove item"
                                >
                                  <RiDeleteBinLine className="w-3.5 h-3.5" />
                                </Button>

                                <button
                                  type="button"
                                  onClick={() => setExpandedManualItemId(isExpanded ? null : item.id)}
                                  className="h-7 w-7 flex items-center justify-center rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition cursor-pointer"
                                  title={isExpanded ? 'Collapse' : 'Expand'}
                                >
                                  {isExpanded ? (
                                    <RiArrowUpSLine className="w-4 h-4" />
                                  ) : (
                                    <RiArrowDownSLine className="w-4 h-4" />
                                  )}
                                </button>
                              </div>
                            </div>

                            {/* Accordion Body */}
                            {isExpanded && (
                              <div className="px-3.5 pb-3.5 pt-1 border-t border-neutral-100 bg-white space-y-3">
                                {/* Attached Caption Input with AI Learning Explanation Placeholder */}
                                <div className="space-y-1">
                                  <div className="flex items-center justify-between">
                                    <label className="block text-[11px] font-semibold text-neutral-800">
                                      Caption Context (Optional)
                                    </label>
                                    <span className="text-[10px] text-neutral-400">
                                      Untuk dipelajari model AI
                                    </span>
                                  </div>
                                  <textarea
                                    rows={3}
                                    value={item.caption}
                                    onChange={(e) => updateManualItem(item.id, { caption: e.target.value })}
                                    placeholder="Konteks visual gambar untuk dipelajari model AI (opsional)..."
                                    className="w-full rounded-lg border border-neutral-200 bg-neutral-50/50 p-2.5 text-xs text-neutral-900 placeholder:text-neutral-400 focus:bg-white focus:outline-none focus:ring-1 focus:ring-neutral-400 leading-relaxed resize-y"
                                  />
                                </div>

                                {/* Attached Original Post URL Input */}
                                <div className="space-y-1">
                                  <label className="block text-[11px] font-medium text-neutral-700">
                                    Original Post URL (Optional)
                                  </label>
                                  <Input
                                    type="url"
                                    value={item.sourceUrl}
                                    onChange={(e) => updateManualItem(item.id, { sourceUrl: e.target.value })}
                                    placeholder="https://instagram.com/p/..."
                                    className="h-8 text-xs bg-neutral-50/50 focus:bg-white"
                                  />
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              <DialogFooter className="flex items-center justify-between sm:justify-between shrink-0 pt-3 border-t border-neutral-100">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setAddRefView('choice')}
                >
                  Back
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={handleManualUploadSubmit}
                  className="gap-1.5 text-xs"
                >
                  <RiCheckLine className="w-3.5 h-3.5" />
                  <span>
                    Submit for Review{manualItems.length > 0 ? ` (${manualItems.length})` : ''}
                  </span>
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Fullscreen Viewer Overlay for Uploaded Manual Reference Image */}
      {fullscreenManualImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Fullscreen preview of ${fullscreenManualImage.name}`}
          onClick={() => setFullscreenManualImage(null)}
          className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-xs flex flex-col items-center justify-center p-4 sm:p-8 animate-in fade-in duration-150"
        >
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <span className="text-xs font-medium text-white/80 bg-black/50 px-3 py-1.5 rounded-full">
              {fullscreenManualImage.name}
            </span>
            <button
              type="button"
              onClick={() => setFullscreenManualImage(null)}
              aria-label="Close fullscreen image"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white transition cursor-pointer"
            >
              <RiCloseLine className="w-5 h-5" />
            </button>
          </div>
          <img
            src={fullscreenManualImage.url}
            alt={fullscreenManualImage.name}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[86vh] max-w-[92vw] w-auto h-auto object-contain rounded-lg shadow-2xl"
          />
        </div>
      )}

      {/* Reference Inspector Modal with 2-Column Layout */}
      {previewItem && (
        <Dialog open={!!previewItem} onOpenChange={(open) => !open && setPreviewItem(null)}>
          <DialogContent onClose={() => setPreviewItem(null)} className="max-w-3xl p-5 sm:p-6 overflow-hidden">
            <DialogHeader className="pb-3 border-b border-neutral-100">
              <DialogTitle className="text-base font-bold text-neutral-900">
                {brand.name}
              </DialogTitle>
            </DialogHeader>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3 items-start">
              {/* Left Column: Image in 3:4 (Grid) or 9:16 (Vertical) without any stroke */}
              <div className="flex items-center justify-center w-full">
                <div
                  className={`w-full overflow-hidden rounded-xl bg-neutral-100 flex items-center justify-center ${
                    isRefVertical(previewItem)
                      ? 'aspect-[9/16] max-h-[480px]'
                      : 'aspect-[3/4] max-h-[440px]'
                  }`}
                >
                  <img
                    src={previewItem.coverImage}
                    alt="Reference Media"
                    className="w-full h-full object-cover rounded-xl border-0 shadow-none outline-none"
                  />
                </div>
              </div>

              {/* Right Column: Information & Actions */}
              <div className="flex flex-col justify-between h-full space-y-4 min-w-0">
                <div className="space-y-4">
                  {/* Format & Status badge row */}
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline" className="text-xs font-normal">
                      {isRefVertical(previewItem) ? 'Vertical Stories' : 'Grid Posts'}
                    </Badge>
                    {isRefApproved(previewItem) ? (
                      <Badge variant="success">Published</Badge>
                    ) : isRefRejected(previewItem) ? (
                      <Badge variant="destructive">Rejected</Badge>
                    ) : (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-amber-500 text-neutral-950">
                        In Review
                      </span>
                    )}
                  </div>

                  {/* Rejection Reason Callout */}
                  {isRefRejected(previewItem) && (
                    <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200/80 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="block text-[10px] font-semibold uppercase tracking-wider text-rose-700">
                          Reason for rejection
                        </span>
                        {previewItem.reviewedBy && (
                          <span className="text-[10px] text-rose-600">
                            by {previewItem.reviewedBy.replace(/\s*\(Super Admin\)/, '').replace(/\s*\(Admin\)/, '')}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-rose-950 leading-relaxed font-medium">
                        {previewItem.reviewNote || 'Komposisi visual kurang merepresentasikan guideline kurasi editorial.'}
                      </p>
                    </div>
                  )}

                  {/* Caption Box */}
                  <div className="space-y-1.5">
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                      Caption
                    </span>
                    <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/80 max-h-[240px] overflow-y-auto">
                      <p className="text-xs text-neutral-700 whitespace-pre-line leading-relaxed">
                        {previewItem.title}
                      </p>
                    </div>
                  </div>

                  {/* Meta Details */}
                  <div className="space-y-2 text-xs text-neutral-500 pt-1">
                    {previewItem.submittedBy && (
                      <div className="flex items-center justify-between">
                        <span className="text-neutral-400">Requestor:</span>
                        <span className="font-medium text-neutral-800">
                          {previewItem.submittedBy.replace(/\s*\(Admin\)/, '').replace(/\s*\(Contributor\)/, '').replace(/\s*\(Curator\)/, '').replace(/\s*\(Super Admin\)/, '')}
                        </span>
                      </div>
                    )}
                    {previewItem.sourceUrl && (
                      <div className="flex items-center justify-between">
                        <span className="text-neutral-400">Source:</span>
                        <a
                          href={previewItem.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-neutral-600 hover:text-neutral-950 hover:underline inline-flex items-center gap-0.5 font-medium"
                        >
                          <span>Original Post</span>
                          <RiArrowRightUpLine className="w-3.5 h-3.5 text-neutral-400" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions Footer */}
                <div className="flex items-center justify-end gap-2 pt-4 border-t border-neutral-100">
                  {isSuperAdmin && isRefInReview(previewItem) ? (
                    <>
                      <Button
                        size="sm"
                        onClick={handleApproveCurrentRef}
                        className="gap-1.5 text-xs h-8 bg-emerald-600 hover:bg-emerald-700 text-white font-medium"
                      >
                        <RiCheckLine className="w-3.5 h-3.5" />
                        <span>Acc</span>
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setRejectingRef(previewItem);
                          setRefRejectNote('');
                        }}
                        className="gap-1.5 text-xs h-8 text-rose-600 border-rose-200 hover:bg-rose-50 hover:text-rose-700"
                      >
                        <RiCloseLine className="w-3.5 h-3.5" />
                        <span>Reject</span>
                      </Button>
                    </>
                  ) : (
                    <Button size="sm" variant="outline" onClick={() => setPreviewItem(null)} className="h-8 text-xs">
                      Close
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Brand Settings Dialog */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent onClose={() => setIsEditModalOpen(false)}>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-sm font-bold text-neutral-900">
              <RiSettings3Line className="w-4 h-4 text-neutral-600" />
              <span>Brand Settings</span>
            </DialogTitle>
          </DialogHeader>
          <div className="py-3 space-y-3.5">
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Brand Name</label>
              <Input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-medium text-neutral-700">Brand Description</label>
                <span className={`text-[10px] ${
                  (editDescription.trim() ? editDescription.trim().split(/\s+/).length : 0) > 25
                    ? 'text-rose-500 font-bold'
                    : 'text-neutral-400'
                }`}>
                  {editDescription.trim() ? editDescription.trim().split(/\s+/).length : 0} / 25 words
                </span>
              </div>
              <textarea
                rows={2}
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                placeholder="Short description of the brand (max 25 words)..."
                className={`w-full px-3 py-2 text-xs rounded-lg border bg-white text-neutral-900 focus:outline-none focus:ring-1 resize-none ${
                  (editDescription.trim() ? editDescription.trim().split(/\s+/).length : 0) > 25
                    ? 'border-rose-400 focus:ring-rose-400'
                    : 'border-neutral-200 focus:ring-neutral-400'
                }`}
              />
              {(editDescription.trim() ? editDescription.trim().split(/\s+/).length : 0) > 25 && (
                <p className="text-[10px] text-rose-500 mt-1">Brand description exceeds maximum limit of 25 words.</p>
              )}
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Category</label>
              <select
                value={editCategory}
                onChange={(e) => setEditCategory(e.target.value)}
                className="w-full h-9 px-3 rounded-lg border border-neutral-200 bg-white text-xs text-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-400"
              >
                {categories.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Instagram Connection & Monthly Re-sync Schedule */}
            <div className="pt-3 border-t border-neutral-100 space-y-2.5">
              <label className="block text-xs font-medium text-neutral-700">
                Instagram Connection & Re-sync Schedule
              </label>

              {brand.instagramAccount ? (
                <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-3">
                  {/* Connected Account Row */}
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <RiInstagramLine className="w-4 h-4 text-pink-600" />
                        <span className="text-xs font-semibold text-neutral-900">
                          @{brand.instagramAccount.username}
                        </span>
                      </div>
                      {brand.instagramAccount.lastSyncAt && (
                        <p className="text-[10px] text-neutral-400">
                          Last synced: {new Date(brand.instagramAccount.lastSyncAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </p>
                      )}
                    </div>

                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleDisconnectSync}
                      className="h-7 text-xs gap-1.5 text-rose-600 border-rose-200 hover:bg-rose-50 hover:text-rose-700"
                    >
                      <RiLinkUnlinkM className="w-3.5 h-3.5" />
                      <span>Lepas Sync</span>
                    </Button>
                  </div>

                  {/* Monthly Re-sync Schedule Toggle inside Settings */}
                  <div className="pt-2.5 border-t border-neutral-200/80 flex items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <RiCalendarCheckLine className="w-3.5 h-3.5 text-neutral-600" />
                        <span className="text-xs font-semibold text-neutral-800">
                          Monthly Re-sync Schedule
                        </span>
                      </div>
                      <p className="text-[10px] text-neutral-500">
                        Automatically pull new posts & stories every month for review.
                      </p>
                    </div>

                    {/* Toggle Switch */}
                    <button
                      type="button"
                      role="switch"
                      aria-checked={brand.instagramAccount.autoResyncEnabled}
                      onClick={() =>
                        brand.id &&
                        brand.instagramAccount &&
                        updateBrandResyncSetting(brand.id, !brand.instagramAccount.autoResyncEnabled)
                      }
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-emerald-500/20 ${
                        brand.instagramAccount.autoResyncEnabled ? 'bg-emerald-600' : 'bg-neutral-300'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                          brand.instagramAccount.autoResyncEnabled ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-3.5 rounded-xl bg-neutral-50 border border-dashed border-neutral-200 space-y-3">
                  <div className="space-y-1.5">
                    <span className="block text-[11px] font-medium text-neutral-700">
                      Connect Instagram Account
                    </span>
                    <div className="flex gap-1.5">
                      <Input
                        type="text"
                        value={newIgUsername}
                        onChange={(e) => setNewIgUsername(e.target.value)}
                        placeholder="@username"
                        className="h-8 text-xs bg-white"
                      />
                      <Button
                        type="button"
                        size="sm"
                        onClick={handleConnectInstagramInSettings}
                        className="h-8 text-xs gap-1 shrink-0"
                      >
                        <RiInstagramLine className="w-3.5 h-3.5" />
                        <span>Connect</span>
                      </Button>
                    </div>
                  </div>

                  {/* Pre-configure Monthly Re-sync Schedule Toggle */}
                  <div className="pt-2 border-t border-neutral-200/80 flex items-center justify-between gap-2">
                    <span className="text-[11px] text-neutral-600">
                      Enable Monthly Re-sync Schedule
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={newIgAutoResync}
                      onClick={() => setNewIgAutoResync(!newIgAutoResync)}
                      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        newIgAutoResync ? 'bg-emerald-600' : 'bg-neutral-300'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                          newIgAutoResync ? 'translate-x-4' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" size="sm" onClick={() => setIsEditModalOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={handleSaveEdit}>
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Super Admin Brand Rejection Dialog */}
      <Dialog open={isRejectModalOpen} onOpenChange={setIsRejectModalOpen}>
        <DialogContent onClose={() => setIsRejectModalOpen(false)}>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-sm text-neutral-900">
              <RiAlertLine className="w-4 h-4 text-rose-500" />
              <span>Reject Brand Submission</span>
            </DialogTitle>
          </DialogHeader>
          <div className="py-3 space-y-2">
            <p className="text-xs text-neutral-500">Provide revision notes for curator:</p>
            <Input
              value={rejectionNote}
              onChange={(e) => setRejectionNote(e.target.value)}
              placeholder="e.g. Logo resolution does not meet standards..."
            />
          </div>
          <DialogFooter>
            <Button variant="outline" size="sm" onClick={() => setIsRejectModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => {
                if (brand.id) {
                  reviewBrand(brand.id, 'Ditolak', rejectionNote.trim() || 'Brand requires asset revision.');
                }
                setIsRejectModalOpen(false);
              }}
            >
              Reject Brand
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Super Admin Single Reference Rejection Dialog */}
      <Dialog open={!!rejectingRef} onOpenChange={(open) => !open && setRejectingRef(null)}>
        <DialogContent onClose={() => setRejectingRef(null)}>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-sm text-neutral-900">
              <RiAlertLine className="w-4 h-4 text-rose-500" />
              <span>Reject Reference</span>
            </DialogTitle>
          </DialogHeader>
          <div className="py-3 space-y-2">
            <p className="text-xs text-neutral-500">Reason for rejection:</p>
            <Input
              value={refRejectNote}
              onChange={(e) => setRefRejectNote(e.target.value)}
              placeholder="e.g. Image quality is below standards..."
            />
          </div>
          <DialogFooter>
            <Button variant="outline" size="sm" onClick={() => setRejectingRef(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => {
                if (rejectingRef?.id) {
                  const finalNote = refRejectNote.trim() || 'Asset quality below standards.';
                  reviewReference(rejectingRef.id, 'Ditolak', finalNote);
                  if (previewItem && previewItem.id === rejectingRef.id) {
                    setPreviewItem({
                      ...previewItem,
                      status: 'Ditolak',
                      reviewNote: finalNote
                    });
                  }
                }
                setRejectingRef(null);
              }}
            >
              Reject Reference
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Super Admin Batch References Rejection Dialog */}
      <Dialog open={isBatchRejectModalOpen} onOpenChange={setIsBatchRejectModalOpen}>
        <DialogContent onClose={() => setIsBatchRejectModalOpen(false)}>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-sm text-neutral-900">
              <RiAlertLine className="w-4 h-4 text-rose-500" />
              <span>Reject ({selectedRefIds.length}) Reference(s)</span>
            </DialogTitle>
          </DialogHeader>
          <div className="py-3 space-y-2">
            <p className="text-xs text-neutral-500">Reason for batch rejection (optional):</p>
            <Input
              value={batchRejectNote}
              onChange={(e) => setBatchRejectNote(e.target.value)}
              placeholder="e.g. Image quality below standards..."
            />
          </div>
          <DialogFooter>
            <Button variant="outline" size="sm" onClick={() => setIsBatchRejectModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => handleRejectSelected(batchRejectNote.trim())}
            >
              Reject ({selectedRefIds.length})
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Instagram Scrape Preview & Curation Modal */}
      {brand && (
        <InstagramScrapeModal
          open={isScrapeModalOpen}
          onOpenChange={setIsScrapeModalOpen}
          brand={brand}
          handle={scrapeHandle || brand.instagramAccount?.username || brand.name.toLowerCase().replace(/\s+/g, '')}
          items={scrapedPosts}
          onSubmitForReview={handleSubmitScrapedForReview}
        />
      )}

    </div>
  );
};
