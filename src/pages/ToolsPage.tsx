import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Grid3x3 } from 'pixelarticons/react';

export const ToolsPage: React.FC = () => {
  return (
    <div className="flex min-h-[calc(100vh-96px)] flex-col bg-white text-neutral-950">
      <main className="site-container w-full flex-1 pt-10 pb-20 sm:pt-14 sm:pb-28">
        <header className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
            Tools
          </h1>
          <p className="mt-3 text-sm font-medium text-neutral-500 sm:text-base">
            Essential creative utilities to plan, organize, and preview your brand layouts.
          </p>
        </header>

        <section aria-label="Available tools" className="mt-10 sm:mt-12">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              to="/preview"
              className="group flex flex-col justify-between overflow-hidden rounded-[8px] border border-neutral-200 bg-white p-6 transition-all duration-200 hover:border-neutral-300 hover:shadow-sm"
              aria-label="Feed Preview tool"
            >
              <div>
                <div className="aspect-[16/9] w-full overflow-hidden rounded-[6px] border border-neutral-100 bg-neutral-50 p-4 flex items-center justify-center">
                  <div className="grid grid-cols-3 gap-1.5 w-24">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div
                        key={i}
                        className="aspect-square rounded-[3px] bg-neutral-200 transition-colors group-hover:bg-neutral-300"
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-900 transition-colors group-hover:bg-neutral-950 group-hover:text-white">
                    <Grid3x3 width={20} height={20} aria-hidden="true" />
                  </div>
                  <h2 className="text-lg font-bold text-neutral-950">
                    Feed Preview
                  </h2>
                </div>

                <p className="mt-3 text-xs font-medium leading-relaxed text-neutral-500">
                  Plan and preview Instagram grid layouts with 1:1 and 4:5 aspect ratios, drag-and-drop slots, and instant asset testing.
                </p>
              </div>

              <div className="mt-8 flex items-center gap-2 text-xs font-semibold text-neutral-950">
                <span>Launch Feed Preview</span>
                <ArrowRight
                  width={16}
                  height={16}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </div>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};
