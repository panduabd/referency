import * as React from 'react';
import { cn } from '../../lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'success' | 'warning' | 'info';
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = 'default',
  ...props
}) => {
  const variantStyles = {
    default: 'bg-neutral-900 text-white',
    secondary: 'bg-neutral-100 text-neutral-800',
    destructive: 'bg-rose-50 text-rose-700 border border-rose-200/80',
    outline: 'border border-neutral-200 text-neutral-800',
    success: 'bg-emerald-600 text-white font-semibold border-0',
    warning: 'bg-amber-50 text-amber-800 border border-amber-200/80',
    info: 'bg-sky-50 text-sky-700 border border-sky-200/80'
  };

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium tracking-tight transition-colors',
        variantStyles[variant],
        className
      )}
      {...props}
    />
  );
};
