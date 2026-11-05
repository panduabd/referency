import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { Brand, ReferenceItem } from '../../types';
import { Card } from '../../components/ui/card';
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
  RiCheckLine, 
  RiCloseLine, 
  RiBuilding4Line, 
  RiImageLine, 
  RiSearchLine, 
  RiAlertLine,
  RiEyeLine,
  RiCheckboxCircleFill,
  RiCheckboxBlankCircleLine,
  RiArrowRightUpLine
} from '@remixicon/react';

export const AdminReviewQueuePage: React.FC = () => {
  const { 
    adminBrands: brands, 
    adminReferences: references, 
    adminSession, 
    switchAdminRole,
    reviewBrand, 
    reviewReference, 
    batchReviewReferences
  } = useAppStore();

  const isSuperAdmin = adminSession?.role === 'Super Admin';

  const [activeTab, setActiveTab] = useState<'brands' | 'references'>('brands');
  const [search, setSearch] = useState('');
  
  // Pending items
  const pendingBrands = useMemo(() => {
    return brands.filter(b => b.status === 'Menunggu Review');
  }, [brands]);

  const pendingReferences = useMemo(() => {
    return references.filter(r => r.status === 'Menunggu Review');
  }, [references]);

  // Bulk actions for references
  const [selectedRefIds, setSelectedRefIds] = useState<string[]>([]);
  
  // Rejection dialog states
  const [rejectingBrand, setRejectingBrand] = useState<Brand | null>(null);
  const [brandRejectNote, setBrandRejectNote] = useState('');

  const [rejectingRef, setRejectingRef] = useState<ReferenceItem | null>(null);
  const [refRejectNote, setRefRejectNote] = useState('');

  const [bulkRejectModalOpen, setBulkRejectModalOpen] = useState(false);
  const [bulkRejectNote, setBulkRejectNote] = useState('');

  // Zoom preview modal
  const [zoomRef, setZoomRef] = useState<ReferenceItem | null>(null);

  // Filtered lists
  const filteredBrands = useMemo(() => {
    return pendingBrands.filter(b => {
      if (!search.trim()) return true;
      const q = search.toLowerCase().trim();
      return b.name.toLowerCase().includes(q) || b.category.toLowerCase().includes(q);
    });
  }, [pendingBrands, search]);

  const filteredRefs = useMemo(() => {
    return pendingReferences.filter(r => {
      if (!search.trim()) return true;
      const q = search.toLowerCase().trim();
      return r.title.toLowerCase().includes(q) || r.brand.name.toLowerCase().includes(q);
    });
  }, [pendingReferences, search]);

  // Bulk Handlers
  const handleToggleSelectRef = (id: string) => {
    setSelectedRefIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleSelectAllRefs = () => {
    setSelectedRefIds(filteredRefs.map(r => r.id));
  };

  const handleDeselectAllRefs = () => {
    setSelectedRefIds([]);
  };

  const handleBulkApprove = () => {
    if (selectedRefIds.length === 0) return;
    batchReviewReferences(selectedRefIds, 'Disetujui');
    setSelectedRefIds([]);
  };

  const handleConfirmBulkReject = () => {
    if (selectedRefIds.length === 0) return;
    batchReviewReferences(
      selectedRefIds, 
      'Ditolak', 
      bulkRejectNote.trim() || 'Ditolak secara massal oleh Super Admin.'
    );
    setSelectedRefIds([]);
    setBulkRejectModalOpen(false);
    setBulkRejectNote('');
  };

  return (
    <div className="space-y-5">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-neutral-900">Antrean Review</h1>
        </div>

        {!isSuperAdmin && (
          <div className="flex items-center gap-2 p-2 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-800">
            <RiAlertLine className="w-4 h-4 text-amber-600 shrink-0" />
            <span>Mode Admin. Beralih ke Super Admin untuk mengeksekusi review.</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => switchAdminRole('Super Admin')}
              className="h-6 text-[11px] px-2 bg-white"
            >
              Ganti Role
            </Button>
          </div>
        )}
      </div>

      {/* Tabs & Search Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1 bg-neutral-100 p-0.5 rounded-lg text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('brands')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-md font-medium transition cursor-pointer ${
              activeTab === 'brands' ? 'bg-white text-neutral-900 shadow-xs font-semibold' : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <RiBuilding4Line className="w-3.5 h-3.5" />
            <span>Brand ({pendingBrands.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('references')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-md font-medium transition cursor-pointer ${
              activeTab === 'references' ? 'bg-white text-neutral-900 shadow-xs font-semibold' : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <RiImageLine className="w-3.5 h-3.5" />
            <span>Referensi ({pendingReferences.length})</span>
          </button>
        </div>

        <div className="relative w-full sm:w-60">
          <RiSearchLine className="w-3.5 h-3.5 text-neutral-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <Input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari dalam antrean..."
            className="pl-8 h-8 text-xs"
          />
        </div>
      </div>

      {/* TAB 1: BRANDS REVIEW */}
      {activeTab === 'brands' && (
        <>
          {filteredBrands.length === 0 ? (
            <Card className="p-8 text-center text-xs text-neutral-400">
              <RiBuilding4Line className="w-8 h-8 text-neutral-300 mx-auto mb-2" />
              <p className="font-medium text-neutral-700">Tidak ada pengajuan brand</p>
            </Card>
          ) : (
            <Card className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Brand</TableHead>
                    <TableHead>Kategori</TableHead>
                    <TableHead>Diajukan Oleh</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredBrands.map((brand) => (
                    <TableRow key={brand.id || brand.name}>
                      <TableCell>
                        <div className="flex items-center gap-2.5">
                          {brand.logoUrl ? (
                            <img
                              src={brand.logoUrl}
                              alt={brand.name}
                              className="w-8 h-8 rounded-lg object-cover border border-neutral-200"
                            />
                          ) : (
                            <div 
                              className="w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold text-white bg-neutral-900"
                            >
                              {brand.logoText || brand.name.slice(0, 2).toUpperCase()}
                            </div>
                          )}
                          <div>
                            <Link 
                              to={`/internal/brands/${brand.id || brand.name}`}
                              className="font-semibold text-neutral-900 hover:underline block text-xs"
                            >
                              {brand.name}
                            </Link>
                            {brand.website && (
                              <span className="text-[10px] text-neutral-400 block truncate max-w-[150px]">
                                {brand.website.replace(/^https?:\/\//, '')}
                              </span>
                            )}
                          </div>
                        </div>
                      </TableCell>

                      <TableCell>
                        <Badge variant="outline" className="text-[10px] font-normal">
                          {brand.category}
                        </Badge>
                      </TableCell>

                      <TableCell>
                        <span className="text-xs text-neutral-600">
                          {brand.submittedBy || 'Curator'}
                        </span>
                      </TableCell>

                      <TableCell>
                        <Badge variant="warning" className="text-[10px]">
                          Menunggu Review
                        </Badge>
                      </TableCell>

                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <Button
                            variant="ghost"
                            size="sm"
                            asChild
                            className="h-7 px-2 text-xs"
                          >
                            <Link to={`/internal/brands/${brand.id || brand.name}`}>
                              <span>Detail</span>
                            </Link>
                          </Button>

                          {isSuperAdmin && (
                            <>
                              <Button
                                size="sm"
                                onClick={() => brand.id && reviewBrand(brand.id, 'Disetujui')}
                                className="h-7 text-xs px-2.5 gap-1 bg-emerald-600 hover:bg-emerald-700"
                              >
                                <RiCheckLine className="w-3.5 h-3.5" />
                                <span>Setujui</span>
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => {
                                  setRejectingBrand(brand);
                                  setBrandRejectNote('');
                                }}
                                className="h-7 text-xs px-2.5 gap-1"
                              >
                                <RiCloseLine className="w-3.5 h-3.5" />
                                <span>Tolak</span>
                              </Button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          )}
        </>
      )}

      {/* TAB 2: REFERENCES REVIEW */}
      {activeTab === 'references' && (
        <div className="space-y-4">
          
          {/* Bulk Action Toolbar */}
          {isSuperAdmin && filteredRefs.length > 0 && (
            <Card className="p-3 flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-2 text-xs">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSelectAllRefs}
                  className="h-7 text-xs"
                >
                  Pilih Semua ({filteredRefs.length})
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleDeselectAllRefs}
                  className="h-7 text-xs text-neutral-500"
                >
                  Batal
                </Button>
                <span className="text-neutral-400 text-xs">
                  {selectedRefIds.length} dipilih
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  disabled={selectedRefIds.length === 0}
                  onClick={handleBulkApprove}
                  className="h-7 text-xs gap-1 bg-emerald-600 hover:bg-emerald-700"
                >
                  <RiCheckLine className="w-3.5 h-3.5" />
                  <span>Setujui Terpilih ({selectedRefIds.length})</span>
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  disabled={selectedRefIds.length === 0}
                  onClick={() => setBulkRejectModalOpen(true)}
                  className="h-7 text-xs gap-1"
                >
                  <RiCloseLine className="w-3.5 h-3.5" />
                  <span>Tolak Terpilih ({selectedRefIds.length})</span>
                </Button>
              </div>
            </Card>
          )}

          {filteredRefs.length === 0 ? (
            <Card className="p-8 text-center text-xs text-neutral-400">
              <RiImageLine className="w-8 h-8 text-neutral-300 mx-auto mb-2" />
              <p className="font-medium text-neutral-700">Tidak ada pengajuan referensi</p>
            </Card>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
              {filteredRefs.map((ref) => {
                const isSelected = selectedRefIds.includes(ref.id);
                const isVertical = ref.contentType === 'Vertical' || ref.format === 'Story' || ref.format === 'Reel / Motion';

                return (
                  <div
                    key={ref.id}
                    className={`group border rounded-xl overflow-hidden transition flex flex-col bg-white ${
                      isSelected ? 'border-neutral-900 ring-2 ring-neutral-900/10' : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-neutral-100 cursor-pointer ${isVertical ? 'aspect-[9/16]' : 'aspect-square'}`}
                      onClick={() => isSuperAdmin ? handleToggleSelectRef(ref.id) : setZoomRef(ref)}
                    >
                      <img
                        src={ref.coverImage}
                        alt={ref.title}
                        className="w-full h-full object-cover group-hover:scale-102 transition duration-200"
                      />

                      {/* Selection Checkbox (Super Admin) */}
                      {isSuperAdmin && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleSelectRef(ref.id);
                          }}
                          className="absolute top-2 left-2 p-0.5 rounded-full bg-white/90 backdrop-blur-xs text-neutral-900 shadow-xs"
                        >
                          {isSelected ? (
                            <RiCheckboxCircleFill className="w-4 h-4 text-neutral-950" />
                          ) : (
                            <RiCheckboxBlankCircleLine className="w-4 h-4 text-neutral-400" />
                          )}
                        </button>
                      )}

                      <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-xs text-white text-[9px] font-semibold">
                        {ref.format}
                      </span>
                    </div>

                    <div className="p-2.5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="text-[10px] text-neutral-400 font-medium truncate">
                          {ref.brand.name}
                        </div>
                        <p className="font-semibold text-neutral-900 text-xs line-clamp-1 leading-snug">
                          {ref.title}
                        </p>
                      </div>

                      <div className="mt-2 pt-2 border-t border-neutral-100 flex items-center justify-between">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setZoomRef(ref)}
                          className="h-6 px-1 text-[11px] text-neutral-500 hover:text-neutral-900"
                        >
                          <RiEyeLine className="w-3 h-3 mr-1" />
                          Pratinjau
                        </Button>

                        {isSuperAdmin && (
                          <div className="flex items-center gap-1">
                            <Button
                              size="icon"
                              variant="outline"
                              onClick={() => reviewReference(ref.id, 'Disetujui')}
                              className="h-6 w-6 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
                              title="Setujui"
                            >
                              <RiCheckLine className="w-3 h-3" />
                            </Button>
                            <Button
                              size="icon"
                              variant="outline"
                              onClick={() => {
                                setRejectingRef(ref);
                                setRefRejectNote('');
                              }}
                              className="h-6 w-6 text-rose-600 hover:text-rose-700 hover:bg-rose-50"
                              title="Tolak"
                            >
                              <RiCloseLine className="w-3 h-3" />
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      )}

      {/* Dialog: Brand Rejection */}
      <Dialog open={!!rejectingBrand} onOpenChange={(open) => !open && setRejectingBrand(null)}>
        <DialogContent onClose={() => setRejectingBrand(null)}>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-sm text-neutral-900">
              <RiAlertLine className="w-4 h-4 text-rose-500" />
              <span>Tolak Brand: {rejectingBrand?.name}</span>
            </DialogTitle>
          </DialogHeader>
          <div className="py-3 space-y-2">
            <p className="text-xs text-neutral-500">Catatan revisi:</p>
            <Input
              value={brandRejectNote}
              onChange={(e) => setBrandRejectNote(e.target.value)}
              placeholder="Contoh: Logo kurang jelas atau kategori salah..."
            />
          </div>
          <DialogFooter>
            <Button variant="outline" size="sm" onClick={() => setRejectingBrand(null)}>
              Batal
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => {
                if (rejectingBrand?.id) {
                  reviewBrand(rejectingBrand.id, 'Ditolak', brandRejectNote.trim() || 'Perlu perbaikan logo atau identitas.');
                }
                setRejectingBrand(null);
              }}
            >
              Tolak Brand
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog: Single Reference Rejection */}
      <Dialog open={!!rejectingRef} onOpenChange={(open) => !open && setRejectingRef(null)}>
        <DialogContent onClose={() => setRejectingRef(null)}>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-sm text-neutral-900">
              <RiAlertLine className="w-4 h-4 text-rose-500" />
              <span>Tolak Referensi</span>
            </DialogTitle>
          </DialogHeader>
          <div className="py-3 space-y-2">
            <p className="text-xs text-neutral-500">Alasan penolakan:</p>
            <Input
              value={refRejectNote}
              onChange={(e) => setRefRejectNote(e.target.value)}
              placeholder="Contoh: Kualitas gambar pecah / tidak relevan..."
            />
          </div>
          <DialogFooter>
            <Button variant="outline" size="sm" onClick={() => setRejectingRef(null)}>
              Batal
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => {
                if (rejectingRef?.id) {
                  reviewReference(rejectingRef.id, 'Ditolak', refRejectNote.trim() || 'Kualitas tidak memenuhi standar.');
                }
                setRejectingRef(null);
              }}
            >
              Tolak Referensi
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog: Bulk Reference Rejection */}
      <Dialog open={bulkRejectModalOpen} onOpenChange={setBulkRejectModalOpen}>
        <DialogContent onClose={() => setBulkRejectModalOpen(false)}>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-sm text-neutral-900">
              <RiAlertLine className="w-4 h-4 text-rose-500" />
              <span>Tolak {selectedRefIds.length} Referensi Terpilih</span>
            </DialogTitle>
          </DialogHeader>
          <div className="py-3 space-y-2">
            <p className="text-xs text-neutral-500">Catatan penolakan massal:</p>
            <Input
              value={bulkRejectNote}
              onChange={(e) => setBulkRejectNote(e.target.value)}
              placeholder="Contoh: Resolusi tidak sesuai..."
            />
          </div>
          <DialogFooter>
            <Button variant="outline" size="sm" onClick={() => setBulkRejectModalOpen(false)}>
              Batal
            </Button>
            <Button variant="destructive" size="sm" onClick={handleConfirmBulkReject}>
              Tolak Semua Terpilih
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog: Reference Zoom Preview */}
      {zoomRef && (
        <Dialog open={!!zoomRef} onOpenChange={(open) => !open && setZoomRef(null)}>
          <DialogContent onClose={() => setZoomRef(null)} className="max-w-lg p-4">
            <DialogHeader className="pb-2">
              <DialogTitle className="text-xs font-bold text-neutral-900 line-clamp-1">
                {zoomRef.title}
              </DialogTitle>
              <p className="text-[11px] text-neutral-400">
                Brand: {zoomRef.brand.name} • Format: {zoomRef.format}
              </p>
            </DialogHeader>
            <div className="max-h-[60vh] bg-neutral-950 rounded-lg flex items-center justify-center overflow-hidden my-2">
              <img
                src={zoomRef.coverImage}
                alt={zoomRef.title}
                className="max-h-[55vh] w-auto object-contain"
              />
            </div>
            <div className="flex justify-between items-center pt-2 text-xs">
              {zoomRef.sourceUrl ? (
                <a
                  href={zoomRef.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-neutral-500 hover:text-neutral-900 flex items-center gap-1 text-[11px]"
                >
                  <span>Buka Sumber</span>
                  <RiArrowRightUpLine className="w-3 h-3" />
                </a>
              ) : <div />}
              <Button size="sm" variant="outline" onClick={() => setZoomRef(null)}>
                Tutup
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

    </div>
  );
};
