import { useEffect, useRef, useState } from 'react';
import { CreditCard } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router';
import { useAppStore } from '@/app/store/hooks';
import { AccountFeedback } from '@/components/common/AccountFeedback';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton';
import { PageIntro, PreviewPanel } from '@/components/common/PreviewSection';
import { PriceDisplay } from '@/components/common/PriceDisplay';
import { Button } from '@/components/ui/button';
import { AddressDetails } from '@/features/addresses/components/AddressDetails';
import { shoppingBusy, useShoppingBusy } from '@/features/cart/hooks/useShoppingBusy';
import { purchaseError, uncertainWrite } from '@/features/cart/utils/purchaseError';
import {
  orderActionKey,
  useChangeOrderMutation,
  useGetOrderQuery,
} from '@/features/orders/api/ordersApi';
import { CancelOrderButton } from '@/features/orders/components/CancelOrderButton';
import { OrderStatusBadge } from '@/features/orders/components/OrderStatusBadge';
import { isPaidOrder } from '@/features/orders/utils/orderDisplay';
import { apiStatus } from '@/services/api/accountError';
import { CheckoutSteps } from './CheckoutSteps';

export function CheckoutPayment({ sessionId, orderId }: { sessionId: number; orderId: number }) {
  const store = useAppStore();
  const navigate = useNavigate();
  const { state } = useLocation();
  const mounted = useRef(false);
  const orderResult = useGetOrderQuery(
    { sessionId, orderId },
    {
      refetchOnMountOrArgChange: true,
      refetchOnFocus: true,
      refetchOnReconnect: true,
    },
  );
  const [changeOrder] = useChangeOrderMutation({
    fixedCacheKey: orderActionKey(sessionId),
    selectFromResult: () => ({}),
  });
  const [paying, setPaying] = useState(false);
  const [checking, setChecking] = useState(false);
  const [mustVerify, setMustVerify] = useState(false);
  const [error, setError] = useState('');
  const writing = useShoppingBusy(sessionId);
  const order = orderResult.currentData;
  const orderPath = '/account/orders/' + orderId;
  const confirmationPath = '/checkout/success/' + orderId;
  const totalChanged =
    !!state && typeof state === 'object' && 'totalChanged' in state && state.totalChanged === true;
  const busy = paying || checking || writing || orderResult.isFetching;
  const missing = apiStatus(orderResult.error) === 404;

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  function stillHere() {
    const { auth } = store.getState();
    return mounted.current && auth.status === 'authenticated' && auth.sessionId === sessionId;
  }

  async function verify(recovering = true) {
    setChecking(true);
    try {
      const fresh = await orderResult.refetch().unwrap();
      setMustVerify(false);
      if (stillHere() && isPaidOrder(fresh.status))
        void navigate(confirmationPath, { replace: true });
      else if (recovering && fresh.status === 'pending')
        setError('El pedido sigue pendiente. Puedes volver a intentar el pago.');
    } catch {
      setMustVerify(true);
      setError(
        'No se pudo comprobar el estado del pago. Consulta el pedido antes de volver a pagar.',
      );
    } finally {
      setChecking(false);
    }
  }

  async function pay() {
    if (
      !stillHere() ||
      !order ||
      order.status !== 'pending' ||
      mustVerify ||
      busy ||
      shoppingBusy(store.getState(), sessionId)
    )
      return;
    setPaying(true);
    setError('');
    try {
      const paid = await changeOrder({
        action: 'pay',
        sessionId,
        orderId,
        stockAffected: true,
        items: order.items,
      }).unwrap();
      if (stillHere() && isPaidOrder(paid.status))
        void navigate(confirmationPath, { replace: true });
      else if (stillHere()) await verify();
    } catch (issue) {
      if (!stillHere()) return;
      const uncertain = uncertainWrite(issue);
      setError(
        uncertain
          ? 'Se perdió la respuesta del pago. Estamos comprobando si se registró.'
          : purchaseError(issue, 'No se ha podido pagar el pedido.'),
      );
      await verify(uncertain);
    } finally {
      setPaying(false);
    }
  }

  return (
    <div className="space-y-5">
      <PageIntro
        title="Pago del pedido"
        description="Consulta el importe y el estado de tu pedido."
        parent={{ label: 'Mis compras', to: '/account/orders' }}
      />
      {orderResult.isError ? (
        <ErrorState
          message={purchaseError(orderResult.error, 'No se ha podido consultar el pedido.')}
          onRetry={missing ? undefined : () => void verify()}
        />
      ) : !order || (orderResult.isFetching && !orderResult.isSuccess) ? (
        <LoadingSkeleton message="Comprobando pedido." />
      ) : (
        <>
          <CheckoutSteps step={2} paid={isPaidOrder(order.status)} />
          <div className="grid items-start gap-4 md:grid-cols-2">
            <PreviewPanel title={'Pedido #' + order.id}>
              <OrderStatusBadge status={order.status} />
              {order.shippingAddress && <AddressDetails address={order.shippingAddress} />}
              <p className="text-sm text-muted">{order.items.length} publicaciones en el pedido.</p>
              <Button asChild variant="outline">
                <Link to={orderPath}>Ver mi pedido</Link>
              </Button>
            </PreviewPanel>
            <PreviewPanel title="Importe definitivo">
              <p className="text-3xl font-bold text-primary">
                <PriceDisplay value={order.total} />
              </p>
              {order.status === 'pending' && (
                <>
                  {totalChanged && (
                    <p
                      role="status"
                      className="rounded-control bg-warning/10 p-3 text-sm text-warning-foreground"
                    >
                      El importe cambió al crear el pedido. Comprueba el total definitivo antes de
                      continuar.
                    </p>
                  )}
                  <p className="text-sm text-muted">
                    Pago simulado de demostración. No se realizará ningún cargo bancario.
                  </p>
                  <AccountFeedback error={error} />
                  {mustVerify ? (
                    <Button disabled={busy} onClick={() => void verify()}>
                      Comprobar estado del pedido
                    </Button>
                  ) : (
                    <Button disabled={busy} onClick={() => void pay()}>
                      <CreditCard size={17} aria-hidden="true" />
                      {paying ? (
                        'Comprobando pago…'
                      ) : (
                        <>
                          Pagar <PriceDisplay value={order.total} />
                        </>
                      )}
                    </Button>
                  )}
                  <CancelOrderButton
                    order={order}
                    sessionId={sessionId}
                    checking={busy}
                    refresh={() => orderResult.refetch().unwrap()}
                  />
                </>
              )}
              {isPaidOrder(order.status) && (
                <Button asChild>
                  <Link to={confirmationPath}>Ver confirmación</Link>
                </Button>
              )}
              {order.status === 'cancelled' && (
                <p className="text-sm text-muted">El pedido está cancelado.</p>
              )}
            </PreviewPanel>
          </div>
        </>
      )}
    </div>
  );
}
