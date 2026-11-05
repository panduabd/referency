import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useAppStore } from '../store/useAppStore';
import { ToastMessage } from '../types';
import { 
  RiCheckboxCircleLine as CheckCircle2, 
  RiInformationLine as Info, 
  RiAlertLine as AlertTriangle, 
  RiCloseCircleLine as XCircle, 
  RiCloseLine as X 
} from '@remixicon/react';

interface ToastItemProps {
  toast: ToastMessage;
  isExiting: boolean;
  onDismiss: (id: string) => void;
}

const ToastItem: React.FC<ToastItemProps> = ({ toast, isExiting, onDismiss }) => {
  useEffect(() => {
    const duration = toast.duration ?? 5000;
    if (duration <= 0) return;
    const timer = setTimeout(() => {
      onDismiss(toast.id);
    }, duration);
    return () => clearTimeout(timer);
  }, [toast.id, toast.duration, onDismiss]);

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />,
    info: <Info className="w-5 h-5 text-blue-500 shrink-0" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />,
    error: <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
  };

  return (
    <div
      style={{
        maxHeight: isExiting ? 0 : 160,
        opacity: isExiting ? 0 : 1,
        transform: isExiting ? 'translateY(12px) scale(0.96)' : 'translateY(0) scale(1)',
        marginBottom: isExiting ? 0 : 10,
        transition: 'all 320ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="w-full overflow-hidden"
    >
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-auto flex items-start gap-3 p-4 bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 rounded-2xl shadow-xl shadow-black/5 animate-in fade-in slide-in-from-top-2 duration-300"
      >
        {icons[toast.type || 'info']}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            {toast.title}
          </p>
          {toast.description && (
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 leading-relaxed">
              {toast.description}
            </p>
          )}
          {toast.actionLabel && toast.onAction && (
            <button
              onClick={() => {
                toast.onAction?.();
                onDismiss(toast.id);
              }}
              className="mt-2 text-xs font-semibold text-neutral-950 dark:text-white underline hover:no-underline inline-flex items-center"
            >
              {toast.actionLabel}
            </button>
          )}
        </div>
        <button
          onClick={() => onDismiss(toast.id)}
          className="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 p-1 rounded-md transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useAppStore();
  const [exitingIds, setExitingIds] = useState<Set<string>>(new Set());
  const timeoutsRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  const dismissToast = useCallback((id: string) => {
    setExitingIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });

    if (!timeoutsRef.current.has(id)) {
      const timer = setTimeout(() => {
        removeToast(id);
        timeoutsRef.current.delete(id);
        setExitingIds((prev) => {
          const next = new Set(prev);
          next.delete(id);
          return next;
        });
      }, 320);
      timeoutsRef.current.set(id, timer);
    }
  }, [removeToast]);

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach((t) => clearTimeout(t));
      timeoutsRef.current.clear();
    };
  }, []);

  // Enforce max 2 active stack: when 3rd enters, the bottom-most toast smoothly fades out
  useEffect(() => {
    const activeToasts = toasts.filter((t) => !exitingIds.has(t.id));
    if (activeToasts.length > 2) {
      // activeToasts[0] is newest (top of stack)
      // activeToasts[1] is 2nd newest
      // activeToasts[2...] are at the bottom (oldest), dismiss them with smooth fade out
      const overflow = activeToasts.slice(2);
      overflow.forEach((t) => {
        dismissToast(t.id);
      });
    }
  }, [toasts, exitingIds, dismissToast]);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          toast={toast}
          isExiting={exitingIds.has(toast.id)}
          onDismiss={dismissToast}
        />
      ))}
    </div>
  );
};
