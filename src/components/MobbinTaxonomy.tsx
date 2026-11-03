import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Grid2x22 as Layers } from 'pixelarticons/react';
import { Button03 } from '@/components/ui/pixel-broke-button';

export interface TaxonomyGroup {
  title: string;
  items: string[];
}

export const REFERENCY_TAXONOMY: TaxonomyGroup[] = [
  {
    title: 'Curated Industries',
    items: [
      'Skincare & Beauty',
      'Finance',
      'F&B',
      'Tech',
      'Fashion & Lifestyle',
      'Home & Living',
      'Education',
      'Esport'
    ]
  },
  {
    title: 'Post Formats',
    items: [
      'Carousel',
      'Single Post',
      'Story',
      'Reel / Motion',
      'Grid Preview'
    ]
  },
  {
    title: 'Visual Styles',
    items: [
      'Minimalist',
      'Bold & Vibrant',
      'Clean Typography',
      'Pastel',
      'Dark Mode'
    ]
  },
  {
    title: 'Content Themes',
    items: [
      'Product Launch',
      'Educational Guide',
      'Brand Identity',
      'Promotional Campaign',
      'Testimonial'
    ]
  }
];

interface MobbinTaxonomyProps {
  selectedItem: string | null;
  onSelectItem: (item: string) => void;
}

export const MobbinTaxonomy: React.FC<MobbinTaxonomyProps> = ({ selectedItem, onSelectItem }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full border-b border-neutral-200/70 dark:border-neutral-800/70 py-3">
      {/* Header toggle for Directory */}
      <div className="flex items-center justify-between">
        <Button03
          variant="ghost"
          size="sm"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 text-xs font-semibold text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition py-1"
        >
          <Layers className="w-3.5 h-3.5 text-blue-600" />
          <span>Explore Taxonomy Directory</span>
          {selectedItem && (
            <span className="ml-1.5 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-bold text-[10px]">
              Active: {selectedItem}
            </span>
          )}
          {isOpen ? <ChevronUp className="w-3.5 h-3.5 ml-1" /> : <ChevronDown className="w-3.5 h-3.5 ml-1" />}
        </Button03>

        {selectedItem && (
          <Button03
            variant="link"
            size="sm"
            onClick={() => onSelectItem(selectedItem)}
            className="text-[11px] font-medium text-rose-600 dark:text-rose-400 hover:underline"
          >
            Clear taxonomy filter
          </Button03>
        )}
      </div>

      {/* Expandable 4-Column Directory */}
      {isOpen && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-6 pt-5 pb-3 animate-in fade-in duration-200">
          {REFERENCY_TAXONOMY.map((group) => (
            <div key={group.title} className="flex flex-col">
              <h3 className="text-xs font-bold text-neutral-400 dark:text-neutral-500 mb-2.5 tracking-wide uppercase">
                {group.title}
              </h3>
              <ul className="space-y-1.5">
                {group.items.map((item) => {
                  const isActive = selectedItem === item;
                  return (
                    <li key={item}>
                      <Button03
                        variant="unstyled"
                        onClick={() => onSelectItem(item)}
                        className={`text-left text-xs sm:text-sm transition-colors block leading-tight ${
                          isActive
                            ? 'font-bold text-blue-600 dark:text-blue-400 underline underline-offset-4'
                            : 'font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:underline'
                        }`}
                      >
                        {item}
                      </Button03>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
