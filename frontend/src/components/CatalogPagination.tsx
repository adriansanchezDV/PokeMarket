import { Button } from '@/components/ui/button';

interface Props {
  pagination: { page: number; limit: number; totalPages: number };
  disabled: boolean;
  onChange: (page: number) => void;
}
export function CatalogPagination({
  pagination: { page, limit, totalPages },
  disabled,
  onChange,
}: Props) {
  if (totalPages === 0) return null;
  return (
    <nav aria-label="Paginación" className="mt-6 flex flex-wrap items-center gap-3 text-sm">
      <Button
        variant="outline"
        type="button"
        disabled={disabled || page <= 1}
        onClick={() => onChange(Math.max(1, Math.min(page - 1, totalPages)))}
      >
        Anterior
      </Button>
      <span>
        Página {page} de {totalPages} · {limit} resultados por página
      </span>
      <Button
        variant="outline"
        type="button"
        disabled={disabled || page >= totalPages}
        onClick={() => onChange(page + 1)}
      >
        Siguiente
      </Button>
      {page > totalPages && (
        <Button
          variant="outline"
          type="button"
          disabled={disabled}
          onClick={() => onChange(totalPages)}
        >
          Ir a la última página disponible
        </Button>
      )}
    </nav>
  );
}
