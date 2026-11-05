import React, { useState, useMemo } from 'react';
import {
  RiInstagramLine,
  RiCheckLine,
  RiLayoutGridLine,
  RiFilmLine,
  RiExternalLinkLine
} from '@remixicon/react';
import { Dialog, DialogContent, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import type { Brand, ReferenceItem } from '../../types';

interface InstagramScrapeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  brand: Brand;
  handle: string;
  items: ReferenceItem[];
  onSubmitForReview: (selectedItems: ReferenceItem[]) => void;
}

const CaptionWithTooltip: React.FC<{ text: string }> = ({ text }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const timerRef = React.useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (!text) return;
    timerRef.current = setTimeout(() => {
      setShowTooltip(true);
    }, 1000); // 1 second delay
  };

  const handleMouseLeave = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setShowTooltip(false);
  };

  React.useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <div
      className="relative group/caption cursor-text"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={(e) => e.stopPropagation()}
    >
      <p className="text-xs text-neutral-800 line-clamp-2 leading-relaxed font-normal hover:text-neutral-950 transition-colors">
        {text || 'No caption available'}
      </p>

      {showTooltip && text && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-full left-0 right-0 mb-2 z-50 p-3 bg-neutral-900/95 backdrop-blur-sm text-white text-[11px] leading-relaxed rounded-xl shadow-2xl border border-neutral-700 max-h-56 overflow-y-auto select-text animate-in fade-in zoom-in-95 duration-150"
        >
          <p className="whitespace-pre-line font-normal">{text}</p>
        </div>
      )}
    </div>
  );
};

