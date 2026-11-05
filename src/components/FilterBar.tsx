import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { RiEqualizerLine as SlidersHorizontal, RiCheckLine as Check, RiCloseLine as X } from '@remixicon/react';
import { ReferenceFormat } from '../types';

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
              <button
                key={tab}
                onClick={() => onSelectTab(tab)}
                className={`text-xs sm:text-sm transition-all relative py-2 shrink-0 ${
                  isActive
                    ? 'font-bold text-neutral-900 dark:text-neutral-50'
                    : 'font-medium text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200'
                }`}
              >
                <span>{tab}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-neutral-900 dark:bg-neutral-50 rounded-full" />
                )}
              </button>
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

          <button
            onClick={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
              isFilterPanelOpen || activeFiltersCount > 0
                ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 border-neutral-900 dark:border-white'
                : 'bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800/80'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filter</span>
            {activeFiltersCount > 0 && (
              <span className="ml-1 w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] flex items-center justify-center font-bold">
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>

      </div>

      {/* Expandable Advanced Filter Panel */}
      {isFilterPanelOpen && (
        <div className="mt-4 p-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="flex flex-wrap items-center justify-between gap-6">
            
            {/* Formats */}
            <div>
              <span className="text-xs font-semibold text-neutral-400 block mb-2">Format</span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {FORMATS.map((f) => {
                  const isSel = selectedFormats.includes(f);
                  return (
                    <button
                      key={f}
                      onClick={() => toggleFormatFilter(f)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                        isSel
                          ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                          : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200'
                      }`}
                    >
                      {f}
                    </button>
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
                    <button
                      key={s}
                      onClick={() => toggleStyleFilter(s)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                        isSel
                          ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                          : 'border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800'
                      }`}
                    >
                      {s}
                    </button>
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
                    <button
                      key={c.hex}
                      onClick={() => toggleColorFilter(c.hex)}
                      style={{ backgroundColor: c.hex }}
                      aria-label={`Color ${c.name}`}
                      className={`w-6 h-6 rounded-full border transition flex items-center justify-center ${
                        isSel ? 'ring-2 ring-blue-500 ring-offset-2' : 'border-neutral-300 dark:border-neutral-700'
                      }`}
                    >
                      {isSel && <Check className={`w-3.5 h-3.5 ${c.hex === '#FFFFFF' ? 'text-black' : 'text-white'}`} />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Reset */}
            {activeFiltersCount > 0 && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-1 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline"
              >
                <X className="w-3.5 h-3.5" />
                <span>Reset all</span>
              </button>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
