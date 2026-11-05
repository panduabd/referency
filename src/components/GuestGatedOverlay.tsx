import React from 'react';
import { useAppStore } from '../store/useAppStore';
import { 
  RiSparklingFill as Sparkles, 
  RiShieldCheckLine as ShieldCheck, 
  RiArrowRightLine as ArrowRight, 
  RiStackLine as Layers, 
  RiPaletteLine as Palette, 
  RiFolderLine as FolderHeart 
} from '@remixicon/react';

export const GuestGatedOverlay: React.FC = () => {
  const { openAuthModal } = useAppStore();

  return (
    <div className="relative w-full -mt-24 pb-16 z-20 pointer-events-none flex flex-col items-center justify-center">
      {/* Gradient fade to prevent reading the blurred cards behind */}
      <div className="w-full h-32 bg-gradient-to-b from-transparent via-[#FAFAFA]/80 to-[#FAFAFA] dark:via-[#0B0C0E]/80 dark:to-[#0B0C0E]" />

      {/* Floating CTA Card (Mobbin-style banner) */}
      <div className="pointer-events-auto max-w-xl w-full mx-4 p-6 sm:p-8 bg-white/95 dark:bg-neutral-900/95 border border-neutral-200 dark:border-neutral-800 rounded-2xl backdrop-blur-xl text-center animate-in fade-in slide-in-from-bottom-6 duration-300">
        
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 text-xs font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Curated Design Archive</span>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-neutral-50 tracking-tight">
          Unlock 1,000+ Curated References
        </h3>

        <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-2 max-w-md mx-auto leading-relaxed">
          Sign up to unlock the entire catalog of high-resolution social carousels, mobile UI, and brand identity systems.
        </p>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-3 gap-2 my-5 text-left text-xs text-neutral-700 dark:text-neutral-300">
          <div className="flex items-center gap-2 p-2 rounded-lg bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-100 dark:border-neutral-800">
            <Layers className="w-4 h-4 text-brand-500 shrink-0" />
            <span className="font-medium text-[11px]">Multi-slide inspection</span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-100 dark:border-neutral-800">
            <Palette className="w-4 h-4 text-brand-500 shrink-0" />
            <span className="font-medium text-[11px]">Hex color extraction</span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-100 dark:border-neutral-800">
            <FolderHeart className="w-4 h-4 text-brand-500 shrink-0" />
            <span className="font-medium text-[11px]">Unlimited boards</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => openAuthModal('Unlock all references with a free account')}
            className="w-full sm:w-auto px-6 py-3 bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 text-sm font-semibold rounded-xl transition flex items-center justify-center gap-2"
          >
            <span>Create Free Account</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => openAuthModal('Log in to continue')}
            className="w-full sm:w-auto px-5 py-3 text-sm font-semibold text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-xl transition"
          >
            Log In
          </button>
        </div>

        <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-neutral-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          <span>100% free for MVP • Passwordless instant access</span>
        </div>

      </div>
    </div>
  );
};
