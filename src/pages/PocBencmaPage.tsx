import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BENCMA_POC_CATEGORIES,
  BENCMA_POC_ITEMS,
  BencmaPocItem,
} from '../lib/bencmaPocData';
import { ReferenceCategory } from '../types';
import {
  RiArrowLeftLine,
  RiCheckLine,
  RiCodeSSlashLine,
  RiDownloadLine,
  RiExternalLinkLine,
  RiFileCopyLine,
  RiFolderLine,
  RiSearchLine,
  RiCloseLine,
  RiDatabase2Line,
} from '@remixicon/react';

export const PocBencmaPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ReferenceCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedRowId, setExpandedRowId] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<{ item: BencmaPocItem; index: number } | null>(null);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { All: BENCMA_POC_ITEMS.length };
    for (const cat of BENCMA_POC_CATEGORIES) {
      map[cat] = BENCMA_POC_ITEMS.filter((item) => item.category === cat).length;
    }
    return map;
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BENCMA_POC_ITEMS.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.brand.name.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.brand.description || '').toLowerCase().includes(q) ||
        item.style.some((s) => s.toLowerCase().includes(q)) ||
        item.pocMeta.mediaFiles.some((m) => m.filename.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  const totalAllImages = useMemo(
    () => BENCMA_POC_ITEMS.reduce((sum, item) => sum + item.pocMeta.mediaFiles.length, 0),
    []
  );
  const totalAllAssets = totalAllImages + BENCMA_POC_ITEMS.length;

  const totalFilteredImages = useMemo(
    () => filteredItems.reduce((sum, item) => sum + item.pocMeta.mediaFiles.length, 0),
    [filteredItems]
  );

  const toCleanReferencyPayload = (items: BencmaPocItem[]) =>
    items.map(({ pocMeta: _pocMeta, ...referenceItem }) => referenceItem);

  const handleCopyJson = async (key: string, payload: unknown) => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleDownloadJson = () => {
    const data = toCleanReferencyPayload(filteredItems);
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const suffix =
      selectedCategory === 'All'
        ? 'all'
        : selectedCategory.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    a.download = `referency-poc-bencma-${suffix}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* Top Minimal Document Header */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-neutral-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3">
            <Link
              to="/discover"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-neutral-200 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 transition shrink-0"
              title="Back to Referency Discover"
            >
              <RiArrowLeftLine className="w-4 h-4" />
            </Link>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-base font-bold tracking-tight text-neutral-900">
                  Referency Static Data POC — Bencma Dataset
                </h1>
                <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-neutral-100 text-neutral-600 border border-neutral-200">
                  {filteredItems.length} brands • {totalFilteredImages} images
                </span>
              </div>
              <p className="text-xs text-neutral-500 mt-0.5">
                4 images per brand (Posts & Stories) • Local assets in{' '}
                <code className="text-[11px] bg-neutral-100 px-1 py-0.5 rounded text-neutral-700">
                  public/poc-bencma/
                </code>{' '}
                • Ready for S3 / R2 / Supabase Storage bulk sync
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap shrink-0">
            <a
              href="/poc-bencma/manifest.json"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50 text-xs font-medium text-neutral-700 transition"
            >
              <RiDatabase2Line className="w-3.5 h-3.5 text-neutral-500" />
              <span>manifest.json</span>
            </a>
            <a
              href="/poc-bencma/references.csv"
              download="referency-poc-references.csv"
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50 text-xs font-medium text-neutral-700 transition"
            >
              <RiDownloadLine className="w-3.5 h-3.5 text-neutral-500" />
              <span>CSV ({totalAllImages} rows)</span>
            </a>
            <button
              type="button"
              onClick={() =>
                handleCopyJson('all', toCleanReferencyPayload(filteredItems))
              }
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50 text-xs font-medium text-neutral-700 transition cursor-pointer"
            >
              {copiedKey === 'all' ? (
                <>
                  <RiCheckLine className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Copied JSON</span>
                </>
              ) : (
                <>
                  <RiFileCopyLine className="w-3.5 h-3.5 text-neutral-500" />
                  <span>Copy JSON</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-xs font-medium text-white transition cursor-pointer"
            >
              <RiDownloadLine className="w-3.5 h-3.5" />
              <span>Export JSON</span>
            </button>
          </div>
        </div>

        {/* Category Filter Pills + Search */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 pb-3 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 no-scrollbar">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`shrink-0 px-2.5 py-1 rounded-md text-xs font-medium transition cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-neutral-900 text-white'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900'
              }`}
            >
              All ({categoryCounts.All})
            </button>
            {BENCMA_POC_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 px-2.5 py-1 rounded-md text-xs font-medium transition cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-neutral-900 text-white'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900'
                }`}
              >
                {cat} ({categoryCounts[cat]})
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-64 shrink-0">
            <RiSearchLine className="w-3.5 h-3.5 text-neutral-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter brand, style, filename..."
              className="w-full h-8 pl-8 pr-3 rounded-lg border border-neutral-200 bg-white text-xs text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400"
            />
          </div>
        </div>
      </header>

      {/* Main Document Rows Table */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-5 space-y-4">
        {/* Compact Storage Handoff Strip for Developers */}
        <div className="bg-white border border-neutral-200 rounded-xl px-4 py-2.5 flex flex-col md:flex-row md:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-neutral-600">
            <RiFolderLine className="w-4 h-4 text-neutral-400 shrink-0" />
            <span>
              <strong className="text-neutral-900 font-semibold">Storage Ingestion Ready:</strong>{' '}
              Upload folder <code className="bg-neutral-100 px-1.5 py-0.5 rounded text-[11px] text-neutral-800">public/poc-bencma/</code> ({totalAllAssets} files) ke S3/R2/Supabase Storage, lalu seed DB dari{' '}
              <a href="/poc-bencma/manifest.json" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 text-neutral-900 font-medium">
                /poc-bencma/manifest.json
              </a>{' '}
              atau{' '}
              <a href="/poc-bencma/references.csv" download="referency-poc-references.csv" className="underline underline-offset-2 text-neutral-900 font-medium">
                references.csv
              </a>.
            </span>
          </div>
          <span className="text-[11px] font-mono text-neutral-400 shrink-0">
            {BENCMA_POC_ITEMS.length} brands • {totalAllImages} refs • {totalAllAssets} assets
          </span>
        </div>

        <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50/80 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  <th className="py-2.5 px-3.5 w-24">ID</th>
                  <th className="py-2.5 px-3.5 min-w-[290px]">Visual Assets (4 Images)</th>
                  <th className="py-2.5 px-3.5 min-w-[250px]">Brand & Description</th>
                  <th className="py-2.5 px-3.5 w-44">Category & Format</th>
                  <th className="py-2.5 px-3.5 min-w-[230px]">Referency Metadata</th>
                  <th className="py-2.5 px-3.5 w-24 text-right">Schema</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 text-xs">
                {filteredItems.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-neutral-400">
                      No matching rows found for this filter.
                    </td>
                  </tr>
                ) : (
                  filteredItems.map((item) => {
                    const isExpanded = expandedRowId === item.id;
                    const postCount = item.pocMeta.mediaFiles.filter((m) => m.kind === 'post').length;
                    const storyCount = item.pocMeta.mediaFiles.filter((m) => m.kind === 'story').length;

                    return (
                      <React.Fragment key={item.id}>
                        <tr className="hover:bg-neutral-50/70 transition-colors align-top">
                          {/* ID & Status */}
                          <td className="py-3 px-3.5 whitespace-nowrap">
                            <div className="font-mono text-[11px] font-semibold text-neutral-800">
                              {item.id}
                            </div>
                            <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-[10px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                              {item.status}
                            </span>
                            {item.isNew && (
                              <span className="inline-block mt-1 ml-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200/70">
                                New
                              </span>
                            )}
                          </td>

                          {/* 4 Visual Thumbnails + Clean Non-Breaking File Summary */}
                          <td className="py-3 px-3.5">
                            <div className="flex items-center gap-1.5">
                              {item.pocMeta.mediaFiles.map((media, idx) => (
                                <button
                                  key={media.filename}
                                  type="button"
                                  onClick={() => setLightbox({ item, index: idx })}
                                  className="relative group w-16 h-20 rounded-md overflow-hidden border border-neutral-200 bg-neutral-100 shrink-0 hover:ring-2 hover:ring-neutral-900/25 transition cursor-pointer"
                                  title={media.filename}
                                >
                                  <img
                                    src={media.publicUrl}
                                    alt={media.filename}
                                    loading="lazy"
                                    className="w-full h-full object-cover"
                                  />
                                  <span
                                    className={`absolute bottom-1 left-1 px-1 py-0.2 rounded text-[9px] font-semibold leading-tight backdrop-blur-xs ${
                                      media.kind === 'story'
                                        ? 'bg-neutral-900/75 text-white'
                                        : 'bg-white/85 text-neutral-800'
                                    }`}
                                  >
                                    {media.kind === 'story' ? 'Story' : 'Post'}
                                  </span>
                                </button>
                              ))}
                            </div>
                            <div className="mt-1.5 flex items-center gap-1.5 text-[10px] font-mono text-neutral-500 whitespace-nowrap">
                              <span className="truncate max-w-[260px]" title={`posts/${item.pocMeta.categorySlug}/${item.pocMeta.bencmaSlug}-*.webp`}>
                                posts/{item.pocMeta.categorySlug}/{item.pocMeta.bencmaSlug}-*.webp
                              </span>
                            </div>
                          </td>

                          {/* Brand & Description */}
                          <td className="py-3 px-3.5">
                            <div className="flex items-start gap-2.5">
                              <img
                                src={item.brand.logoUrl}
                                alt={item.brand.name}
                                loading="lazy"
                                className="w-8 h-8 rounded-full object-cover border border-neutral-200 bg-white shrink-0 mt-0.5"
                              />
                              <div className="min-w-0">
                                <div className="font-semibold text-neutral-900 leading-snug">
                                  {item.brand.name}
                                </div>
                                <div className="text-[11px] text-neutral-400 font-mono">
                                  {item.creator.handle}
                                </div>
                                <p className="text-[11px] text-neutral-600 mt-1 leading-relaxed">
                                  {item.brand.description}
                                </p>
                              </div>
                            </div>
                          </td>

                          {/* Category & Format */}
                          <td className="py-3 px-3.5 whitespace-nowrap">
                            <span className="inline-block px-2 py-0.5 rounded-md text-[11px] font-medium bg-neutral-100 text-neutral-800 border border-neutral-200">
                              {item.category}
                            </span>
                            <div className="mt-1.5 space-y-0.5 text-[11px] text-neutral-500">
                              <div>
                                Assets:{' '}
                                <span className="text-neutral-800 font-medium">
                                  {postCount} Post{storyCount > 0 ? ` • ${storyCount} Story` : ''}
                                </span>
                              </div>
                              <div>
                                Source: <span className="text-neutral-700">{item.source}</span>
                              </div>
                            </div>
                          </td>

                          {/* Referency Metadata: Title, Styles, Colors, Source URL */}
                          <td className="py-3 px-3.5">
                            <div className="font-medium text-neutral-800 leading-snug">
                              {item.title}
                            </div>

                            {/* Style Tags */}
                            <div className="flex flex-wrap gap-1 mt-1.5">
                              {item.style.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-1.5 py-0.5 rounded text-[10px] bg-neutral-100 text-neutral-600"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>

                            {/* Color Swatches + Source Link */}
                            <div className="flex items-center justify-between gap-2 mt-2">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                {item.colors.map((hex) => (
                                  <span
                                    key={hex}
                                    className="inline-flex items-center gap-1 text-[10px] font-mono text-neutral-500"
                                    title={hex}
                                  >
                                    <span
                                      className="w-3 h-3 rounded-full border border-neutral-300 inline-block"
                                      style={{ backgroundColor: hex }}
                                    />
                                    <span>{hex}</span>
                                  </span>
                                ))}
                              </div>

                              {item.sourceUrl && (
                                <a
                                  href={item.sourceUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-0.5 text-[10px] text-neutral-500 hover:text-neutral-900 underline underline-offset-2 shrink-0"
                                >
                                  <span>Bencma</span>
                                  <RiExternalLinkLine className="w-3 h-3" />
                                </a>
                              )}
                            </div>
                          </td>

                          {/* Schema JSON Toggle */}
                          <td className="py-3 px-3.5 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedRowId(isExpanded ? null : item.id)
                              }
                              className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium border transition cursor-pointer ${
                                isExpanded
                                  ? 'bg-neutral-900 text-white border-neutral-900'
                                  : 'bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-100'
                              }`}
                            >
                              <RiCodeSSlashLine className="w-3.5 h-3.5" />
                              <span>JSON</span>
                            </button>
                          </td>
                        </tr>

                        {/* Expandable Row JSON Inspector */}
                        {isExpanded && (
                          <tr className="bg-neutral-950 text-neutral-100">
                            <td colSpan={6} className="p-4">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-[11px] font-mono text-neutral-400">
                                  Referency ReferenceItem JSON — {item.id} ({item.brand.name} • {item.images.length} images)
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    const { pocMeta: _m, ...clean } = item;
                                    handleCopyJson(item.id, clean);
                                  }}
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded bg-neutral-800 hover:bg-neutral-700 text-[11px] text-neutral-200 cursor-pointer"
                                >
                                  {copiedKey === item.id ? (
                                    <>
                                      <RiCheckLine className="w-3 h-3 text-emerald-400" />
                                      <span>Copied</span>
                                    </>
                                  ) : (
                                    <>
                                      <RiFileCopyLine className="w-3 h-3" />
                                      <span>Copy Row JSON</span>
                                    </>
                                  )}
                                </button>
                              </div>
                              <pre className="text-[11px] font-mono leading-relaxed overflow-x-auto text-neutral-200 max-h-80">
                                {JSON.stringify(
                                  (() => {
                                    const { pocMeta: _m, ...clean } = item;
                                    return clean;
                                  })(),
                                  null,
                                  2
                                )}
                              </pre>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Lightbox Preview with 4-Image Switcher */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="bg-white rounded-xl max-w-lg w-full overflow-hidden shadow-2xl border border-neutral-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-neutral-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={lightbox.item.brand.logoUrl}
                  alt={lightbox.item.brand.name}
                  className="w-7 h-7 rounded-full border border-neutral-200 object-cover"
                />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-neutral-900 truncate">
                    {lightbox.item.brand.name}
                  </div>
                  <div className="text-[11px] text-neutral-500 font-mono truncate">
                    {lightbox.item.pocMeta.mediaFiles[lightbox.index]?.relativePath}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="w-7 h-7 rounded-md hover:bg-neutral-100 flex items-center justify-center text-neutral-500 cursor-pointer"
              >
                <RiCloseLine className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-neutral-100 flex items-center justify-center p-4 max-h-[60vh] overflow-auto">
              <img
                src={lightbox.item.pocMeta.mediaFiles[lightbox.index]?.publicUrl}
                alt={lightbox.item.title}
                className="max-h-[54vh] w-auto rounded-lg shadow-sm"
              />
            </div>

            {/* Thumbnail Strip Switcher */}
            <div className="px-4 py-2.5 bg-white border-t border-neutral-100 flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                {lightbox.item.pocMeta.mediaFiles.map((m, idx) => (
                  <button
                    key={m.filename}
                    type="button"
                    onClick={() => setLightbox({ item: lightbox.item, index: idx })}
                    className={`w-10 h-12 rounded overflow-hidden border transition cursor-pointer ${
                      idx === lightbox.index
                        ? 'border-neutral-900 ring-2 ring-neutral-900/20'
                        : 'border-neutral-200 opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={m.publicUrl}
                      alt={m.filename}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
              <div className="text-right text-[11px] text-neutral-500">
                <div className="font-medium text-neutral-800">
                  {lightbox.item.pocMeta.mediaFiles[lightbox.index]?.kind === 'story' ? 'Story (Vertical)' : 'Post (Grid)'}
                </div>
                <div className="font-mono text-[10px] text-neutral-400">
                  {lightbox.index + 1} / {lightbox.item.pocMeta.mediaFiles.length}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
