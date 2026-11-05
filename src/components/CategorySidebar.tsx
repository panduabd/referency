import React from 'react';
import { 
  RiLeafLine as Flower2, 
  RiWalletLine as Wallet, 
  RiCakeLine as Cake, 
  RiCpuLine as Cpu, 
  RiShirtLine as Shirt, 
  RiHomeLine as Home, 
  RiGraduationCapLine as GraduationCap, 
  RiGamepadLine as Gamepad2 
} from '@remixicon/react';
import { PixelStar } from './PixelStar';
import { ReferenceCategory } from '../types';

export interface CategoryItem {
  id: ReferenceCategory | 'all';
  name: string;
  icon: React.ElementType<{ className?: string; size?: string | number }>;
  isNew?: boolean;
}

export const CATEGORIES: CategoryItem[] = [
  { id: 'all', name: 'For You', icon: PixelStar },
  { id: 'Skincare & Beauty', name: 'Skincare & Beauty', icon: Flower2, isNew: true },
  { id: 'Finance', name: 'Finance', icon: Wallet },
  { id: 'F&B', name: 'F&B', icon: Cake },
  { id: 'Tech', name: 'Tech', icon: Cpu, isNew: true },
  { id: 'Fashion & Lifestyle', name: 'Fashion & Lifestyle', icon: Shirt },
  { id: 'Home & Living', name: 'Home & Living', icon: Home },
  { id: 'Education', name: 'Education', icon: GraduationCap, isNew: true },
  { id: 'Esport', name: 'Esport', icon: Gamepad2 }
];

interface CategorySidebarProps {
  selectedCategory: string; // 'all' or ReferenceCategory
  onSelectCategory: (categoryId: string) => void;
}

export const CategorySidebar: React.FC<CategorySidebarProps> = ({
  selectedCategory,
  onSelectCategory
}) => {
  return (
    <nav className="w-full space-y-1.5" aria-label="Brand Categories">
      {CATEGORIES.map((cat) => {
        const IconComponent = cat.icon;
        const isSelected = selectedCategory === cat.id;

        return (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`w-full group flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-sm transition-all duration-150 text-left ${
              isSelected
                ? 'bg-[#EEF5FF] dark:bg-blue-950/40 text-[#2563EB] dark:text-[#60A5FA] font-semibold'
                : 'text-slate-700 dark:text-neutral-300 hover:text-slate-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800/60 font-medium'
            }`}
          >
            {/* Category Icon */}
            <IconComponent
              className={`w-5 h-5 shrink-0 transition-colors ${
                isSelected
                  ? 'text-[#2563EB] dark:text-[#60A5FA]'
                  : 'text-slate-500 dark:text-neutral-400 group-hover:text-slate-700 dark:group-hover:text-neutral-200'
              }`}
            />

            {/* Category Name */}
            <span className="truncate flex-1">
              {cat.name}
            </span>

            {/* NEW Badge (Image 1 style) */}
            {cat.isNew && (
              <span className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wider transition ${
                isSelected
                  ? 'border border-[#2563EB] dark:border-blue-400 text-[#2563EB] dark:text-blue-400 bg-white/70 dark:bg-blue-900/40'
                  : 'border border-[#2563EB] dark:border-blue-500 text-[#2563EB] dark:text-blue-400'
              }`}>
                NEW
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
};
