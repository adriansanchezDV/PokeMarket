import { useRef, useState } from 'react';
import { skipToken } from '@reduxjs/toolkit/query';
import { Plus } from 'lucide-react';
import { AccountDialog, ConfirmDialog } from '@/components/common/AccountDialog';
import { AccountFeedback } from '@/components/common/AccountFeedback';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton';
import { PageIntro } from '@/components/common/PreviewSection';
import { Button } from '@/components/ui/button';
import { useAccountSession } from '@/features/auth/hooks/useAccountSession';
import { accountError } from '@/services/api/accountError';
import {
  useCreateAddressMutation,
  useDeleteAddressMutation,
  useGetAddressQuery,
  useGetAddressesQuery,
  useSetDefaultAddressMutation,
  useUpdateAddressMutation,
} from '../api/addressesApi';
import { AddressCard } from '../components/AddressCard';
import { AddressForm } from '../components/AddressForm';
import type { AddressInput, ShippingAddress } from '../types/address.types';

type AddressDialog = { kind: 'new' } | { kind: 'edit' | 'delete'; address: ShippingAddress };

export function AddressesPage() {
  const sessionId = useAccountSession();
  const list = useGetAddressesQuery(sessionId);
  const [dialog, setDialog] = useState<AddressDialog | null>(null);
  const [feedback, setFeedback] = useState<{ error?: string; success?: string }>({});
  const [deleteError, setDeleteError] = useState('');
  const addTrigger = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const detail = useGetAddressQuery(
    dialog?.kind === 'edit' && sessionId !== skipToken
      ? { addressId: dialog.address.id, sessionId }
      : skipToken,
  );
  const [create, creating] = useCreateAddressMutation();
  const [update, updating] = useUpdateAddressMutation();
  const [setDefault, settingDefault] = useSetDefaultAddressMutation();
  const [remove, removing] = useDeleteAddressMutation();
  const saving = creating.isLoading || updating.isLoading;
  const busy = saving || settingDefault.isLoading || removing.isLoading || list.isFetching;
  const addresses = list.currentData;
  const editing = dialog?.kind === 'edit' ? dialog.address : undefined;

  function open(next: AddressDialog, trigger: HTMLButtonElement) {
    lastTrigger.current = trigger;
    setDeleteError('');
    setFeedback({});
    setDialog(next);
  }

  async function save(address: AddressInput) {
    if (sessionId === skipToken || saving) return;
    if (editing) await update({ sessionId, addressId: editing.id, address }).unwrap();
    else await create({ sessionId, address }).unwrap();
    setFeedback({ success: editing ? 'Dirección actualizada.' : 'Dirección añadida.' });
    setDialog(null);
  }

  async function makeDefault(addressId: number) {
    if (sessionId === skipToken || busy) return;
    setFeedback({});
    try {
      await setDefault({ sessionId, addressId }).unwrap();
      setFeedback({ success: 'Dirección predeterminada actualizada.' });
    } catch (error) {
      setFeedback({
        error: accountError(error, 'No se ha podido cambiar la dirección predeterminada.'),
      });
    }
  }

  async function deleteSelected() {
    if (sessionId === skipToken || dialog?.kind !== 'delete' || removing.isLoading) return;
    setDeleteError('');
    try {
      await remove({ sessionId, addressId: dialog.address.id }).unwrap();
      lastTrigger.current = addTrigger.current;
      setDialog(null);
      setFeedback({ success: 'Dirección eliminada.' });
    } catch (error) {
      setDeleteError(accountError(error, 'No se ha podido eliminar la dirección.'));
    }
  }

  function close() {
    setDialog(null);
  }
  function returnFocus() {
    return lastTrigger.current?.isConnected && !lastTrigger.current.disabled
      ? lastTrigger.current
      : addTrigger.current;
  }

  return (
    <div className="space-y-5">
      <PageIntro
        title="Direcciones"
        description="Gestiona las direcciones que podrás seleccionar al comprar."
        parent={{ label: 'Mi cuenta', to: '/account' }}
        action={
          <Button
            ref={addTrigger}
            disabled={saving || settingDefault.isLoading || removing.isLoading}
            onClick={(event) => open({ kind: 'new' }, event.currentTarget)}
          >
            <Plus size={18} aria-hidden="true" /> Añadir dirección
          </Button>
        }
      />
      <AccountFeedback {...feedback} />
      {settingDefault.isLoading && (
        <p role="status" className="text-sm text-muted">
          Cambiando dirección predeterminada…
        </p>
      )}
      {list.isError && (
        <ErrorState
          message={accountError(list.error, 'No se han podido cargar tus direcciones.')}
          onRetry={() => void list.refetch()}
        />
      )}
      {!addresses && list.isFetching && <LoadingSkeleton message="Cargando direcciones." />}
      {addresses &&
        (addresses.length ? (
          <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
            {addresses.map((address) => (
              <AddressCard
                key={address.id}
                address={address}
                busy={busy}
                onEdit={(trigger) => open({ kind: 'edit', address }, trigger)}
                onDelete={(trigger) => open({ kind: 'delete', address }, trigger)}
                onDefault={() => void makeDefault(address.id)}
              />
            ))}
          </div>
        ) : (
          <EmptyState message="Todavía no tienes direcciones guardadas." />
        ))}
      {dialog && dialog.kind !== 'delete' && (
        <AccountDialog
          open
          title={editing ? 'Editar dirección' : 'Añadir dirección'}
          description="Introduce los datos completos para la entrega."
          onOpenChange={close}
          busy={saving}
          focusAfterClose={returnFocus}
        >
          {editing && detail.isError ? (
            <ErrorState
              message={accountError(detail.error, 'No se ha podido cargar la dirección.')}
              onRetry={() => void detail.refetch()}
            />
          ) : editing && !detail.currentData ? (
            <LoadingSkeleton message="Cargando dirección." />
          ) : (
            <AddressForm
              key={editing?.id ?? 'new'}
              address={detail.currentData}
              busy={saving}
              onSave={save}
              onCancel={close}
            />
          )}
        </AccountDialog>
      )}
      {dialog?.kind === 'delete' && (
        <ConfirmDialog
          open
          title="Eliminar dirección"
          description={'¿Quieres eliminar la dirección de ' + dialog.address.recipientName + '?'}
          busy={removing.isLoading}
          error={deleteError}
          action="Eliminar dirección"
          onOpenChange={close}
          onConfirm={() => void deleteSelected()}
          focusAfterClose={returnFocus}
        />
      )}
    </div>
  );
}
