import { useRef, useState } from 'react';
import { useAppStore } from '@/app/store/hooks';
import { ConfirmDialog } from '@/components/common/AccountDialog';
import { AccountFeedback } from '@/components/common/AccountFeedback';
import { Button } from '@/components/ui/button';
import { shoppingBusy, useShoppingBusy } from '@/features/cart/hooks/useShoppingBusy';
import { purchaseError, uncertainWrite } from '@/features/cart/utils/purchaseError';
import { orderActionKey, useChangeOrderMutation } from '../api/ordersApi';
import type { Order } from '../types/order.types';

export function CancelOrderButton({
  order,
  sessionId,
  checking,
  refresh,
}: {
  order: Order;
  sessionId: number;
  checking: boolean;
  refresh: () => Promise<Order>;
}) {
  const store = useAppStore();
  const button = useRef<HTMLButtonElement>(null);
  const [confirming, setConfirming] = useState(false);
  const [feedback, setFeedback] = useState<{ success?: string; error?: string }>({});
  const [mustVerify, setMustVerify] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [cancelled, setCancelled] = useState(false);
  const [changeOrder] = useChangeOrderMutation({
    fixedCacheKey: orderActionKey(sessionId),
    selectFromResult: () => ({}),
  });
  const writing = useShoppingBusy(sessionId);
  const eligible =
    !cancelled &&
    (order.status === 'pending' || order.status === 'paid') &&
    (order.items ?? []).every((item) => item.status === 'pending' || item.status === 'processing');

  function closeSuccess() {
    setCancelled(true);
    setConfirming(false);
    setFeedback({ success: 'Pedido cancelado.' });
  }

  async function verify() {
    setVerifying(true);
    try {
      const current = await refresh();
      setMustVerify(false);
      if (current.status === 'cancelled') closeSuccess();
    } catch {
      setMustVerify(true);
      setFeedback({
        error:
          'No se pudo verificar el estado del pedido. Compruébalo antes de repetir la cancelación.',
      });
    } finally {
      setVerifying(false);
    }
  }

  async function cancel() {
    const { auth } = store.getState();
    if (
      auth.sessionId !== sessionId ||
      auth.status !== 'authenticated' ||
      writing ||
      verifying ||
      shoppingBusy(store.getState(), sessionId)
    )
      return;
    if (mustVerify) {
      await verify();
      return;
    }
    if (!eligible || checking) return;
    setFeedback({});
    try {
      const result = await changeOrder({
        action: 'cancel',
        sessionId,
        orderId: order.id,
        stockAffected: order.status === 'paid',
        items: order.items,
      }).unwrap();
      if (result.status === 'cancelled') closeSuccess();
      else await verify();
    } catch (issue) {
      setFeedback({
        error: uncertainWrite(issue)
          ? 'Se perdió la respuesta de cancelación. Estamos comprobando el estado del pedido.'
          : purchaseError(issue, 'No se ha podido cancelar el pedido.'),
      });
      await verify();
    }
  }

  return (
    <div className="space-y-2">
      {eligible && (
        <Button
          ref={button}
          variant="outline"
          disabled={writing || verifying || checking}
          onClick={() => {
            if (!mustVerify) setFeedback({});
            setConfirming(true);
          }}
        >
          Cancelar pedido
        </Button>
      )}
      <AccountFeedback success={feedback.success} error={confirming ? undefined : feedback.error} />
      <ConfirmDialog
        open={confirming}
        onOpenChange={setConfirming}
        title={'Cancelar pedido #' + order.id}
        description="Se cancelarán todas las líneas del pedido. Esta acción es definitiva."
        action={mustVerify || !eligible ? 'Comprobar pedido' : 'Cancelar pedido'}
        busy={writing || verifying}
        busyLabel={verifying ? 'Comprobando pedido…' : 'Cancelando pedido…'}
        error={feedback.error}
        onConfirm={() => void (eligible ? cancel() : verify())}
        focusAfterClose={() => (button.current?.isConnected ? button.current : null)}
      />
    </div>
  );
}
