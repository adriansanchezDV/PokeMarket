import type { ReactNode } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function AccountDialog({
  open,
  onOpenChange,
  title,
  description,
  busy = false,
  focusAfterClose,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  busy?: boolean;
  focusAfterClose?: () => HTMLElement | null;
  children: ReactNode;
}) {
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (!busy) onOpenChange(next);
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-foreground/50" />
        <Dialog.Content
          className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-1/2 space-y-4 overflow-auto rounded-panel border border-border bg-surface p-4 shadow-panel sm:p-6"
          onCloseAutoFocus={(event) => {
            const target = focusAfterClose?.() ?? document.getElementById('contenido');
            if (target) {
              event.preventDefault();
              target.focus();
            }
          }}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <Dialog.Title className="wrap-anywhere text-lg font-bold">{title}</Dialog.Title>
              <Dialog.Description className="wrap-anywhere text-sm text-muted">
                {description}
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <Button
                disabled={busy}
                variant="ghost"
                aria-label="Cerrar diálogo"
                className="size-10 shrink-0 p-0"
              >
                <X size={20} aria-hidden="true" />
              </Button>
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  busy,
  busyLabel = 'Eliminando…',
  error,
  action,
  onConfirm,
  focusAfterClose,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  busy: boolean;
  busyLabel?: string;
  error?: string;
  action: string;
  onConfirm: () => void;
  focusAfterClose?: () => HTMLElement | null;
}) {
  return (
    <AccountDialog
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      busy={busy}
      focusAfterClose={focusAfterClose}
    >
      {error && (
        <p role="alert" className="rounded-control bg-primary-soft px-3 py-2 text-sm text-primary">
          {error}
        </p>
      )}
      <div className="flex flex-wrap justify-end gap-2">
        <Button variant="outline" disabled={busy} onClick={() => onOpenChange(false)}>
          Cancelar
        </Button>
        <Button disabled={busy} onClick={onConfirm}>
          {busy ? busyLabel : action}
        </Button>
      </div>
    </AccountDialog>
  );
}
