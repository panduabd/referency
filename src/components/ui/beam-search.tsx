"use client";

import * as React from "react";
import { BorderBeam, type BorderBeamColorVariant } from "border-beam";
import { Search, X } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  useSurfaceTheme,
  type SurfaceTheme,
} from "@/components/ui/beam-search-utils/use-surface-theme";

export interface BeamSearchProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Fires on Enter with the current value */
  onSubmit?: (value: string) => void;
  placeholder?: string;
  /** Keep the beam running even without focus. Default false */
  alwaysOn?: boolean;
  /** Palette: "colorful" | "ocean" | "sunset" | "mono". Default "colorful" */
  colorVariant?: BorderBeamColorVariant;
  /** "auto" follows a `.dark`/`.light` class on <html>, then the OS. Default "auto" */
  theme?: SurfaceTheme;
  /** Right-hand slot, e.g. a keyboard hint */
  trailing?: React.ReactNode;
  className?: string;
  inputClassName?: string;
  autoFocus?: boolean;
  inputRef?: React.RefObject<HTMLInputElement | null>;
  id?: string;
  name?: string;
  "aria-label"?: string;
}

const REFERENCY_BEAM_CSS = `
[data-beam="{id}"] {
  border-radius: 9999px !important;
}
[data-beam="{id}"][data-active]::after,
[data-beam="{id}"][data-fading]::after {
  border-radius: 9999px !important;
  clip-path: inset(0 round 9999px) !important;
  background: radial-gradient(
    ellipse calc(80px * var(--beam-w-{id})) calc(32px * var(--beam-h-{id})) at calc(var(--beam-x-{id}) * 100%) calc(100% + 2px),
    #ff2929 0%,
    #ff313d 18%,
    #ff3a51 36%,
    #f8436e 53%,
    #f04d8b 70%,
    #f252a5 85%,
    #f357be 100%,
    transparent 80%
  ) !important;
}
[data-beam="{id}"] [data-beam-bloom] {
  border-radius: 9999px !important;
  background: radial-gradient(
    ellipse calc(105px * var(--beam-w-{id})) calc(45px * var(--beam-h-{id})) at calc(var(--beam-x-{id}) * 100%) calc(100% + 2px),
    rgba(255, 41, 41, 0.45) 0%,
    rgba(248, 67, 110, 0.4) 40%,
    rgba(243, 87, 190, 0.35) 75%,
    transparent 75%
  ) !important;
}
`;

export const BeamSearch = React.forwardRef<HTMLInputElement, BeamSearchProps>(
  (
    {
      value,
      defaultValue = "",
      onChange,
      onSubmit,
      placeholder = "Search…",
      alwaysOn = false,
      colorVariant = "colorful",
      theme = "auto",
      trailing,
      className,
      inputClassName,
      autoFocus,
      inputRef: externalRef,
      id,
      name,
      "aria-label": ariaLabel,
    },
    forwardedRef
  ) => {
    const resolved = useSurfaceTheme(theme);
    const [inner, setInner] = React.useState(defaultValue);
    const [focused, setFocused] = React.useState(false);
    const internalRef = React.useRef<HTMLInputElement>(null);
    const current = value ?? inner;

    // Synchronize forwarded ref or external ref
    React.useImperativeHandle(forwardedRef, () => internalRef.current as HTMLInputElement);

    React.useEffect(() => {
      if (externalRef && 'current' in externalRef) {
        (externalRef as React.MutableRefObject<HTMLInputElement | null>).current = internalRef.current;
      }
    }, [externalRef]);

    const update = (next: string) => {
      if (value === undefined) setInner(next);
      onChange?.(next);
    };

    return (
      <BorderBeam
        size="line"
        colorVariant={colorVariant}
        theme={resolved}
        active={alwaysOn || focused}
        borderRadius={9999}
        css={REFERENCY_BEAM_CSS}
        className={cn("w-full rounded-full", className)}
      >
        <label
          className={cn(
            "flex h-12 w-full items-center gap-3 rounded-full border border-neutral-200 bg-white px-4 transition-colors dark:border-neutral-800 dark:bg-neutral-950",
            focused && "border-neutral-300 bg-white dark:border-neutral-700 dark:bg-neutral-950",
          )}
        >
          <Search className="size-4 shrink-0 text-neutral-400" aria-hidden />
          <input
            ref={internalRef}
            id={id}
            name={name}
            type="search"
            autoFocus={autoFocus}
            aria-label={ariaLabel || placeholder}
            value={current}
            placeholder={placeholder}
            onChange={(event) => update(event.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onKeyDown={(event) => {
              if (event.key === "Enter") onSubmit?.(current);
              if (event.key === "Escape") update("");
            }}
            style={{ outline: 'none', border: 'none', boxShadow: 'none' }}
            className={cn(
              "min-w-0 flex-1 border-0 bg-transparent text-[13px] font-semibold text-neutral-900 outline-none ring-0 shadow-none focus:border-0 focus:outline-none focus:ring-0 focus:shadow-none placeholder:text-neutral-500 dark:text-neutral-100 dark:placeholder:text-neutral-400 [&::-webkit-search-cancel-button]:hidden",
              inputClassName
            )}
          />
          {current ? (
            <button
              type="button"
              aria-label="Clear"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                update("");
                internalRef.current?.focus();
              }}
              className="flex size-6 items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-black/5 hover:text-neutral-700 dark:hover:bg-white/8 dark:hover:text-neutral-200"
            >
              <X className="size-3.5" />
            </button>
          ) : (
            trailing
          )}
        </label>
      </BorderBeam>
    );
  }
);

BeamSearch.displayName = "BeamSearch";

export default BeamSearch;
