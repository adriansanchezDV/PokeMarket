import { cn } from '@/lib/utils';
import type { OrderItemStatus, OrderStatus } from '../types/order.types';
import { itemStatusLabels, orderStatusLabels } from '../utils/orderDisplay';

function Badge({ label, tone }: { label: string; tone: 'success' | 'warning' | 'neutral' }) {
  return (
    <span
      className={cn(
        'inline-flex w-fit items-center gap-1.5 rounded-control px-2.5 py-1 text-xs font-medium',
        tone === 'success'
          ? 'bg-success-soft text-success-foreground'
          : tone === 'warning'
            ? 'bg-primary-soft text-primary'
            : 'bg-muted-surface text-foreground',
      )}
    >
      <span className="size-1.5 shrink-0 rounded-full bg-current" aria-hidden="true" />
      {label}
    </span>
  );
}

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <Badge
      label={orderStatusLabels[status] ?? 'Estado sin especificar'}
      tone={
        status === 'completed' || status === 'paid'
          ? 'success'
          : status === 'pending'
            ? 'warning'
            : 'neutral'
      }
    />
  );
}

export function OrderItemStatusBadge({ status }: { status: OrderItemStatus }) {
  return (
    <Badge
      label={itemStatusLabels[status] ?? 'Estado sin especificar'}
      tone={
        status === 'delivered'
          ? 'success'
          : status === 'processing' || status === 'shipped'
            ? 'warning'
            : 'neutral'
      }
    />
  );
}
