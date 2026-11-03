import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { SlidersHorizontal, Check, Close as X } from 'pixelarticons/react';
import { ReferenceFormat } from '../types';
import { Button03 } from '@/components/ui/pixel-broke-button';

interface FilterBarProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  totalCount?: number;
}

export const FILTER_TABS = ['All', 'Carousels', 'Single Posts', 'Latest', 'Trending'];
const FORMATS: ReferenceFormat[] = ['Carousel', 'Single Post', 'Story', 'Reel / Motion'];
const STYLES = ['Minimalist', 'Dark Mode', 'Clean Typography', 'Bold & Vibrant', 'Brutalist', 'Pastel'];
const COLOR_PALETTES = [
  { name: 'Dark', hex: '#0C0D0E' },
  { name: 'Light', hex: '#FFFFFF' },
  { name: 'Purple', hex: '#AB9FF2' },
  { name: 'Blue', hex: '#3B82F6' },
  { name: 'Green', hex: '#22C55E' },
  { name: 'Orange', hex: '#F97316' }
];

export const FilterBar: React.FC<FilterBarProps> = ({
  activeTab,
  onSelectTab,
  totalCount
}) => {
  const {
    selectedFormats,
    toggleFormatFilter,
    selectedStyles,
    toggleStyleFilter,
    selectedColors,
    toggleColorFilter,
    resetFilters
  } = useAppStore();

  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);

  const activeFiltersCount = 
    selectedFormats.length + 
    selectedStyles.length + 
    selectedColors.length;

  return (
    <div className="w-full pt-3 pb-2">
      {/* Controls Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2 border-b border-neutral-200/60 dark:border-neutral-800/60">
        
        {/* Left: View & Sort Tabs with Solid Underline for Active Tab */}
        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <Button03
                key={tab}
                variant="unstyled"
                onClick={() => onSelectTab(tab)}
                className={`text-xs sm:text-sm relative py-2 shrink-0 ${
                  isActive
                    ? 'font-bold text-neutral-900 dark:text-neutral-50'
                    : 'font-medium text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200'
                }`}
              >
                <span>{tab}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-neutral-900 dark:bg-neutral-50" />
                )}
              </Button03>
            );
          })}
        </div>

        {/* Right: Item Count + Filter Button */}
        <div className="flex items-center gap-3 shrink-0">
          {totalCount !== undefined && (
            <span className="text-xs text-neutral-500 dark:text-neutral-400 font-medium hidden md:inline">
              {totalCount} {totalCount === 1 ? 'reference' : 'references'}
            </span>
          )}

          <Button03
            onClick={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
            variant={isFilterPanelOpen || activeFiltersCount > 0 ? 'primary' : 'secondary'}
            size="sm"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 mr-1" />
            <span>Filter</span>
            {activeFiltersCount > 0 && (
              <span className="ml-1.5 px-1 py-0.5 bg-blue-600 text-white text-[10px] font-bold">
                {activeFiltersCount}
              </span>
            )}
          </Button03>
        </div>

      </div>

      {/* Expandable Advanced Filter Panel */}
      {isFilterPanelOpen && (
        <div className="mt-4 p-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-lg animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="flex flex-wrap items-center justify-between gap-6">
            
            {/* Formats */}
            <div>
              <span className="text-xs font-semibold text-neutral-400 block mb-2">Format</span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {FORMATS.map((f) => {
                  const isSel = selectedFormats.includes(f);
                  return (
                    <Button03
                      key={f}
                      onClick={() => toggleFormatFilter(f)}
                      variant={isSel ? 'primary' : 'secondary'}
                      size="sm"
                    >
                      {f}
                    </Button03>
                  );
                })}
              </div>
            </div>

            {/* Styles */}
            <div>
              <span className="text-xs font-semibold text-neutral-400 block mb-2">Style</span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {STYLES.map((s) => {
                  const isSel = selectedStyles.includes(s);
                  return (
                    <Button03
                      key={s}
                      onClick={() => toggleStyleFilter(s)}
                      variant={isSel ? 'primary' : 'secondary'}
                      size="sm"
                    >
                      {s}
                    </Button03>
                  );
                })}
              </div>
            </div>

            {/* Colors */}
            <div>
              <span className="text-xs font-semibold text-neutral-400 block mb-2">Colors</span>
              <div className="flex items-center gap-2">
                {COLOR_PALETTES.map((c) => {
                  const isSel = selectedColors.includes(c.hex);
                  return (
                    <Button03
                      key={c.hex}
                      variant="unstyled"
                      onClick={() => toggleColorFilter(c.hex)}
                      style={{ backgroundColor: c.hex }}
                      aria-label={`Color ${c.name}`}
                      className={`w-6 h-6 rounded-full border transition flex items-center justify-center ${
                        isSel ? 'ring-2 ring-blue-500 ring-offset-2' : 'border-neutral-300 dark:border-neutral-700'
                      }`}
                    >
                      {isSel && <Check className={`w-3.5 h-3.5 ${c.hex === '#FFFFFF' ? 'text-black' : 'text-white'}`} />}
                    </Button03>
                  );
                })}
              </div>
            </div>

            {/* Reset */}
            {activeFiltersCount > 0 && (
              <Button03
                onClick={resetFilters}
                variant="link"
                size="sm"
                className="flex items-center gap-1 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline"
              >
                <X className="w-3.5 h-3.5" />
                <span>Reset all</span>
              </Button03>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
