import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { RiArrowDownSLine as ChevronDown, RiCheckLine as Check } from '@remixicon/react';

interface DropdownProps<Value extends string> {
  label: string;
  value: Value;
  options: readonly { value: Value; label: string }[];
  onChange: (value: Value) => void;
}

export function Dropdown<Value extends string>({ label, value, options, onChange }: DropdownProps<Value>) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const selectedIndex = Math.max(0, options.findIndex((option) => option.value === value));

  useEffect(() => {
    if (open) optionRefs.current[activeIndex]?.focus();
  }, [open, activeIndex]);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && open) {
      event.preventDefault();
      event.stopPropagation();
      close();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      setActiveIndex(open ? (activeIndex + step + options.length) % options.length : selectedIndex);
      setOpen(true);
    } else if (open && (event.key === 'Home' || event.key === 'End')) {
      event.preventDefault();
      setActiveIndex(event.key === 'Home' ? 0 : options.length - 1);
    }
  };

  return (
    <div ref={rootRef} className="relative shrink-0" onKeyDown={handleKeyDown} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
    }}>
      <button
        ref={triggerRef}
        id={`${id}-trigger`}
        type="button"
        aria-label={`${label}: ${options[selectedIndex].label}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? `${id}-options` : undefined}
        onClick={() => { setActiveIndex(selectedIndex); setOpen(!open); }}
        className={`hover-fill-light flex h-10 w-10 sm:w-auto sm:min-w-[120px] items-center justify-center sm:justify-between sm:gap-4 rounded-[8px] border border-neutral-200 px-0 sm:px-5 text-xs font-semibold ${open ? 'bg-neutral-100' : 'bg-white'}`}
      >
        {/* Mobile: Filter Equalizer Icon Only */}
        <span className="flex sm:hidden items-center justify-center text-neutral-800" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
            <path d="M7 3V6H3V8H7V11H10V3H7ZM12 8H21V6H12V8ZM17 13V16H21V18H17V21H14V13H17ZM12 18H3V16H12V18Z"></path>
          </svg>
        </span>

        {/* Desktop: Text Label & Chevron */}
        <span className="hidden sm:inline">{options[selectedIndex].label}</span>
        <ChevronDown size={17} aria-hidden="true" className={`hidden sm:inline-block transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div id={`${id}-options`} role="listbox" aria-label={label} className="absolute left-0 top-full z-30 mt-2 min-w-[176px] rounded-[8px] border border-neutral-200 bg-white p-1.5">
          {options.map((option, index) => (
            <button
              key={option.value}
              ref={(element) => { optionRefs.current[index] = element; }}
              type="button"
              role="option"
              aria-selected={value === option.value}
              tabIndex={activeIndex === index ? 0 : -1}
              onFocus={() => setActiveIndex(index)}
              onClick={() => { onChange(option.value); close(); }}
              className={`flex w-full items-center justify-between gap-6 rounded-[8px] px-3.5 py-2.5 text-left text-xs font-semibold focus-visible:bg-neutral-200 focus-visible:outline-none ${value === option.value ? 'hover-fill-muted bg-neutral-100' : 'hover-fill-light'}`}
            >
              {option.label}
              {value === option.value && <Check size={16} aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
