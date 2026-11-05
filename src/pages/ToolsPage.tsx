import React from 'react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';

interface ToolItem {
  id: string;
  title: string;
  href?: string;
  isAvailable: boolean;
}

// Crisp pixelated chevron right (no background color)
const PixelChevronRight: React.FC<{ size?: number; className?: string }> = ({ size = 14, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="currentColor"
    className={className}
    style={{ shapeRendering: 'crispEdges' }}
    aria-hidden="true"
  >
    <path d="M5 2h2v2h2v2h2v2h2v2h-2v2H9v2H7v2H5v-2h2v-2h2v-2h2V9H9V7H7V5H5V2z" />
  </svg>
);

const TOOLS: ToolItem[] = [
  {
    id: 'instagram-preview',
    title: 'Instagram Content Preview',
    href: '/preview',
    isAvailable: true
  },
  {
    id: 'brand-guidelines',
    title: 'Brand Guidelines',
    isAvailable: false
  },
  {
    id: 'safe-area-guides',
    title: 'Safe Area Guides',
    isAvailable: false
  },
  {
    id: 'image-color-picker',
    title: 'Image Color Picker',
    isAvailable: false
  },
  {
    id: 'color-palette-generator',
    title: 'Color Palette Generator',
    isAvailable: false
  },
  {
    id: 'color-contrast-checker',
    title: 'Color Contrast Checker',
    isAvailable: false
  },
  {
    id: 'lorem-ipsum-generator',
    title: 'Lorem Ipsum Generator',
    isAvailable: false
  }
];

export const ToolsPage: React.FC = () => {
  const { addToast } = useAppStore();

  const handleToolClick = (tool: ToolItem) => {
    if (!tool.isAvailable) {
      addToast({
        title: 'Coming Soon',
        description: `${tool.title} is currently under development and will be available soon.`,
        type: 'info'
      });
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-96px)] flex-col bg-white text-neutral-950">
      <main className="site-container w-full flex-1 pt-10 pb-20 sm:pt-14 sm:pb-28">
        <header className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
            Tools
          </h1>
        </header>

        <section aria-label="Available tools" className="mt-10 sm:mt-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {TOOLS.map((tool) => {
              const cardContent = (
                <div
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[#F9FAFB] p-3 sm:p-3.5 transition-all duration-200 hover:bg-[#F3F4F6] cursor-pointer"
                  onClick={() => !tool.href && handleToolClick(tool)}
                >
                  {/* Top Image Placeholder Box */}
                  <div className="relative aspect-[2.3/1] sm:aspect-[2.4/1] w-full overflow-hidden rounded-xl bg-[#E5E7EB] transition-colors duration-200 group-hover:bg-[#DFE2E6]" />

                  {/* Bottom Info Bar: Title + Pixelated Icon Only (No background) */}
                  <div className="mt-3.5 flex items-center justify-between gap-4 px-1 pb-0.5">
                    <div className="min-w-0">
                      <h2 className="text-xs sm:text-sm font-bold text-neutral-950 tracking-tight truncate uppercase">
                        {tool.title}
                      </h2>
                    </div>

                    <div className="shrink-0 flex items-center pr-1">
                      <span className="text-neutral-900 group-hover:text-black group-hover:translate-x-0.5 transition-transform duration-150 inline-flex items-center justify-center">
                        <PixelChevronRight size={13} />
                      </span>
                    </div>
                  </div>
                </div>
              );

              return tool.href ? (
                <Link key={tool.id} to={tool.href} className="block focus:outline-none">
                  {cardContent}
                </Link>
              ) : (
                <div key={tool.id} className="block">
                  {cardContent}
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};
