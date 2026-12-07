import { cn } from '@/lib/utils';

export function ProductAvailability({ isActive, stock }: { isActive: boolean; stock: number }) {
  const available = isActive && stock > 0;
  return (
    <span
      className={cn(
        'inline-flex w-fit items-center gap-1.5 rounded-control px-2 py-1 text-xs font-medium',
        available ? 'bg-success-soft text-success-foreground' : 'bg-muted-surface text-muted',
      )}
    >
      <span className="size-1.5 shrink-0 rounded-full bg-current" aria-hidden="true" />
      {available ? 'En stock' : isActive ? 'Sin stock' : 'Publicación inactiva'}
    </span>
  );
}
