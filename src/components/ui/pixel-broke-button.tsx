import React, { forwardRef } from 'react';
import { Link, type To } from 'react-router-dom';
import { cn } from '@/lib/utils';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'light'
  | 'outline'
  | 'selected'
  | 'destructive'
  | 'ghost'
  | 'unstyled'
  | 'link';

export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm' | 'icon-lg' | 'unstyled';

export interface Button03Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  to?: To;
  href?: string;
  as?: React.ElementType;
  loading?: boolean;
  selected?: boolean;
  animated?: boolean;
  hasPixels?: boolean;
  uppercase?: boolean;
}

const leftPixelIndices = [0, 0, 1, 3, 4, 0, 0, 2, 0, 0, 0, 1];
const rightPixelIndices = [3, 0, 0, 0, 4, 0, 0, 2, 1, 3, 0, 0];

export const Button03 = forwardRef<any, Button03Props>(function Button03(
  {
    text = 'Pixel-Broke',
    children,
    variant = 'primary',
    size = 'md',
    type = 'button',
    to,
    href,
    as,
    loading = false,
    selected = false,
    animated = true,
    hasPixels,
    uppercase,
    disabled = false,
    className,
    style,
    onClick,
    ...rest
  },
  ref
) {
  const isSelected = selected || variant === 'selected';
  const effectiveVariant: ButtonVariant = isSelected ? 'selected' : variant;

  const isUnstyled =
    effectiveVariant === 'unstyled' || effectiveVariant === 'link';
  const shouldRenderPixels =
    hasPixels !== undefined ? hasPixels : !isUnstyled;

  // Determine text content for character calculation and typewriter animation
  let displayContent: React.ReactNode = children;
  let labelText = '';

  if (children !== undefined && children !== null) {
    if (typeof children === 'string' || typeof children === 'number') {
      labelText = String(children).trim();
    }
    displayContent = children;
  } else {
    labelText = text;
    displayContent = text;
  }

  // If loading is active, dynamic loading label handling
  if (loading && typeof displayContent === 'string') {
    labelText = displayContent;
  }

  const charCount = labelText.length || 11;
  const isIconOnly =
    size === 'icon' || size === 'icon-sm' || size === 'icon-lg';
  const isPureText =
    (typeof children === 'string' || (!children && typeof text === 'string')) &&
    !isIconOnly;
  const shouldAnimate = animated && isPureText && labelText.length > 0;

  // If unstyled / link variant, render simple clean element without pixel spans
  if (!shouldRenderPixels) {
    const commonProps = {
      ref,
      className: cn('inline-flex items-center justify-center font-medium transition-colors', className),
      style,
      onClick,
      ...rest,
    };

    if (to) {
      return (
        <Link
          to={to}
          {...(commonProps as any)}
          aria-disabled={disabled || loading ? 'true' : undefined}
          onClick={(e) => {
            if (disabled || loading) {
              e.preventDefault();
              return;
            }
            onClick?.(e as any);
          }}
        >
          {displayContent}
        </Link>
      );
    }

    if (href) {
      return (
        <a
          href={href}
          {...(commonProps as any)}
          aria-disabled={disabled || loading ? 'true' : undefined}
          onClick={(e) => {
            if (disabled || loading) {
              e.preventDefault();
              return;
            }
            onClick?.(e as any);
          }}
        >
          {displayContent}
        </a>
      );
    }

    const Component = as || 'button';
    return (
      <Component
        type={as ? undefined : type}
        disabled={disabled || loading}
        {...commonProps}
      >
        {displayContent}
      </Component>
    );
  }

  // Pixel-styled button rendering
  const buttonClasses = cn(
    'button03 w-inline-block',
    `button03--${effectiveVariant}`,
    `button03--${size}`,
    shouldAnimate && 'button03--animated',
    uppercase === false && 'normal-case',
    className
  );

  const customStyle: React.CSSProperties = {
    ...style,
    ['--characters' as any]: charCount,
  };

  const innerContent = (
    <>
      <span className="button03_bg" aria-hidden="true">
        <span className="button03_bg-left">
          {leftPixelIndices.map((index, i) => (
            <span
              key={`left-${i}`}
              style={{ '--index': index } as React.CSSProperties}
              className="button03_bg-pixel"
            />
          ))}
        </span>
        <span className="button03_bg-mid" />
        <span className="button03_bg-right">
          {rightPixelIndices.map((index, i) => (
            <span
              key={`right-${i}`}
              style={{ '--index': index } as React.CSSProperties}
              className="button03_bg-pixel"
            />
          ))}
        </span>
      </span>
      <span
        data-text={shouldAnimate ? labelText : undefined}
        className="button03_inner"
      >
        <span className="button03_text">{displayContent}</span>
      </span>
    </>
  );

  if (to) {
    return (
      <Link
        ref={ref}
        to={to}
        className={buttonClasses}
        style={customStyle}
        aria-disabled={disabled || loading ? 'true' : undefined}
        onClick={(e) => {
          if (disabled || loading) {
            e.preventDefault();
            return;
          }
          onClick?.(e as any);
        }}
        {...(rest as any)}
      >
        {innerContent}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        className={buttonClasses}
        style={customStyle}
        aria-disabled={disabled || loading ? 'true' : undefined}
        onClick={(e) => {
          if (disabled || loading) {
            e.preventDefault();
            return;
          }
          onClick?.(e as any);
        }}
        {...(rest as any)}
      >
        {innerContent}
      </a>
    );
  }

  const Component = as || 'button';
  return (
    <Component
      ref={ref}
      type={as ? undefined : type}
      disabled={disabled || loading}
      className={buttonClasses}
      style={customStyle}
      onClick={onClick}
      {...rest}
    >
      {innerContent}
    </Component>
  );
});

export const Button = Button03;
export default Button03;

// User demo component as specified in the ticket
export function DemoOne() {
  return <Button03 />;
}
