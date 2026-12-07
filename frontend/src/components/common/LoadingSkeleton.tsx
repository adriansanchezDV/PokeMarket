import { Skeleton } from '@/components/ui/skeleton';

export function LoadingSkeleton({ message = 'Cargando resultados…' }: { message?: string }) {
  return (
    <div role="status" className="space-y-3">
      <p className="text-sm text-muted">{message}</p>
      <Skeleton className="h-4 w-2/5" />
      <Skeleton className="h-16 w-full" />
    </div>
  );
}
