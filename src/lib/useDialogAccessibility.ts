import { useEffect, useRef } from 'react';

// Module-level state for safe multi-modal background scroll locking
let activeDialogsCount = 0;
let originalBodyOverflow = '';

export function lockBodyScroll() {
  if (typeof document === 'undefined') return;
  if (activeDialogsCount === 0) {
    originalBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }
  activeDialogsCount++;
}

export function unlockBodyScroll() {
  if (typeof document === 'undefined') return;
  activeDialogsCount = Math.max(0, activeDialogsCount - 1);
  if (activeDialogsCount === 0) {
    document.body.style.overflow = originalBodyOverflow;
  }
}

export interface UseDialogAccessibilityOptions {
  isOpen: boolean;
  onClose: () => void;
  dialogRef: React.RefObject<HTMLElement | null>;
  initialFocusRef?: React.RefObject<HTMLElement | null>;
  closeOnEscape?: boolean;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function useDialogAccessibility({
  isOpen,
  onClose,
  dialogRef,
  initialFocusRef,
  closeOnEscape = true,
}: UseDialogAccessibilityOptions) {
  const previousActiveElement = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    // Save previously focused element to restore on close
    previousActiveElement.current = document.activeElement as HTMLElement | null;

    lockBodyScroll();

    // Move initial focus into the dialog
    const focusTimer = setTimeout(() => {
      if (!dialogRef.current) return;

      if (initialFocusRef?.current) {
        initialFocusRef.current.focus();
        return;
      }

      const focusableElements = dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      if (focusableElements.length > 0) {
        focusableElements[0].focus();
      } else {
        dialogRef.current.setAttribute('tabindex', '-1');
        dialogRef.current.focus();
      }
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!dialogRef.current) return;

      if (closeOnEscape && event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
      }

      if (event.key === 'Tab') {
        const rawElements = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        const focusable = rawElements.filter(
          (el) => el.offsetParent !== null || el.getClientRects().length > 0
        );

        if (focusable.length === 0) {
          event.preventDefault();
          return;
        }

        const firstElement = focusable[0];
        const lastElement = focusable[focusable.length - 1];

        if (event.shiftKey) {
          if (
            document.activeElement === firstElement ||
            !dialogRef.current.contains(document.activeElement)
          ) {
            event.preventDefault();
            lastElement.focus();
          }
        } else {
          if (
            document.activeElement === lastElement ||
            !dialogRef.current.contains(document.activeElement)
          ) {
            event.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);

    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown, true);
      unlockBodyScroll();

      // Restore focus
      if (
        previousActiveElement.current &&
        typeof previousActiveElement.current.focus === 'function'
      ) {
        previousActiveElement.current.focus();
      }
    };
  }, [isOpen, onClose, dialogRef, initialFocusRef, closeOnEscape]);
}
