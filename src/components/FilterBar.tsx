import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { ReferenceFormat, ReferenceIndustry } from '../types';
import { X, Check, ChevronDown } from 'lucide-react';

const FORMATS: ReferenceFormat[] = ['Carousel', 'Single Post', 'Story', 'Reel / Motion'];
const INDUSTRIES: ReferenceIndustry[] = ['SaaS', 'Fintech', 'E-Commerce', 'Fashion', 'F&B', 'Healthcare', 'Agency', 'Creator'];
const STYLES = ['Minimalist', 'Dark Mode', 'Clean Typography', 'Bold & Vibrant', 'Brutalist', 'Pastel', 'Monochrome'];
const COLOR_PALETTES = [
  { name: 'Dark', hex: '#0C0D0E' },
  { name: 'Light', hex: '#FFFFFF' },
  { name: 'Indigo', hex: '#5E6AD2' },
  { name: 'Coral', hex: '#FF6363' },
  { name: 'Teal', hex: '#2ECC71' },
  { name: 'Gold', hex: '#FFD700' },
  { name: 'Pink', hex: '#FF365D' }
];

export const FilterBar: React.FC = () => {
  const {
    selectedFormats,
    toggleFormatFilter,
    selectedIndustries,
    toggleIndustryFilter,
    selectedStyles,
    toggleStyleFilter,
    selectedColors,
    toggleColorFilter,
    resetFilters
  } = useAppStore();

  const [isIndustryDropdownOpen, setIsIndustryDropdownOpen] = useState(false);

  const activeFiltersCount = 
    selectedFormats.length + 
    selectedIndustries.length + 
    selectedStyles.length + 
    selectedColors.length;

  return (
    <div className="w-full bg-white dark:bg-neutral-900/90 border-b border-neutral-200/80 dark:border-neutral-800/80 py-3 sticky top-16 z-30 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
        
        {/* Scrollable Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 flex-1">
          
          {/* Format Chips */}
          <div className="flex items-center gap-1.5 shrink-0 pr-2 border-r border-neutral-200 dark:border-neutral-800">
            <button
              onClick={() => {
                if (selectedFormats.length > 0) {
                  // clear format filters
                  selectedFormats.forEach(f => toggleFormatFilter(f));
                }
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${
                selectedFormats.length === 0
                  ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700'
              }`}
            >
              All Formats
            </button>

            {FORMATS.map((format) => {
              const isSelected = selectedFormats.includes(format);
              return (
                <button
                  key={format}
                  onClick={() => toggleFormatFilter(format)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition shrink-0 flex items-center gap-1 ${
                    isSelected
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
                      : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700'
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3" />}
                  <span>{format}</span>
                </button>
              );
            })}
          </div>

          {/* Industry Dropdown Chip */}
          <div className="relative shrink-0">
            <button
              onClick={() => setIsIndustryDropdownOpen(!isIndustryDropdownOpen)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition flex items-center gap-1.5 border ${
                selectedIndustries.length > 0
                  ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300'
                  : 'border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-750'
              }`}
            >
              <span>Industry</span>
              {selectedIndustries.length > 0 && (
                <span className="w-4 h-4 rounded-full bg-brand-500 text-white flex items-center justify-center text-[10px]">
                  {selectedIndustries.length}
                </span>
              )}
              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </button>

            {isIndustryDropdownOpen && (
              <div 
                className="absolute left-0 mt-2 w-48 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl shadow-xl py-1.5 z-40 animate-in fade-in zoom-in-95"
                onMouseLeave={() => setIsIndustryDropdownOpen(false)}
              >
                <div className="px-3 py-1 text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
                  Filter by Industry
                </div>
                {INDUSTRIES.map((ind) => {
                  const isChecked = selectedIndustries.includes(ind);
                  return (
                    <button
                      key={ind}
                      onClick={() => toggleIndustryFilter(ind)}
                      className="w-full flex items-center justify-between px-3 py-1.5 text-xs text-left hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
                    >
                      <span>{ind}</span>
                      {isChecked && <Check className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Style Tags Chips */}
          <div className="flex items-center gap-1.5 shrink-0 pl-1">
            {STYLES.slice(0, 4).map((style) => {
              const isSelected = selectedStyles.includes(style);
              return (
                <button
                  key={style}
                  onClick={() => toggleStyleFilter(style)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition shrink-0 ${
                    isSelected
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                      : 'border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:border-neutral-400'
                  }`}
                >
                  {style}
                </button>
              );
            })}
          </div>

          {/* Color Palette Dots */}
          <div className="flex items-center gap-1.5 shrink-0 pl-2 border-l border-neutral-200 dark:border-neutral-800">
            {COLOR_PALETTES.map((color) => {
              const isSelected = selectedColors.includes(color.hex);
              return (
                <button
                  key={color.hex}
                  onClick={() => toggleColorFilter(color.hex)}
                  title={color.name}
                  style={{ backgroundColor: color.hex }}
                  className={`w-5 h-5 rounded-full border transition transform hover:scale-110 flex items-center justify-center ${
                    isSelected 
                      ? 'ring-2 ring-brand-500 ring-offset-2 dark:ring-offset-neutral-900 border-transparent' 
                      : 'border-neutral-300 dark:border-neutral-600'
                  }`}
                >
                  {isSelected && (
                    <Check 
                      className={`w-3 h-3 ${color.hex === '#FFFFFF' ? 'text-neutral-900' : 'text-white'}`} 
                    />
                  )}
                </button>
              );
            })}
          </div>

        </div>

        {/* Clear/Reset button */}
        {activeFiltersCount > 0 && (
          <button
            onClick={resetFilters}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-full transition shrink-0"
          >
            <X className="w-3.5 h-3.5" />
            <span>Reset filters ({activeFiltersCount})</span>
          </button>
        )}

      </div>
    </div>
  );
};
