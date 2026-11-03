import React from 'react';
import { useAppStore } from '../store/useAppStore';
import { CheckboxOn as CheckCircle2, CircleInfo as Info, WarningDiamond as AlertTriangle, Close as XCircle, Close as X } from 'pixelarticons/react';
import { Button03 } from '@/components/ui/pixel-broke-button';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useAppStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const icons = {
          success: <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />,
          info: <Info className="w-5 h-5 text-blue-500 shrink-0" />,
          warning: <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />,
          error: <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
        };

        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-start gap-3 p-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl shadow-xl transition-all duration-300 animate-in fade-in slide-in-from-bottom-3"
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
                <Button03
                  variant="link"
                  size="sm"
                  onClick={() => {
                    toast.onAction?.();
                    removeToast(toast.id);
                  }}
                  className="mt-2 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline inline-flex items-center"
                >
                  {toast.actionLabel}
                </Button03>
              )}
            </div>
            <Button03
              variant="ghost"
              size="icon-sm"
              onClick={() => removeToast(toast.id)}
              className="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </Button03>
          </div>
        );
      })}
    </div>
  );
};
