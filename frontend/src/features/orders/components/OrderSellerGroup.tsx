import { Check, Store } from 'lucide-react';
import { PriceDisplay } from '@/components/common/PriceDisplay';
import { cn } from '@/lib/utils';
import type { OrderItem, OrderStatus } from '../types/order.types';
import { OrderItemStatusBadge } from './OrderStatusBadge';

const progress = [
  { status: 'processing', label: 'Preparando' },
  { status: 'shipped', label: 'Enviado' },
  { status: 'delivered', label: 'Entregado' },
] as const;

function LineProgress({ status }: { status: OrderItem['status'] }) {
  const position = progress.findIndex((step) => step.status === status);
  if (position < 0) return null;
  return (
    <ol aria-label="Progreso de esta línea" className="mt-3 flex flex-wrap gap-2">
      {progress.map((step, index) => (
        <li
          key={step.status}
          aria-current={index === position ? 'step' : undefined}
          className={cn(
            'inline-flex items-center gap-1 rounded-control px-2 py-1 text-xs',
            index < position
              ? 'bg-success-soft text-success-foreground'
              : index === position
                ? 'bg-primary-soft font-semibold text-primary'
                : 'bg-muted-surface text-muted',
          )}
        >
          {index < position && <Check size={13} aria-hidden="true" />}
          {step.label}
        </li>
      ))}
    </ol>
  );
}

export function OrderSellerGroup({
  seller,
  items,
  status,
}: {
  seller: string;
  items: OrderItem[];
  status: OrderStatus;
}) {
  const showProgress = status === 'paid' || status === 'completed';
  return (
    <section className="rounded-panel border border-border bg-surface shadow-panel">
      <h3 className="flex items-start gap-2 border-b border-border p-4 font-bold">
        <Store size={19} className="shrink-0 text-primary" aria-hidden="true" />
        <span className="wrap-anywhere">{seller}</span>
      </h3>
      <ul className="divide-y divide-border">
        {items.map((item) => (
          <li key={item.id} className="p-4">
            <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
              <div className="min-w-0 space-y-1">
                <p className="wrap-anywhere font-semibold">
                  {item.productName || 'Publicación original no disponible'}
                </p>
                {[item.condition, item.language].some(Boolean) && (
                  <p className="wrap-anywhere text-sm text-muted">
                    {[item.condition, item.language].filter(Boolean).join(' · ')}
                  </p>
                )}
                <OrderItemStatusBadge status={item.status} />
              </div>
              <dl className="grid grid-cols-3 gap-x-3 gap-y-1 text-sm">
                <div>
                  <dt className="text-xs text-muted">Cantidad</dt>
                  <dd>{item.quantity}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Precio unitario</dt>
                  <dd>
                    <PriceDisplay value={item.unitPrice} />
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Subtotal</dt>
                  <dd className="font-semibold">
                    <PriceDisplay value={Number(item.unitPrice) * item.quantity} />
                  </dd>
                </div>
              </dl>
            </div>
            {showProgress && <LineProgress status={item.status} />}
          </li>
        ))}
      </ul>
    </section>
  );
}
