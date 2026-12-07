import type { ComponentProps } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { Button } from './button';

export const Sheet = Dialog.Root;
export const SheetTrigger = Dialog.Trigger;
export const SheetClose = Dialog.Close;

export function SheetContent({
  children,
  title,
}: ComponentProps<typeof Dialog.Content> & { title: string }) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-40 bg-foreground/40" />
      <Dialog.Content
        data-slot="sheet-content"
        aria-describedby={undefined}
        className="fixed inset-y-0 left-0 z-50 w-[min(22rem,90vw)] overflow-auto border-r border-border bg-surface p-4 shadow-panel"
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <Dialog.Title className="text-lg font-semibold">{title}</Dialog.Title>
          <Dialog.Close asChild>
            <Button variant="ghost" aria-label="Cerrar menú">
              <X size={20} aria-hidden="true" />
            </Button>
          </Dialog.Close>
        </div>
        {children}
      </Dialog.Content>
    </Dialog.Portal>
  );
}
