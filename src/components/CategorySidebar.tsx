import React from 'react';
import { Star, Leaf as Flower2, Wallet, Cake, Cpu, Shirt, Home, BookOpen as GraduationCap, Gamepad as Gamepad2 } from 'pixelarticons/react';
import { ReferenceCategory } from '../types';
import { Button03 } from '@/components/ui/pixel-broke-button';

export interface CategoryItem {
  id: ReferenceCategory | 'all';
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  isNew?: boolean;
}

export const CATEGORIES: CategoryItem[] = [
  { id: 'all', name: 'For You', icon: Star },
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
          <Button03
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            variant={isSelected ? 'selected' : 'ghost'}
            size="md"
            className="w-full justify-start text-left px-3.5 mb-1"
          >
            {/* Category Icon */}
            <IconComponent 
              className={`w-5 h-5 shrink-0 transition-colors mr-3 ${
                isSelected 
                  ? 'text-white dark:text-black' 
                  : 'text-neutral-500'
              }`} 
            />

            {/* Category Name */}
            <span className="truncate flex-1">
              {cat.name}
            </span>

            {/* NEW Badge */}
            {cat.isNew && (
              <span className={`shrink-0 ml-2 px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wider transition ${
                isSelected
                  ? 'border border-white/60 text-white'
                  : 'border border-blue-500 text-blue-500'
              }`}>
                NEW
              </span>
            )}
          </Button03>
        );
      })}
    </nav>
  );
};
