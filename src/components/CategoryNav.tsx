import React, { useEffect, useRef, useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'pixelarticons/react';
import { Button03 } from '@/components/ui/pixel-broke-button';

export const REFERENCY_CATEGORIES = [
  { id: 'all', name: 'For You' },
  { id: 'Skincare & Beauty', name: 'Skincare & Beauty' },
  { id: 'Finance', name: 'Finance' },
  { id: 'F&B', name: 'F&B' },
  { id: 'Tech', name: 'Tech' },
  { id: 'Fashion & Lifestyle', name: 'Fashion & Lifestyle' },
  { id: 'Home & Living', name: 'Home & Living' },
  { id: 'Services', name: 'Services' },
  { id: 'Creative Agency', name: 'Creative Agency' },
  { id: 'Education', name: 'Education' },
  { id: 'Organisation', name: 'Organisation' },
  { id: 'Esport', name: 'Esport' },
  { id: 'Sport', name: 'Sport' },
  { id: 'Transportation', name: 'Transportation' },
  { id: 'Artificial Intelligence', name: 'Artificial Intelligence' },
];

interface CategoryNavProps {
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

export const CategoryNav: React.FC<CategoryNavProps> = ({ selectedCategory, onSelectCategory }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ left: false, right: false });

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;
    const update = () => setEdges({ left: element.scrollLeft > 2, right: element.scrollLeft + element.clientWidth < element.scrollWidth - 2 });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener('scroll', update, { passive: true });
    update();
    return () => { observer.disconnect(); element.removeEventListener('scroll', update); };
  }, []);

  return (
    <nav aria-label="Business categories" className="relative min-w-0 flex-1">
      <div ref={scrollRef} className="no-scrollbar flex items-center gap-1 overflow-x-auto py-1">
        {REFERENCY_CATEGORIES.map((category) => (
          <Button03
            key={category.id}
            aria-label={`Browse ${category.name} brands`}
            aria-pressed={selectedCategory === category.id}
            onClick={(event) => {
              onSelectCategory(category.id);
              const button = event.currentTarget;
              const container = scrollRef.current;
              if (container) container.scrollTo({ left: button.offsetLeft - (container.clientWidth - button.offsetWidth) / 2, behavior: 'smooth' });
            }}
            variant={selectedCategory === category.id ? 'primary' : 'ghost'}
            size="md"
            className="shrink-0 whitespace-nowrap"
          >
            {category.id === 'all' && <Star width={18} height={18} aria-hidden="true" />}
            {category.name}
          </Button03>
        ))}
      </div>
      {edges.left && (
        <div className="category-scroll-edge category-scroll-edge-left absolute inset-y-0 left-0 flex items-center pr-5">
          <Button03
            aria-label="Previous categories"
            onClick={() => scrollRef.current?.scrollBy({ left: -280, behavior: 'smooth' })}
            variant="secondary"
            size="icon-sm"
            className="relative h-9 w-9"
          >
            <ChevronLeft width={18} height={18} aria-hidden="true" />
          </Button03>
        </div>
      )}
      {edges.right && (
        <div className="category-scroll-edge category-scroll-edge-right absolute inset-y-0 right-0 flex items-center pl-5">
          <Button03
            aria-label="More categories"
            onClick={() => scrollRef.current?.scrollBy({ left: 280, behavior: 'smooth' })}
            variant="secondary"
            size="icon-sm"
            className="relative h-9 w-9"
          >
            <ChevronRight width={18} height={18} aria-hidden="true" />
          </Button03>
        </div>
      )}
    </nav>
  );
};
