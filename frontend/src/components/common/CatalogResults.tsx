import type { ReactNode } from 'react';
import { CatalogPagination } from '@/components/CatalogPagination';
import { EmptyState } from './EmptyState';
import { ErrorState } from './ErrorState';
import { LoadingSkeleton } from './LoadingSkeleton';

export function CatalogResults({
  active,
  errors,
  pagination,
  fetching,
  failed,
  empty,
  retry,
  onPageChange,
  tools,
  children,
}: {
  active: string[];
  errors: string[];
  pagination?: { page: number; limit: number; totalPages: number; total: number };
  fetching: boolean;
  failed: boolean;
  empty: boolean;
  retry: () => void;
  onPageChange: (page: number) => void;
  tools?: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <div className="space-y-3 rounded-panel border border-border bg-surface px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {pagination && !failed && errors.length === 0 && (
            <h2 className="text-sm font-semibold">
              <span role="status">
                {pagination.total.toLocaleString('es-ES')}{' '}
                {pagination.total === 1 ? 'resultado' : 'resultados'}
              </span>
            </h2>
          )}
          {tools}
        </div>
        {active.length > 0 ? (
          <ul aria-label="Filtros activos" className="flex flex-wrap gap-2 text-xs">
            {active.map((filter) => (
              <li
                key={filter}
                className="min-w-0 wrap-anywhere rounded-control bg-primary-soft px-2.5 py-1 text-primary"
              >
                {filter}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted">Sin filtros activos</p>
        )}
      </div>
      {errors.length > 0 ? (
        <ErrorState message={errors.join(' ') + ' Corrige los filtros o límpialos.'} />
      ) : failed ? (
        <ErrorState message="No se han podido cargar los resultados." onRetry={retry} />
      ) : !pagination ? (
        <LoadingSkeleton />
      ) : (
        <>
          {empty ? (
            <EmptyState message="No hay resultados para esta página y estos filtros." />
          ) : (
            children
          )}
          <CatalogPagination pagination={pagination} disabled={fetching} onChange={onPageChange} />
        </>
      )}
    </>
  );
}
