import { ArrowRight, Store as StoreIcon } from 'lucide-react';
import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import type { Store } from '../types/store.types';
import { StoreStats, StoreStatus } from './StoreSummary';

export function StoreItem({ store }: { store: Store }) {
  return (
    <article className="market-tile flex min-w-0 flex-col gap-4 p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <span className="grid size-11 shrink-0 place-items-center rounded-control bg-primary-soft text-primary">
          <StoreIcon size={22} aria-hidden="true" />
        </span>
        <StoreStatus active={store.isActive} />
      </div>
      <div className="grow">
        <h2 className="wrap-anywhere text-lg font-bold">{store.storeName}</h2>
        {store.description && (
          <p className="mt-1 line-clamp-2 wrap-anywhere text-sm text-muted">{store.description}</p>
        )}
      </div>
      <div className="border-t border-border pt-3">
        <StoreStats store={store} />
      </div>
      <Button asChild variant="outline" className="w-fit">
        <Link to={'/stores/' + store.id} aria-label={'Ver tienda ' + store.storeName}>
          Ver tienda <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </Button>
    </article>
  );
}
