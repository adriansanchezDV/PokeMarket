import { MapPin, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ShippingAddress } from '../types/address.types';
import { AddressDetails } from './AddressDetails';

export function AddressCard({
  address,
  busy,
  onEdit,
  onDefault,
  onDelete,
}: {
  address: ShippingAddress;
  busy: boolean;
  onEdit: (trigger: HTMLButtonElement) => void;
  onDefault: () => void;
  onDelete: (trigger: HTMLButtonElement) => void;
}) {
  return (
    <article className="flex min-w-0 flex-col gap-3 rounded-panel border border-border bg-surface p-4 shadow-panel">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <span className="grid size-10 shrink-0 place-items-center rounded-control bg-primary-soft text-primary">
          <MapPin size={20} aria-hidden="true" />
        </span>
        {address.isDefault && (
          <span className="rounded-control bg-success-soft px-2.5 py-1 text-xs font-medium text-success-foreground">
            Predeterminada
          </span>
        )}
      </div>
      <div className="grow">
        <h2 className="mb-1 wrap-anywhere font-bold">{address.recipientName}</h2>
        <AddressDetails address={address} showRecipient={false} />
      </div>
      <div className="flex flex-wrap gap-1 border-t border-border pt-3">
        <Button
          variant="outline"
          disabled={busy}
          onClick={(event) => onEdit(event.currentTarget)}
          className="px-2.5"
        >
          <Pencil size={15} aria-hidden="true" /> Editar
        </Button>
        <Button
          variant="ghost"
          disabled={busy}
          onClick={(event) => onDelete(event.currentTarget)}
          className="px-2.5 text-primary"
        >
          <Trash2 size={15} aria-hidden="true" /> Eliminar
        </Button>
        {!address.isDefault && (
          <Button variant="ghost" disabled={busy} onClick={onDefault} className="px-2.5">
            Establecer como predeterminada
          </Button>
        )}
      </div>
    </article>
  );
}
