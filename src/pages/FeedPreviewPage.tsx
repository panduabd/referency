import React, { useState, useRef, useCallback } from 'react';
import { useAppStore } from '../store/useAppStore';
import { saveMediaBlob, deleteMediaBlob } from '../lib/storage';
import { Upload, Trash as Trash2, Refresh as RefreshCw, Expand as Maximize2, Download, Close as X } from 'pixelarticons/react';
import { useDialogAccessibility } from '../lib/useDialogAccessibility';

export const FeedPreviewPage: React.FC = () => {
  const {
    previewSlots,
    previewAspectRatio,
    setPreviewAspectRatio,
    setSlotMedia,
    swapSlots,
    deleteSlotMedia,
    clearAllSlots,
    addToast
  } = useAppStore();

  const [draggedSlotIndex, setDraggedSlotIndex] = useState<number | null>(null);
  const [inspectSlotIndex, setInspectSlotIndex] = useState<number | null>(null);
  const inspectDialogRef = useRef<HTMLDivElement>(null);

  const closeInspect = useCallback(() => {
    setInspectSlotIndex(null);
  }, []);

  useDialogAccessibility({
    isOpen: inspectSlotIndex !== null && !!previewSlots[inspectSlotIndex]?.objectUrl,
    onClose: closeInspect,
    dialogRef: inspectDialogRef,
  });

  // File Upload Handler
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, targetIndex: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate type and size (<= 5MB)
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      addToast({
        title: 'Invalid file type',
        description: 'Please upload a JPEG, PNG, or WebP image.',
        type: 'error'
      });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      addToast({
        title: 'File too large',
        description: 'Maximum image size is 5MB.',
        type: 'error'
      });
      return;
    }

    try {
      const mediaKey = `slot-media-${targetIndex}-${Date.now()}`;
      await saveMediaBlob(mediaKey, file);
      const objectUrl = URL.createObjectURL(file);
      setSlotMedia(targetIndex, mediaKey, objectUrl);

      addToast({
        title: 'Post added to slot',
        description: `Position #${targetIndex + 1} updated.`,
        type: 'success'
      });
    } catch (err) {
      addToast({
        title: 'Upload failed',
        type: 'error'
      });
    } finally {
      if (e.target) e.target.value = '';
    }
  };

  // Drag and Drop (HTML5 Native DND with 1-to-1 swap)
  const handleDragStart = (index: number) => {
    setDraggedSlotIndex(index);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (targetIndex: number) => {
    if (draggedSlotIndex !== null && draggedSlotIndex !== targetIndex) {
      swapSlots(draggedSlotIndex, targetIndex);
      addToast({
        title: 'Swapped posts',
        description: `Exchanged slot #${draggedSlotIndex + 1} with slot #${targetIndex + 1}.`,
        type: 'info'
      });
    }
    setDraggedSlotIndex(null);
  };

  // Delete slot post
  const handleDeleteSlot = async (index: number) => {
    const slot = previewSlots[index];
    if (slot.mediaId) {
      try {
        await deleteMediaBlob(slot.mediaId);
      } catch {
        // ignore storage clean error
      }
    }
    deleteSlotMedia(index);
    addToast({
      title: 'Slot cleared',
      type: 'info'
    });
  };

  // Export Grid as Canvas PNG
  const handleExportPNG = () => {
    const occupiedCount = previewSlots.filter((s) => s.objectUrl).length;
    if (occupiedCount === 0) {
      addToast({
        title: 'Cannot export empty grid',
        description: 'Upload at least one image before exporting.',
        type: 'warning'
      });
      return;
    }

    const canvas = document.createElement('canvas');
    const cols = 3;
    const rows = 4;
    const slotWidth = 400;
    const slotHeight = previewAspectRatio === '1:1' ? 400 : 500;
    const gap = 8;
    const padding = 20;

    canvas.width = padding * 2 + cols * slotWidth + (cols - 1) * gap;
    canvas.height = padding * 2 + rows * slotHeight + (rows - 1) * gap;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background fill
    ctx.fillStyle = '#0B0C0E';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    let loadedImages = 0;

    previewSlots.forEach((slot, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = padding + col * (slotWidth + gap);
      const y = padding + row * (slotHeight + gap);

      if (slot.objectUrl) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = slot.objectUrl;
        img.onload = () => {
          // Draw with cover crop
          const imgAspect = img.width / img.height;
          const slotAspect = slotWidth / slotHeight;
          let sx = 0, sy = 0, sWidth = img.width, sHeight = img.height;

          if (imgAspect > slotAspect) {
            sWidth = img.height * slotAspect;
            sx = (img.width - sWidth) / 2;
          } else {
            sHeight = img.width / slotAspect;
            sy = (img.height - sHeight) / 2;
          }

          ctx.drawImage(img, sx, sy, sWidth, sHeight, x, y, slotWidth, slotHeight);
          loadedImages++;
          if (loadedImages === occupiedCount) {
            triggerDownload();
          }
        };
      } else {
        // Draw empty placeholder slot
        ctx.fillStyle = '#17191E';
        ctx.fillRect(x, y, slotWidth, slotHeight);
        ctx.strokeStyle = '#2D3139';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 6]);
        ctx.strokeRect(x, y, slotWidth, slotHeight);
        ctx.setLineDash([]);
      }
    });

    const triggerDownload = () => {
      const link = document.createElement('a');
      link.download = `referency-instagram-feed-3x4-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      addToast({
        title: 'Export complete',
        description: 'Unified high-res 3x4 grid downloaded.',
        type: 'success'
      });
    };

    if (occupiedCount === 0) triggerDownload();
  };

  const inspectedSlot = inspectSlotIndex !== null ? previewSlots[inspectSlotIndex] : null;

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0B0C0E] pb-24">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-8">
        
        {/* Header & Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-200 dark:border-neutral-800">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 flex items-center gap-2">
              <span>Instagram Feed Content Preview</span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400">
                3×4 Grid
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
              Organize 12 posts with 1-to-1 drag-and-drop swap and aspect ratio framing.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            {/* Aspect Ratio Toggle */}
            <div className="flex items-center bg-neutral-100 dark:bg-neutral-800 p-1 rounded-xl text-xs font-semibold">
              <button
                onClick={() => setPreviewAspectRatio('1:1')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  previewAspectRatio === '1:1'
                    ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-50 shadow-sm'
                    : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100'
                }`}
              >
                1:1 Square
              </button>
              <button
                onClick={() => setPreviewAspectRatio('4:5')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  previewAspectRatio === '4:5'
                    ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-50 shadow-sm'
                    : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100'
                }`}
              >
                4:5 Portrait
              </button>
            </div>

            {/* Export Button */}
            <button
              onClick={handleExportPNG}
              className="flex items-center gap-2 px-3.5 py-2 bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 text-xs sm:text-sm font-semibold rounded-xl shadow-sm transition"
            >
              <Download className="w-4 h-4" />
              <span>Export PNG</span>
            </button>
          </div>
        </div>

        {/* 3x4 Grid Board */}
        <div className="mt-8 bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 p-4 sm:p-6 rounded-3xl shadow-sm">
          
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {previewSlots.map((slot) => {
              const isOccupied = !!slot.objectUrl;
              const isDragging = draggedSlotIndex === slot.index;

              return (
                <div
                  key={slot.index}
                  draggable={isOccupied}
                  onDragStart={() => handleDragStart(slot.index)}
                  onDragOver={handleDragOver}
                  onDrop={() => handleDrop(slot.index)}
                  className={`relative group rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-850 flex items-center justify-center transition-all duration-200 ${
                    previewAspectRatio === '1:1' ? 'aspect-square' : 'aspect-[4/5]'
                  } ${
                    isDragging ? 'opacity-40 scale-95 border-brand-500' : 'hover:border-neutral-400 dark:hover:border-neutral-600'
                  }`}
                >
                  {isOccupied ? (
                    <>
                      <img
                        src={slot.objectUrl}
                        alt={`Slot ${slot.index + 1}`}
                        className="w-full h-full object-cover object-center select-none"
                      />

                      {/* Hover Slot Controls */}
                      <div className="absolute inset-0 bg-neutral-950/60 opacity-0 group-hover:opacity-100 backdrop-blur-[2px] transition-opacity flex flex-col items-center justify-between p-2.5">
                        <div className="w-full flex items-center justify-between text-white text-[11px] font-bold">
                          <span>#{slot.index + 1}</span>
                          <button
                            onClick={() => setInspectSlotIndex(slot.index)}
                            className="p-1 rounded bg-white/20 hover:bg-white/40 text-white"
                            title="Inspect aspect ratio"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-center text-white text-xs font-semibold">
                          <span>Drag to swap</span>
                        </div>

                        <div className="w-full flex items-center justify-between gap-1">
                          <label className="cursor-pointer p-1.5 rounded-lg bg-white/20 hover:bg-white/40 text-white transition">
                            <RefreshCw className="w-3.5 h-3.5" />
                            <input
                              type="file"
                              accept="image/jpeg,image/png,image/webp"
                              className="hidden"
                              onChange={(e) => handleFileUpload(e, slot.index)}
                            />
                          </label>

                          <button
                            onClick={() => handleDeleteSlot(slot.index)}
                            className="p-1.5 rounded-lg bg-rose-500/80 hover:bg-rose-500 text-white transition"
                            title="Delete post"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </>
                  ) : (
                    <label className="cursor-pointer w-full h-full flex flex-col items-center justify-center p-4 text-center hover:bg-neutral-100 dark:hover:bg-neutral-800 transition">
                      <div className="w-9 h-9 rounded-full bg-neutral-200/80 dark:bg-neutral-750 flex items-center justify-center text-neutral-400 group-hover:text-brand-500 group-hover:scale-110 transition">
                        <Upload className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-medium text-neutral-400 mt-2">
                        Post #{slot.index + 1}
                      </span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={(e) => handleFileUpload(e, slot.index)}
                      />
                    </label>
                  )}
                </div>
              );
            })}
          </div>

        </div>

        {/* Footer Actions */}
        <div className="mt-4 flex items-center justify-between text-xs text-neutral-400">
          <span>Drag occupied tiles onto any slot to swap positions cleanly.</span>
          <button
            onClick={clearAllSlots}
            className="text-rose-500 hover:text-rose-600 font-medium"
          >
            Clear all 12 slots
          </button>
        </div>

      </main>

      {/* Inspect Aspect Ratio Popover */}
      {inspectedSlot && inspectedSlot.objectUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-neutral-950/70 backdrop-blur-sm"
            onClick={closeInspect}
            aria-hidden="true"
          />

          <div
            ref={inspectDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="feed-inspect-title"
            className="relative w-full max-w-sm bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-[10px] shadow-2xl p-6 animate-in fade-in zoom-in-95 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-800">
              <h3 id="feed-inspect-title" className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                Slot #{inspectedSlot.index + 1} Inspector
              </h3>
              <button
                type="button"
                onClick={closeInspect}
                aria-label="Close framing inspector"
                className="p-1 rounded-full text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="my-4">
              <div className={`relative mx-auto rounded-[8px] overflow-hidden border border-neutral-300 dark:border-neutral-700 ${
                previewAspectRatio === '1:1' ? 'aspect-square w-48' : 'aspect-[4/5] w-48'
              }`}>
                <img
                  src={inspectedSlot.objectUrl}
                  alt={`Slot ${inspectedSlot.index + 1} framing preview`}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            <div className="space-y-1.5 text-xs text-neutral-500 dark:text-neutral-400 pt-2 border-t border-neutral-100 dark:border-neutral-800">
              <div className="flex justify-between">
                <span>Ratio:</span>
                <strong className="text-neutral-900 dark:text-neutral-100">{previewAspectRatio}</strong>
              </div>
              <div className="flex justify-between">
                <span>Alignment:</span>
                <strong className="text-neutral-900 dark:text-neutral-100">Center</strong>
              </div>
            </div>

            <button
              type="button"
              onClick={closeInspect}
              className="mt-5 w-full py-2 bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 text-xs font-semibold rounded-full shadow-sm transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
