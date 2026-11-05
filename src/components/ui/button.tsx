import * as React from 'react';
import { cn } from '../../lib/utils';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', asChild = false, children, ...props }, ref) => {
    const variantStyles = {
      default: 'bg-neutral-900 text-white hover:bg-neutral-800 shadow-xs active:scale-[0.98]',
      destructive: 'bg-red-600 text-white hover:bg-red-700 shadow-xs active:scale-[0.98]',
      outline: 'border border-neutral-200 bg-white hover:bg-neutral-100 text-neutral-800 shadow-xs active:scale-[0.98]',
      secondary: 'bg-neutral-100 text-neutral-900 hover:bg-neutral-200 active:scale-[0.98]',
      ghost: 'hover:bg-neutral-100 text-neutral-700 hover:text-neutral-950',
      link: 'text-neutral-900 underline-offset-4 hover:underline p-0 h-auto'
    };

    const sizeStyles = {
      default: 'h-9 px-4 py-2 text-xs font-medium',
      sm: 'h-8 px-3 text-xs font-medium',
      lg: 'h-10 px-5 text-sm font-semibold',
      icon: 'h-8 w-8 p-0 flex items-center justify-center'
    };

    const combinedClassName = cn(
      'inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg font-sans transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-neutral-400 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
      variantStyles[variant],
      sizeStyles[size],
      className
    );

    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children as React.ReactElement<{ className?: string }>, {
        className: cn(combinedClassName, (children as React.ReactElement<{ className?: string }>).props.className),
        ...props
      });
    }

    return (
      <button
        className={combinedClassName}
        ref={ref}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
