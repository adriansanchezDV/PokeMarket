import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export function Input({ className, ...props }: ComponentProps<'input'>) {
  return (
    <input
      data-slot="input"
      className={cn(
        'min-h-10 w-full min-w-0 rounded-control border border-input bg-surface px-3 py-2 placeholder:text-muted disabled:opacity-50',
        className,
      )}
      {...props}
    />
  );
}
