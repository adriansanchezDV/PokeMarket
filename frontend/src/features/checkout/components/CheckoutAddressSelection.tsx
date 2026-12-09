import { useId, useRef, useState } from 'react';
import { AccountDialog } from '@/components/common/AccountDialog';
import { EmptyState } from '@/components/common/EmptyState';
import { Button } from '@/components/ui/button';
import { useCreateAddressMutation } from '@/features/addresses/api/addressesApi';
import { AddressDetails } from '@/features/addresses/components/AddressDetails';
import { AddressForm } from '@/features/addresses/components/AddressForm';
import type { AddressInput, ShippingAddress } from '@/features/addresses/types/address.types';

export function CheckoutAddressSelection({
  sessionId,
  addresses,
  selectedId,
  busy,
  onSelect,
  onNext,
}: {
  sessionId: number;
  addresses: ShippingAddress[];
  selectedId?: number;
  busy: boolean;
  onSelect: (id: number) => void;
  onNext: () => void;
}) {
  const name = useId();
  const addButton = useRef<HTMLButtonElement>(null);
  const saving = useRef(false);
  const [adding, setAdding] = useState(false);
  const [createAddress, creation] = useCreateAddressMutation();

  async function save(address: AddressInput) {
    if (saving.current) return;
    saving.current = true;
    try {
      const created = await createAddress({ sessionId, address }).unwrap();
      onSelect(created.id);
      setAdding(false);
    } finally {
      saving.current = false;
    }
  }

  return (
    <section className="min-w-0 space-y-4 rounded-panel border border-border bg-surface p-4 sm:p-5">
      <h2 className="text-xl font-bold">Dirección de envío</h2>
      {!addresses.length ? (
        <EmptyState message="Añade una dirección de envío para continuar." />
      ) : (
        <fieldset className="space-y-2" disabled={busy || creation.isLoading}>
          <legend className="mb-2 text-sm text-muted">
            Elige dónde quieres recibir la compra.
          </legend>
          {addresses.map((address) => (
            <div
              key={address.id}
              className="flex min-w-0 cursor-pointer items-start gap-3 rounded-control border border-border p-3 has-checked:border-primary has-checked:bg-primary-soft"
            >
              <input
                type="radio"
                name={name}
                checked={address.id === selectedId}
                onChange={() => onSelect(address.id)}
                id={name + '-' + address.id}
                aria-label={address.recipientName + ', ' + address.street + ', ' + address.city}
                className="mt-1 size-4 shrink-0 accent-primary"
              />
              <div className="min-w-0">
                <label
                  htmlFor={name + '-' + address.id}
                  className="cursor-pointer wrap-anywhere text-sm font-semibold"
                >
                  {address.recipientName}
                </label>
                <AddressDetails address={address} showRecipient={false} />
                {address.isDefault && (
                  <span className="mt-1 block text-xs font-semibold text-primary">
                    Predeterminada
                  </span>
                )}
              </div>
            </div>
          ))}
        </fieldset>
      )}
      <div className="flex flex-wrap gap-2">
        <Button ref={addButton} variant="outline" disabled={busy} onClick={() => setAdding(true)}>
          Añadir dirección
        </Button>
        <Button
          disabled={busy || creation.isLoading || !addresses.some(({ id }) => id === selectedId)}
          onClick={onNext}
        >
          Revisar compra
        </Button>
      </div>
      <AccountDialog
        open={adding}
        onOpenChange={setAdding}
        title="Nueva dirección"
        description="Guarda los datos de entrega para usarlos en este pedido."
        busy={creation.isLoading}
        focusAfterClose={() => addButton.current}
      >
        <AddressForm busy={creation.isLoading} onSave={save} onCancel={() => setAdding(false)} />
      </AccountDialog>
    </section>
  );
}
