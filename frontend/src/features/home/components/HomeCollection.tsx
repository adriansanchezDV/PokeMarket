import { useId, type ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton';

export function HomeCollection({
  title,
  to,
  loading,
  failed,
  empty,
  retry,
  children,
}: {
  title: string;
  to: string;
  loading: boolean;
  failed: boolean;
  empty: boolean;
  retry: () => void;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id={id} className="text-xl font-bold tracking-tight sm:text-2xl">
          {title}
        </h2>
        <Link
          to={to}
          className="inline-flex min-h-8 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          aria-label={'Ver todas: ' + title}
        >
          Ver todas <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
      {failed ? (
        <ErrorState message="No se ha podido cargar esta sección." onRetry={retry} />
      ) : loading ? (
        <LoadingSkeleton />
      ) : empty ? (
        <EmptyState message="Todavía no hay resultados para mostrar." />
      ) : (
        children
      )}
    </section>
  );
}
