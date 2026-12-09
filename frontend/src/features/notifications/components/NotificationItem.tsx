import {
  Bell,
  CircleX,
  PackageCheck,
  ShoppingBag,
  Tag,
  Truck,
  type LucideIcon,
} from 'lucide-react';
import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { formatAccountDate } from '@/utils/accountDate';
import type { NotificationEntry } from '../types/notification.types';

const icons: Record<string, LucideIcon> = {
  NEW_SALE: ShoppingBag,
  ORDER_CANCELLED: CircleX,
  ORDER_SHIPPED: Truck,
  ORDER_DELIVERED: PackageCheck,
  favorite_restock: PackageCheck,
  favorite_price_drop: Tag,
};

export function NotificationItem({
  entry,
  busy,
  onRead,
}: {
  entry: NotificationEntry;
  busy: boolean;
  onRead: () => void;
}) {
  const Icon = Object.hasOwn(icons, entry.type) ? (icons[entry.type] ?? Bell) : Bell;
  const time = formatAccountDate(entry.createdAt, true);
  const hasProduct =
    entry.productId !== null && Number.isSafeInteger(entry.productId) && entry.productId > 0;
  return (
    <article
      className={cn(
        'flex min-w-0 items-start gap-3 rounded-panel border bg-surface p-4 shadow-panel',
        entry.isRead ? 'border-border' : 'border-primary/30',
      )}
    >
      <span
        className={cn(
          'grid size-10 shrink-0 place-items-center rounded-control',
          entry.isRead ? 'bg-muted-surface text-muted' : 'bg-primary-soft text-primary',
        )}
      >
        <Icon size={20} aria-hidden="true" />
      </span>
      <div className="min-w-0 grow space-y-2">
        <div className="flex flex-wrap items-start gap-2">
          <h3 className="min-w-0 wrap-anywhere font-bold">{entry.title}</h3>
          {!entry.isRead && (
            <span className="rounded-control bg-primary-soft px-2 py-0.5 text-xs font-medium text-primary">
              No leída
            </span>
          )}
        </div>
        <p className="wrap-anywhere text-sm whitespace-pre-line text-muted">{entry.message}</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {time && (
            <time className="text-xs text-muted" dateTime={entry.createdAt}>
              {time}
            </time>
          )}
          {hasProduct && (
            <Link
              to={'/products/' + entry.productId}
              className="inline-flex min-h-9 items-center text-sm font-semibold text-primary hover:underline"
            >
              Ver oferta
            </Link>
          )}
          {!entry.isRead && (
            <Button variant="outline" disabled={busy} onClick={onRead} className="px-2.5">
              Marcar como leída
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
