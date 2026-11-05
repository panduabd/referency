import React, { useEffect, useMemo, useRef, useState } from 'react';
import { RiSearchLine as Search } from '@remixicon/react';
import { useAppStore } from '../store/useAppStore';
import { CategoryNav } from '../components/CategoryNav';
import { ReferenceCard } from '../components/ReferenceCard';
import { DiscoverFooter } from '../components/DiscoverFooter';
import { Dropdown } from '../components/Dropdown';

const ROWS_PER_LOAD = 10;
const AUTO_LOADS_PER_CYCLE = 3;
const LOADING_DELAY = 650;
const GUEST_PREVIEW_LIMIT = 8;
const getColumnCount = () => window.matchMedia('(min-width: 1280px)').matches ? 4
  : window.matchMedia('(min-width: 1024px)').matches ? 3
  : window.matchMedia('(min-width: 480px)').matches ? 2 : 1;
const SORT_OPTIONS = [
  { value: 'popular', label: 'Popular' },
  { value: 'latest', label: 'Latest' },
] as const;

export const DiscoverPage: React.FC = () => {
  const { references, userRole, searchQuery, setSearchQuery } = useAppStore();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sort, setSort] = useState<'popular' | 'latest'>('popular');
  const [columns, setColumns] = useState(getColumnCount);
  const [page, setPage] = useState({ key: '', batches: 1, autoLoads: 0, loading: false });
  const [categoriesHidden, setCategoriesHidden] = useState(false);
  const categoriesRef = useRef<HTMLElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let previousY = window.scrollY;
    let distance = 0;
    let frame = 0;

    const update = () => {
      frame = 0;
      // Ignore elastic overscroll at either end of the page.
      const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const currentY = Math.min(maxY, Math.max(0, window.scrollY));
      const delta = currentY - previousY;
      previousY = currentY;

      if (currentY <= 24) {
        distance = 0;
        setCategoriesHidden(false);
        return;
      }
      if (!delta) return;

      distance = Math.sign(delta) === Math.sign(distance) ? distance + delta : delta;
      if (Math.abs(distance) < 8) return;

      setCategoriesHidden(distance > 0 && currentY > (categoriesRef.current?.offsetHeight ?? 112));
      distance = 0;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const queries = [480, 1024, 1280].map((width) => window.matchMedia(`(min-width: ${width}px)`));
    const update = () => setColumns(getColumnCount());
    queries.forEach((query) => query.addEventListener('change', update));
    return () => queries.forEach((query) => query.removeEventListener('change', update));
  }, []);

  const filteredReferences = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return references.filter((reference) => {
      if (reference.status !== 'approved') return false;
      if (selectedCategory !== 'all' && reference.category !== selectedCategory) return false;
      return !query || [reference.brand.name, reference.category, reference.title, ...reference.style].some((value) => value.toLowerCase().includes(query));
    }).sort((a, b) => sort === 'popular'
      ? (b.likesCount || 0) - (a.likesCount || 0)
      : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [references, searchQuery, selectedCategory, sort]);

  const resultsKey = JSON.stringify([searchQuery, selectedCategory, sort]);
  const activePage = page.key === resultsKey ? page : { batches: 1, autoLoads: 0, loading: false };
  const visibleCount = activePage.batches * columns * ROWS_PER_LOAD;
  const hasMore = visibleCount < filteredReferences.length;
  const isLoading = activePage.loading;
  const isPaused = activePage.autoLoads >= AUTO_LOADS_PER_CYCLE;

  useEffect(() => {
    setPage({ key: resultsKey, batches: 1, autoLoads: 0, loading: false });
  }, [resultsKey]);

  // Cancel in-flight mock requests when the search, category or sort changes.
  useEffect(() => {
    if (!isLoading) return;
    const timer = window.setTimeout(() => {
      setPage((current) => current.key === resultsKey ? {
        ...current, batches: current.batches + 1, autoLoads: current.autoLoads + 1, loading: false,
      } : current);
    }, LOADING_DELAY);
    return () => window.clearTimeout(timer);
  }, [isLoading, resultsKey]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasMore || isPaused || isLoading) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setPage((current) => {
          const next = current.key === resultsKey ? current : { key: resultsKey, batches: 1, autoLoads: 0, loading: false };
          return next.loading || next.autoLoads >= AUTO_LOADS_PER_CYCLE ? next : { ...next, loading: true };
        });
      }
    }, { rootMargin: '200px' });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, visibleCount, resultsKey, isPaused, isLoading]);

  return (
    <div className="flex min-h-[calc(100vh-96px)] flex-col bg-white text-neutral-950">
      <section ref={categoriesRef} aria-label="Browse references" aria-hidden={categoriesHidden || undefined} data-hidden={categoriesHidden} className="discover-categories sticky top-[var(--navbar-height,96px)] z-30 border-none shadow-none">
        <div className="site-container flex items-center gap-4 py-7 sm:gap-7 sm:py-8">
          <Dropdown label="Sort references" value={sort} options={SORT_OPTIONS} onChange={setSort} />
          <span aria-hidden="true" className="h-6 w-px shrink-0 bg-white/20" />
          <CategoryNav selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
        </div>
      </section>
      <main className="site-container w-full flex-1 pt-6 pb-16 sm:pt-8 sm:pb-24">
        <h1 className="sr-only">Discover curated brand design references</h1>

        {filteredReferences.length ? (
          <>
            <div aria-label="Brand references" aria-busy={isLoading} data-loaded-rows={activePage.batches * ROWS_PER_LOAD} className="grid grid-cols-1 gap-x-6 gap-y-10 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredReferences.slice(0, visibleCount).map((reference, index) => (
                <ReferenceCard key={reference.id} reference={reference} isGated={userRole === 'Guest' && index >= GUEST_PREVIEW_LIMIT} />
              ))}
            </div>
            {hasMore && (
              <div ref={sentinelRef} className="flex h-32 items-center justify-center" aria-label="Load more references">
                {isPaused ? (
                  <button onClick={() => setPage({ key: resultsKey, batches: activePage.batches, autoLoads: 0, loading: true })} className="hover-fill-dark rounded-full bg-neutral-950 px-8 py-3.5 text-sm font-semibold text-white">Show more</button>
                ) : isLoading ? (
                  <span role="status" aria-live="polite" className="text-xs text-neutral-500">Loading more…</span>
                ) : null}
              </div>
            )}
            <p role="status" className="sr-only">Showing {Math.min(visibleCount, filteredReferences.length)} of {filteredReferences.length} brand references</p>
          </>
        ) : (
          <div className="flex min-h-[45vh] flex-col items-center justify-center text-center">
            <Search size={28} className="mb-5 text-neutral-400" aria-hidden="true" />
            <h2 className="text-lg font-semibold">No references found</h2>
            <p className="mt-2 text-sm text-neutral-500">Try another brand or business category.</p>
            <button onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }} className="hover-fill-dark mt-6 rounded-full bg-neutral-950 px-6 py-3 text-xs font-semibold text-white">Reset filters</button>
          </div>
        )}
      </main>
      {(isPaused || !hasMore) && (
        <DiscoverFooter onBrowse={(nextSort) => {
          setSelectedCategory('all');
          setSearchQuery('');
          setSort(nextSort);
          setPage({ key: '', batches: 1, autoLoads: 0, loading: false });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }} />
      )}
    </div>
  );
};
