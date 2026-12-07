import type { ComponentProps } from 'react';
import * as Menu from '@radix-ui/react-dropdown-menu';
import { cn } from '@/lib/utils';

export const DropdownMenu = Menu.Root;
export const DropdownMenuTrigger = Menu.Trigger;

export function DropdownMenuContent({ className, ...props }: ComponentProps<typeof Menu.Content>) {
  return (
    <Menu.Portal>
      <Menu.Content
        data-slot="dropdown-menu-content"
        align="end"
        sideOffset={8}
        collisionPadding={12}
        className={cn(
          'z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] w-60 overflow-auto rounded-panel border border-border bg-surface p-1 shadow-panel',
          className,
        )}
        {...props}
      />
    </Menu.Portal>
  );
}

export function DropdownMenuItem({ className, ...props }: ComponentProps<typeof Menu.Item>) {
  return (
    <Menu.Item
      data-slot="dropdown-menu-item"
      className={cn(
        'flex min-h-10 cursor-pointer items-center rounded-control px-3 py-2 text-sm outline-none data-highlighted:bg-primary-soft data-highlighted:text-primary',
        className,
      )}
      {...props}
    />
  );
}
