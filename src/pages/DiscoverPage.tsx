import React, { useMemo } from 'react';
import { useAppStore } from '../store/useAppStore';
import { FilterBar } from '../components/FilterBar';
import { ReferenceCard } from '../components/ReferenceCard';
import { GuestGatedOverlay } from '../components/GuestGatedOverlay';
import { Sparkles, SearchX, RotateCcw } from 'lucide-react';

export const DiscoverPage: React.FC = () => {
  const {
    references,
    userRole,
    searchQuery,
    selectedFormats,
    selectedIndustries,
    selectedStyles,
    selectedColors,
    resetFilters
  } = useAppStore();

  // Filter references based on status, search, and active multi-category filters
  const filteredReferences = useMemo(() => {
    return references.filter((ref) => {
      // 1. Must be approved for public Discover Wall
      if (ref.status !== 'approved') return false;

      // 2. Search query (title, creator, format, industry, tags)
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesTitle = ref.title.toLowerCase().includes(query);
        const matchesCreator = 
          ref.creator.name.toLowerCase().includes(query) || 
          ref.creator.handle.toLowerCase().includes(query);
        const matchesFormat = ref.format.toLowerCase().includes(query);
        const matchesIndustry = ref.industry.toLowerCase().includes(query);
        const matchesTags = ref.style.some((s) => s.toLowerCase().includes(query));

        if (!matchesTitle && !matchesCreator && !matchesFormat && !matchesIndustry && !matchesTags) {
          return false;
        }
      }

      // 3. Format filter (OR within formats)
      if (selectedFormats.length > 0) {
        if (!selectedFormats.includes(ref.format)) return false;
      }

      // 4. Industry filter (OR within industries)
      if (selectedIndustries.length > 0) {
        if (!selectedIndustries.includes(ref.industry)) return false;
      }

      // 5. Style filter (OR within styles)
      if (selectedStyles.length > 0) {
        const hasMatchingStyle = ref.style.some((s) => selectedStyles.includes(s));
        if (!hasMatchingStyle) return false;
      }

      // 6. Color filter
      if (selectedColors.length > 0) {
        const hasMatchingColor = ref.colors.some((c) => selectedColors.includes(c));
        if (!hasMatchingColor) return false;
      }

      return true;
    });
  }, [references, searchQuery, selectedFormats, selectedIndustries, selectedStyles, selectedColors]);

  // Teaser split: In Guest mode, first 8 items are accessible, rest are blurred
  const GUEST_TEASER_LIMIT = 8;
  const isGuest = userRole === 'Guest';

  const accessibleItems = isGuest 
    ? filteredReferences.slice(0, GUEST_TEASER_LIMIT)
    : filteredReferences;

  const gatedItems = isGuest && filteredReferences.length > GUEST_TEASER_LIMIT
    ? filteredReferences.slice(GUEST_TEASER_LIMIT, GUEST_TEASER_LIMIT + 8)
    : [];

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0B0C0E] pb-24">
      {/* Sticky Filter Bar */}
      <FilterBar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        
        {/* Discover Header Info */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 flex items-center gap-2">
              <span>Curated Design References</span>
              <span className="text-xs font-normal px-2.5 py-0.5 rounded-full bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
                {filteredReferences.length} items
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
              Top performing social carousels, mobile UI layouts, and brand visual identities.
            </p>
          </div>

          {isGuest && (
            <div className="flex items-center gap-1.5 text-xs text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-950/40 px-3 py-1.5 rounded-lg border border-brand-200/50 dark:border-brand-800/50 self-start sm:self-auto">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Guest Preview: Showing first {Math.min(filteredReferences.length, GUEST_TEASER_LIMIT)} references</span>
            </div>
          )}
        </div>

        {/* Empty State */}
        {filteredReferences.length === 0 ? (
          <div className="py-24 text-center flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-2xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-400 mb-4">
              <SearchX className="w-8 h-8" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-neutral-100">
              No references found
            </h3>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-sm">
              We couldn't find any design references matching your current search or filter combination.
            </p>
            <button
              onClick={resetFilters}
              className="mt-5 flex items-center gap-2 px-4 py-2 bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 text-xs sm:text-sm font-semibold rounded-xl shadow-sm transition"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset all filters</span>
            </button>
          </div>
        ) : (
          <div>
            {/* Masonry / Grid of Accessible References */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {accessibleItems.map((ref) => (
                <ReferenceCard key={ref.id} reference={ref} isGated={false} />
              ))}
            </div>

            {/* Gated items + Mobbin overlay for Guest */}
            {isGuest && gatedItems.length > 0 && (
              <div className="relative mt-4 sm:mt-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 pointer-events-none select-none">
                  {gatedItems.map((ref) => (
                    <ReferenceCard key={ref.id} reference={ref} isGated={true} />
                  ))}
                </div>
                <GuestGatedOverlay />
              </div>
            )}
          </div>
        )}

      </main>
    </div>
  );
};
