import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronDown, Check } from 'pixelarticons/react';
import { Button03 } from '@/components/ui/pixel-broke-button';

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
      <Button03
        ref={triggerRef}
        id={`${id}-trigger`}
        type="button"
        aria-label={`${label}: ${options[selectedIndex].label}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? `${id}-options` : undefined}
        onClick={() => { setActiveIndex(selectedIndex); setOpen(!open); }}
        variant="secondary"
        size="md"
        className="min-w-[120px] justify-between"
      >
        <span>{options[selectedIndex].label}</span>
        <ChevronDown width={17} height={17} aria-hidden="true" className={`ml-2 transition-transform ${open ? 'rotate-180' : ''}`} />
      </Button03>
      {open && (
        <div id={`${id}-options`} role="listbox" aria-label={label} className="absolute left-0 top-full z-30 mt-2 min-w-[176px] rounded-[8px] border border-neutral-200 bg-white p-1.5 shadow-lg">
          {options.map((option, index) => (
            <Button03
              key={option.value}
              ref={(element: any) => { optionRefs.current[index] = element; }}
              type="button"
              role="option"
              aria-selected={value === option.value}
              tabIndex={activeIndex === index ? 0 : -1}
              onFocus={() => setActiveIndex(index)}
              onClick={() => { onChange(option.value); close(); }}
              variant="ghost"
              size="sm"
              className={`flex w-full items-center justify-between gap-6 px-3.5 py-2.5 text-left text-xs font-semibold ${value === option.value ? 'bg-neutral-100' : ''}`}
            >
              <span>{option.label}</span>
              {value === option.value && <Check width={16} height={16} aria-hidden="true" />}
            </Button03>
          ))}
        </div>
      )}
    </div>
  );
}
