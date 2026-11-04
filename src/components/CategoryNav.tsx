import React, { useEffect, useRef, useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'pixelarticons/react';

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
          <button
            key={category.id}
            aria-label={`Browse ${category.name} brands`}
            aria-pressed={selectedCategory === category.id}
            onClick={(event) => {
              onSelectCategory(category.id);
              const button = event.currentTarget;
              const container = scrollRef.current;
              if (container) container.scrollTo({ left: button.offsetLeft - (container.clientWidth - button.offsetWidth) / 2, behavior: 'smooth' });
            }}
            className={`inline-flex h-10 items-center gap-2 shrink-0 whitespace-nowrap rounded-full px-4 text-xs font-semibold ${selectedCategory === category.id ? 'hover-fill-dark bg-neutral-950 text-white' : 'hover-fill-light text-neutral-500'}`}
          >
            {category.id === 'all' && <Star width={18} height={18} aria-hidden="true" />}
            {category.name}
          </button>
        ))}
      </div>
      {edges.left && (
        <div className="category-scroll-edge category-scroll-edge-left absolute inset-y-0 left-0 flex items-center pr-5">
          <button aria-label="Previous categories" onClick={() => scrollRef.current?.scrollBy({ left: -280, behavior: 'smooth' })} className="hover-fill-light relative flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white"><ChevronLeft width={20} height={20} aria-hidden="true" /></button>
        </div>
      )}
      {edges.right && (
        <div className="category-scroll-edge category-scroll-edge-right absolute inset-y-0 right-0 flex items-center pl-5">
          <button aria-label="More categories" onClick={() => scrollRef.current?.scrollBy({ left: 280, behavior: 'smooth' })} className="hover-fill-light relative flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white"><ChevronRight width={20} height={20} aria-hidden="true" /></button>
        </div>
      )}
    </nav>
  );
};
