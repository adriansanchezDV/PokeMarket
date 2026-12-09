import { ArrowRight, ReceiptText } from 'lucide-react';
import { Link } from 'react-router';
import { PriceDisplay } from '@/components/common/PriceDisplay';
import { formatAccountDate } from '@/utils/accountDate';
import type { Order } from '../types/order.types';
import { checkoutOrderPath } from '../utils/orderDisplay';
import { OrderStatusBadge } from './OrderStatusBadge';

export function OrderCard({ order }: { order: Order }) {
  const date = formatAccountDate(order.created_at);
  const items = order.items ?? [];
  const units = items.reduce((total, item) => total + item.quantity, 0);
  const names = [...new Set(items.map((item) => item.productName).filter(Boolean))];

  return (
    <article className="flex flex-wrap items-start justify-between gap-4 rounded-panel border border-border bg-surface p-4 shadow-panel">
      <div className="flex min-w-0 items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-control bg-primary-soft text-primary">
          <ReceiptText size={20} aria-hidden="true" />
        </span>
        <div className="min-w-0 space-y-1">
          <h3 className="font-bold">Pedido #{order.id}</h3>
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
            {date && <time dateTime={order.created_at}>{date}</time>}
            <OrderStatusBadge status={order.status} />
          </div>
          {items.length > 0 && (
            <p className="text-sm text-muted">
              {units} {units === 1 ? 'unidad' : 'unidades'}
            </p>
          )}
          {names.length > 0 && (
            <p className="line-clamp-2 wrap-anywhere text-sm text-muted">
              {names.slice(0, 3).join(' · ')}
              {names.length > 3 && ' y más'}
            </p>
          )}
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-lg font-bold">
          <PriceDisplay value={order.total} />
        </p>
        <Link
          to={'/account/orders/' + order.id}
          aria-label={'Ver detalle del pedido ' + order.id}
          className="inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
        >
          Ver detalle <ArrowRight size={16} aria-hidden="true" />
        </Link>
        {order.status === 'pending' && (
          <Link
            to={checkoutOrderPath(order.id)}
            aria-label={'Continuar pago del pedido ' + order.id}
            className="flex min-h-9 items-center text-sm font-semibold text-primary hover:underline"
          >
            Continuar pago
          </Link>
        )}
      </div>
    </article>
  );
}
