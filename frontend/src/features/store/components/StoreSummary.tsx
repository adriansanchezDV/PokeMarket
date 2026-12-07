import { cn } from '@/lib/utils';
import type { Store } from '../types/store.types';

export function StoreStatus({ active }: { active: boolean }) {
  return (
    <span
      className={cn(
        'inline-flex w-fit shrink-0 items-center gap-1.5 rounded-control px-2.5 py-1 text-xs font-medium',
        active ? 'bg-success-soft text-success-foreground' : 'bg-muted-surface text-foreground',
      )}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {active ? 'Tienda activa' : 'Tienda inactiva'}
    </span>
  );
}

export function StoreStats({ store, dark = false }: { store: Store; dark?: boolean }) {
  const values = [
    { label: 'Publicaciones activas', value: store.productCount },
    { label: 'Unidades vendidas', value: store.salesCount },
    { label: 'Reseñas', value: store.reviewCount },
    ...(store.reviewCount > 0 ? [{ label: 'Valoración media', value: store.averageRating }] : []),
  ];
  return (
    <dl className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-x-5">
      {values.map(({ label, value }) => (
        <div key={label} className="min-w-0">
          <dt className={cn('text-xs', dark ? 'text-border' : 'text-muted')}>{label}</dt>
          <dd className="text-sm font-bold">{value.toLocaleString('es-ES')}</dd>
        </div>
      ))}
    </dl>
  );
}