export const InstagramScrapeModal: React.FC<InstagramScrapeModalProps> = ({
  open,
  onOpenChange,
  handle,
  items,
  onSubmitForReview
}) => {
  // Tab filter: 'Grid' (default) | 'Vertical'
  const [filterType, setFilterType] = useState<'Grid' | 'Vertical'>('Grid');

  // Selected item IDs (default to all selected when modal opens)
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync selected items when items prop changes
  React.useEffect(() => {
    if (open && items.length > 0) {
      setSelectedIds(items.map((i) => i.id));
      setFilterType('Grid'); // Default to Grid Posts
    }
  }, [open, items]);

  const gridItems = useMemo(
    () => items.filter((i) => (i.contentType || 'Grid') === 'Grid'),
    [items]
  );
  const verticalItems = useMemo(
    () => items.filter((i) => i.contentType === 'Vertical'),
    [items]
  );

  const currentTabItems = filterType === 'Grid' ? gridItems : verticalItems;

  const isCurrentTabAllSelected =
    currentTabItems.length > 0 &&
    currentTabItems.every((item) => selectedIds.includes(item.id));

  const isNoneSelectedInTab = currentTabItems.every(
    (item) => !selectedIds.includes(item.id)
  );

  // Toggle single item
  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Toggle select all in current tab
  const handleToggleSelectAll = () => {
    const currentTabIds = currentTabItems.map((i) => i.id);
    if (isCurrentTabAllSelected) {
      setSelectedIds((prev) => prev.filter((id) => !currentTabIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...currentTabIds])));
    }
  };

  // Submit selected items
  const handleSubmit = () => {
    if (selectedIds.length === 0) return;
    setIsSubmitting(true);
    const selectedItems = items.filter((item) => selectedIds.includes(item.id));
    onSubmitForReview(selectedItems);
    setIsSubmitting(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        onClose={() => onOpenChange(false)}
        className="max-w-4xl w-[94vw] h-[86vh] max-h-[820px] flex flex-col justify-between overflow-hidden p-0 gap-0"
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-neutral-100 bg-neutral-50/50 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center shadow-xs shrink-0">
              <RiInstagramLine className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-2">
              <DialogTitle className="text-base font-bold text-neutral-900">
                Instagram Scrape Results
              </DialogTitle>
              <Badge variant="secondary" className="text-[11px] font-mono px-2 py-0.5">
                @{handle.replace(/^@/, '')}
              </Badge>
            </div>
          </div>
        </div>

        {/* Toolbar: Select All / Deselect All + Format Filter Tabs */}
        <div className="px-6 py-2.5 border-b border-neutral-100 bg-white flex flex-wrap items-center justify-between gap-3 shrink-0 text-xs">
          {/* Left: Selection Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleToggleSelectAll}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-200 hover:bg-neutral-50 font-medium text-neutral-700 transition cursor-pointer"
            >
              <div
                className={`w-4 h-4 rounded flex items-center justify-center transition-colors ${
                  isCurrentTabAllSelected
                    ? 'bg-neutral-900 text-white'
                    : isNoneSelectedInTab
                    ? 'border border-neutral-300'
                    : 'bg-neutral-700 text-white'
                }`}
              >
                {isCurrentTabAllSelected && <RiCheckLine className="w-3 h-3" />}
                {!isCurrentTabAllSelected && !isNoneSelectedInTab && (
                  <span className="w-2 h-0.5 bg-white rounded-xs" />
                )}
              </div>
              <span>{isCurrentTabAllSelected ? 'Deselect All' : 'Select All'}</span>
            </button>

            <span className="text-neutral-400">|</span>

            <span className="text-neutral-600 font-medium">
              Selected:{' '}
              <strong className="text-neutral-900 font-bold">
                {selectedIds.length}
              </strong>{' '}
              of {items.length}
            </span>
          </div>

          {/* Right: Format Filter Tabs (Grid Posts default, Vertical Stories separated) */}
          <div className="flex items-center gap-1 bg-neutral-100 p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setFilterType('Grid')}
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-md text-xs font-medium transition cursor-pointer ${
                filterType === 'Grid'
                  ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <RiLayoutGridLine className="w-3 h-3" />
              <span>Grid Posts ({gridItems.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setFilterType('Vertical')}
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-md text-xs font-medium transition cursor-pointer ${
                filterType === 'Vertical'
                  ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <RiFilmLine className="w-3 h-3" />
              <span>Vertical Stories ({verticalItems.length})</span>
            </button>
          </div>
        </div>

        {/* Scrollable Card Grid */}
        <div className="flex-1 overflow-y-auto p-6 bg-neutral-50/30">
          {currentTabItems.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-center text-neutral-400">
              <RiInstagramLine className="w-10 h-10 mb-2 stroke-[1.5] text-neutral-300" />
              <p className="text-sm font-medium text-neutral-600">No posts found in this format</p>
              <p className="text-xs text-neutral-400 mt-1">Try switching to the other format tab above.</p>
            </div>
          ) : (
            <div
              className={`grid gap-4 ${
                filterType === 'Vertical'
                  ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'
                  : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
              }`}
            >
              {currentTabItems.map((item, idx) => {
                const isSelected = selectedIds.includes(item.id);
                const isVertical = item.contentType === 'Vertical';

                return (
                  <div
                    key={item.id}
                    onClick={() => toggleSelect(item.id)}
                    className={`group relative rounded-xl border bg-white transition-all duration-150 flex flex-col cursor-pointer select-none ${
                      isSelected
                        ? 'border-neutral-900 ring-2 ring-neutral-900/15 shadow-sm'
                        : 'border-neutral-200 hover:border-neutral-300 hover:shadow-xs opacity-85 hover:opacity-100'
                    }`}
                  >
                    {/* Thumbnail Container */}
                    <div
                      className={`relative w-full bg-neutral-100 overflow-hidden rounded-t-xl ${
                        isVertical ? 'aspect-[9/16]' : 'aspect-[3/4]'
                      }`}
                    >
                      <img
                        src={item.coverImage}
                        alt={`Scraped post ${idx + 1}`}
                        className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                        loading="lazy"
                      />

                      {/* Top Checkbox Badge */}
                      <div className="absolute top-2.5 left-2.5 z-10">
                        <div
                          className={`w-6 h-6 rounded-md flex items-center justify-center transition-all shadow-xs ${
                            isSelected
                              ? 'bg-neutral-950 text-white ring-2 ring-white'
                              : 'bg-white/90 backdrop-blur-xs text-transparent border border-neutral-300 group-hover:border-neutral-500'
                          }`}
                        >
                          <RiCheckLine
                            className={`w-4 h-4 stroke-[2.5] ${
                              isSelected ? 'opacity-100' : 'opacity-0'
                            }`}
                          />
                        </div>
                      </div>

                      {/* Top Right Format Pill */}
                      <div className="absolute top-2.5 right-2.5 z-10">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-black/60 backdrop-blur-xs text-white">
                          {isVertical ? (
                            <>
                              <RiFilmLine className="w-2.5 h-2.5" />
                              <span>Vertical</span>
                            </>
                          ) : (
                            <>
                              <RiLayoutGridLine className="w-2.5 h-2.5" />
                              <span>Grid Post</span>
                            </>
                          )}
                        </span>
                      </div>

                      {/* Hover Overlay for feedback */}
                      <div
                        className={`absolute inset-0 transition-opacity ${
                          isSelected ? 'bg-neutral-900/5' : 'bg-transparent group-hover:bg-black/5'
                        }`}
                      />
                    </div>

                    {/* Card Body */}
                    <div className="p-3 flex-1 flex flex-col justify-between gap-2">
                      <CaptionWithTooltip text={item.title} />

                      {/* Source Link if available (without likes or comments) */}
                      {item.sourceUrl && (
                        <div className="pt-1.5 border-t border-neutral-100 flex items-center justify-end">
                          <a
                            href={item.sourceUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="text-neutral-400 hover:text-neutral-800 transition p-0.5 rounded hover:bg-neutral-100 inline-flex items-center gap-1 text-[11px]"
                            title="Open original post"
                          >
                            <span>Instagram</span>
                            <RiExternalLinkLine className="w-3 h-3" />
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-neutral-100 bg-white flex items-center justify-between gap-3 shrink-0">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onOpenChange(false)}
            className="text-xs text-neutral-600 hover:text-neutral-900"
          >
            Cancel
          </Button>

          <Button
            type="button"
            size="sm"
            disabled={selectedIds.length === 0 || isSubmitting}
            onClick={handleSubmit}
            className="gap-1.5 text-xs bg-neutral-900 hover:bg-neutral-800 text-white font-semibold px-4 h-9 shadow-xs"
          >
            <RiCheckLine className="w-4 h-4" />
            <span>Submit for Review ({selectedIds.length})</span>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
