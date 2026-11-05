import React, { useEffect, useRef, useState } from 'react';
import iconLogoColor from '../../image/ICONLOGO_COLOR.png';

export const INTRO_STORAGE_KEY = 'referency_intro_seen_v2';
const TAGLINE_TEXT = 'Curated References, Better Design.';
const TOTAL_DURATION_MS = 5000;
const EXIT_START_MS = 4400;

export function shouldShowIntroLoadingScreen(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(INTRO_STORAGE_KEY) !== 'true';
  } catch {
    return false;
  }
}

let supportsDisplayTransition: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (
    typeof window === 'undefined' ||
    !window.CSS?.supports?.('transition-behavior', 'allow-discrete') ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

interface IntroLoadingScreenProps {
  onRevealStart?: () => void;
}

export const IntroLoadingScreen: React.FC<IntroLoadingScreenProps> = ({ onRevealStart }) => {
  const [shouldRender, setShouldRender] = useState<boolean>(shouldShowIntroLoadingScreen);

  const [typedText, setTypedText] = useState('');
  const overlayRef = useRef<HTMLDivElement>(null);
  const onRevealStartRef = useRef(onRevealStart);
  onRevealStartRef.current = onRevealStart;

  useEffect(() => {
    if (!shouldRender) {
      onRevealStartRef.current?.();
      return;
    }

    try {
      window.localStorage.setItem(INTRO_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage quota or private mode restrictions
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let isCancelled = false;
    const timeouts: number[] = [];

    // Schedule character-by-character typing starting after logo begins fading in (~550ms)
    let currentDelay = 550;
    for (let i = 1; i <= TAGLINE_TEXT.length; i++) {
      const char = TAGLINE_TEXT[i - 1];
      // Add a natural editorial pause right after the comma
      currentDelay += char === ',' ? 240 : 75;
      const nextSlice = TAGLINE_TEXT.slice(0, i);
      const timerId = window.setTimeout(() => {
        if (!isCancelled) {
          setTypedText(nextSlice);
        }
      }, currentDelay);
      timeouts.push(timerId);
    }

    // Trigger smooth exit transition at 4.4s so total mandatory intro is ~5.0s
    const exitTimerId = window.setTimeout(async () => {
      const el = overlayRef.current;
      if (!el || isCancelled) return;

      // Reveal the landing page underneath right as the white loading screen begins fading out
      onRevealStartRef.current?.();

      if (canTransitionDisplay()) {
        el.hidden = true;
      } else {
        el.setAttribute('data-closing', '');
      }

      const animations = el.getAnimations();
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => window.setTimeout(r, TOTAL_DURATION_MS - EXIT_START_MS + 100)),
        ]);
      }

      if (!isCancelled) {
        if (el.hasAttribute('data-closing')) {
          el.removeAttribute('data-closing');
          el.hidden = true;
        }
        document.body.style.overflow = previousOverflow;
        setShouldRender(false);
      }
    }, EXIT_START_MS);

    timeouts.push(exitTimerId);

    return () => {
      isCancelled = true;
      timeouts.forEach((id) => window.clearTimeout(id));
      document.body.style.overflow = previousOverflow;
    };
  }, [shouldRender]);

  if (!shouldRender) return null;

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label="Curated References, Better Design."
      className="intro-loading-screen fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white px-6 select-none"
    >
      <div className="flex flex-col items-center">
        {/* Smooth Fade-in Referency Icon Logo */}
        <div className="intro-logo-mark mb-6 flex items-center justify-center">
          <img
            src={iconLogoColor}
            alt="Referency"
            className="h-14 w-14 sm:h-16 sm:w-16 object-contain"
          />
        </div>

        {/* Typing Text Tagline */}
        <p className="min-h-[1.75rem] text-center text-sm sm:text-base font-medium tracking-tight text-neutral-900 flex items-center justify-center">
          <span>{typedText}</span>
          <span
            aria-hidden="true"
            className="intro-typing-cursor ml-0.5 inline-block h-4 sm:h-5 w-[1.5px] bg-neutral-900 align-middle"
          />
        </p>
      </div>
    </div>
  );
};
