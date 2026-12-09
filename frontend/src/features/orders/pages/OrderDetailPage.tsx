import { skipToken } from '@reduxjs/toolkit/query';
import { Link, useParams } from 'react-router';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton';
import { PageIntro, PreviewPanel } from '@/components/common/PreviewSection';
import { PriceDisplay } from '@/components/common/PriceDisplay';
import { Button } from '@/components/ui/button';
import { AddressDetails } from '@/features/addresses/components/AddressDetails';
import { useAccountSession } from '@/features/auth/hooks/useAccountSession';
import { accountError, apiStatus } from '@/services/api/accountError';
import { formatAccountDate } from '@/utils/accountDate';
import { useGetOrderQuery } from '../api/ordersApi';
import { CancelOrderButton } from '../components/CancelOrderButton';
import { OrderSellerGroup } from '../components/OrderSellerGroup';
import { OrderStatusBadge } from '../components/OrderStatusBadge';
import type { OrderItem } from '../types/order.types';
import { checkoutOrderPath, parseOrderId } from '../utils/orderDisplay';

export function OrderDetailPage() {
  const orderId = parseOrderId(useParams<'orderId'>().orderId);
  const valid = orderId !== undefined;
  const sessionId = useAccountSession();
  const result = useGetOrderQuery(
    valid && sessionId !== skipToken ? { sessionId, orderId } : skipToken,
    { refetchOnMountOrArgChange: true, refetchOnFocus: true, refetchOnReconnect: true },
  );
  const order = result.isError ? undefined : result.currentData;
  const missing = apiStatus(result.error) === 404;
  const date = formatAccountDate(order?.created_at, true);
  const groups = new Map<string, { seller: string; items: OrderItem[] }>();

  for (const item of order?.items ?? []) {
    const name = item.sellerName?.trim();
    const key =
      item.sellerProfileId != null
        ? 'seller:' + item.sellerProfileId
        : name
          ? 'name:' + name
          : 'line:' + item.id;
    const group = groups.get(key);
    if (group) {
      group.items.push(item);
      if (!group.seller && name) group.seller = name;
    } else {
      groups.set(key, { seller: name || '', items: [item] });
    }
  }

  return (
    <div className="space-y-5">
      <PageIntro
        title={order ? 'Pedido #' + order.id : 'Detalle de compra'}
        description="Consulta el seguimiento y los datos guardados al realizar la compra."
        parent={{ label: 'Mis compras', to: '/account/orders' }}
      />
      {!valid && <ErrorState message="El identificador del pedido no es válido." />}
      {result.isError && (
        <ErrorState
          message={
            missing
              ? 'No se ha encontrado este pedido en tu cuenta.'
              : accountError(result.error, 'No se ha podido cargar el pedido.')
          }
          onRetry={missing ? undefined : () => void result.refetch()}
        />
      )}
      {!order && result.isFetching && <LoadingSkeleton message="Cargando pedido." />}
      {order && (
        <>
          <div className="grid gap-4 xl:grid-cols-2">
            <PreviewPanel title="Resumen de la compra">
              <OrderStatusBadge status={order.status} />
              {date && (
                <p className="text-sm text-muted">
                  Realizado el <time dateTime={order.created_at}>{date}</time>
                </p>
              )}
              <dl className="flex items-center justify-between gap-3 border-t border-border pt-3">
                <dt className="font-semibold">Total del pedido</dt>
                <dd className="text-xl font-bold text-primary">
                  <PriceDisplay value={order.total} />
                </dd>
              </dl>
              {sessionId !== skipToken && (
                <div className="space-y-2">
                  {order.status === 'pending' && (
                    <Button asChild>
                      <Link to={checkoutOrderPath(order.id)}>Continuar pago</Link>
                    </Button>
                  )}
                  <CancelOrderButton
                    key={sessionId + ':' + order.id}
                    order={order}
                    sessionId={sessionId}
                    checking={result.isFetching}
                    refresh={() => result.refetch().unwrap()}
                  />
                </div>
              )}
            </PreviewPanel>
            <PreviewPanel title="Dirección de envío del pedido">
              {order.shippingAddress && Object.values(order.shippingAddress).some(Boolean) ? (
                <AddressDetails address={order.shippingAddress} />
              ) : (
                <p className="text-sm text-muted">La dirección histórica no está disponible.</p>
              )}
            </PreviewPanel>
          </div>
          <section aria-labelledby="order-lines" className="space-y-3">
            <h2 id="order-lines" className="text-xl font-bold">
              Artículos por vendedor
            </h2>
            {groups.size ? (
              [...groups].map(([key, group]) => (
                <OrderSellerGroup
                  key={key}
                  seller={group.seller || 'Vendedor no identificado'}
                  items={group.items}
                  status={order.status}
                />
              ))
            ) : (
              <EmptyState message="No hay líneas de compra disponibles para este pedido." />
            )}
          </section>
        </>
      )}
    </div>
  );
}
