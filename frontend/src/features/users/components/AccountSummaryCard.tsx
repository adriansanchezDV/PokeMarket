import { ArrowUpRight, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router';

export function AccountSummaryCard({
  title,
  Icon,
  to,
  count,
  loading,
  failed,
  retry,
}: {
  title: string;
  Icon: LucideIcon;
  to: string;
  count?: number;
  loading: boolean;
  failed: boolean;
  retry: () => void;
}) {
  return (
    <article className="relative flex min-w-0 flex-col rounded-panel border border-border bg-surface shadow-panel">
      <Link
        to={to}
        className="group flex grow flex-col gap-2 rounded-panel p-3 hover:bg-primary-soft/50 sm:p-4"
      >
        <span className="flex items-center justify-between gap-2">
          <span className="grid size-9 place-items-center rounded-control bg-primary-soft text-primary">
            <Icon size={18} aria-hidden="true" />
          </span>
          <ArrowUpRight
            size={17}
            className="shrink-0 text-muted group-hover:text-primary"
            aria-hidden="true"
          />
        </span>
        <h3 className="wrap-anywhere text-sm font-semibold">{title}</h3>
        {failed ? (
          <span className="text-sm text-muted">No disponible</span>
        ) : count !== undefined ? (
          <span className="text-2xl font-bold tabular-nums">{count.toLocaleString('es-ES')}</span>
        ) : (
          <span className="text-sm text-muted">{loading ? 'Cargando…' : 'No disponible'}</span>
        )}
      </Link>
      {failed && (
        <button
          className="mx-3 mb-3 inline-flex min-h-9 items-center rounded-control text-sm font-medium text-primary underline"
          onClick={retry}
        >
          Reintentar
        </button>
      )}
    </article>
  );
}
