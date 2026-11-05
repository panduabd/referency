import * as React from 'react';
import { cn } from '../../lib/utils';

export const Separator: React.FC<{
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}> = ({ orientation = 'horizontal', className }) => (
  <div
    className={cn(
      'shrink-0 bg-neutral-200/80',
      orientation === 'horizontal' ? 'h-[1px] w-full' : 'h-full w-[1px]',
      className
    )}
  />
);
