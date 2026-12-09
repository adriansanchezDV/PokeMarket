import { skipToken } from '@reduxjs/toolkit/query';
import { CheckCircle2 } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton';
import { PageIntro, PreviewPanel } from '@/components/common/PreviewSection';
import { PriceDisplay } from '@/components/common/PriceDisplay';
import { Button } from '@/components/ui/button';
import { useAccountSession } from '@/features/auth/hooks/useAccountSession';
import { purchaseError } from '@/features/cart/utils/purchaseError';
import { useGetOrderQuery } from '@/features/orders/api/ordersApi';
import { OrderStatusBadge } from '@/features/orders/components/OrderStatusBadge';
import { checkoutOrderPath, isPaidOrder, parseOrderId } from '@/features/orders/utils/orderDisplay';
import { apiStatus } from '@/services/api/accountError';
import { CheckoutSteps } from '../components/CheckoutSteps';

export function CheckoutSuccessPage() {
  const orderId = parseOrderId(useParams<'orderId'>().orderId);
  const sessionId = useAccountSession();
  const result = useGetOrderQuery(
    sessionId !== skipToken && orderId !== undefined ? { sessionId, orderId } : skipToken,
    { refetchOnMountOrArgChange: true, refetchOnFocus: true, refetchOnReconnect: true },
  );
  const missing = apiStatus(result.error) === 404;
  const order = result.currentData;
  const verified = !!order && !result.isFetching && !result.isError;
  const paid = verified && isPaidOrder(order.status);
  const sellers =
    paid && order.items.length > 0 && order.items.every((item) => item.sellerProfileId !== null)
      ? new Set(order.items.map((item) => item.sellerProfileId)).size
      : undefined;

  return (
    <div className="space-y-5">
      <PageIntro
        title={paid ? 'Compra realizada correctamente' : 'Confirmación de compra'}
        description={
          paid
            ? 'Tu pago simulado se ha registrado. Puedes consultar el seguimiento en Mis compras.'
            : 'Consulta si se ha registrado el pago de tu pedido.'
        }
        parent={{ label: 'Mis compras', to: '/account/orders' }}
      />
      {orderId === undefined ? (
        <ErrorState message="El identificador del pedido no es válido." />
      ) : result.isError ? (
        <ErrorState
          message={purchaseError(result.error, 'No se ha podido comprobar el pago.')}
          onRetry={missing ? undefined : () => void result.refetch()}
        />
      ) : !verified ? (
        <LoadingSkeleton message="Comprobando el pago." />
      ) : (
        <>
          <CheckoutSteps step={2} paid={paid} />
          <PreviewPanel title={'Pedido #' + order.id}>
            {paid && (
              <span className="grid size-12 place-items-center rounded-full bg-success-soft text-success-foreground">
                <CheckCircle2 size={26} aria-hidden="true" />
              </span>
            )}
            <OrderStatusBadge status={order.status} />
            <p className="text-sm text-muted">Importe definitivo</p>
            <p className="text-2xl font-bold text-primary">
              <PriceDisplay value={order.total} />
            </p>
            {sellers !== undefined && (
              <p className="text-sm text-muted">
                {sellers} {sellers === 1 ? 'vendedor' : 'vendedores'}
              </p>
            )}
            {order.status === 'cancelled' && (
              <p className="text-sm text-muted">El pedido está cancelado.</p>
            )}
            <div className="flex flex-wrap gap-2">
              {order.status === 'pending' && (
                <Button asChild>
                  <Link to={checkoutOrderPath(order.id)}>Continuar pago</Link>
                </Button>
              )}
              <Button asChild variant={paid ? 'default' : 'outline'}>
                <Link to={'/account/orders/' + order.id}>Ver mi pedido</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/products">Seguir comprando</Link>
              </Button>
            </div>
          </PreviewPanel>
        </>
      )}
    </div>
  );
}
