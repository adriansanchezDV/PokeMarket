import { Store as StoreIcon } from 'lucide-react';
import type { Store } from '../types/store.types';
import { StoreStats, StoreStatus } from './StoreSummary';

export function StoreHeader({ store }: { store: Store }) {
  return (
    <header className="space-y-5 rounded-panel bg-foreground p-5 text-surface sm:p-8">
      <div className="flex flex-wrap items-start gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-panel bg-surface/10 text-surface sm:size-16">
          <StoreIcon size={28} aria-hidden="true" />
        </span>
        <div className="min-w-0 grow basis-36 space-y-2">
          <h1 className="wrap-anywhere">{store.storeName}</h1>
          {store.description && (
            <p className="max-w-3xl wrap-anywhere text-sm leading-relaxed whitespace-pre-line text-border sm:text-base">
              {store.description}
            </p>
          )}
          <StoreStatus active={store.isActive} />
        </div>
      </div>
      <div className="border-t border-surface/20 pt-4">
        <StoreStats store={store} dark />
      </div>
    </header>
  );
}
