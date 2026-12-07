import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { CatalogPagination } from '@/components/CatalogPagination';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CardItem } from '@/features/catalog/cards/components/CardItem';
import { matchesLocalSearch } from '@/utils/localSearch';
import { useGetSetByIdQuery } from '../api/setsApi';
import { SetArtwork } from '../components/SetCard';
import type { SetDetail } from '../types/set.types';
import { formatReleaseDate } from '../utils/setDisplay';

function SetCards({ set }: { set: SetDetail }) {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const limit = 20;
  const matches = set.cards.filter((card) => matchesLocalSearch(search, card.name, card.number));
  const totalPages = Math.ceil(matches.length / limit);
  const currentPage = Math.max(1, Math.min(page, totalPages));
  const cards = matches.slice((currentPage - 1) * limit, currentPage * limit);
  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl">Cartas de la expansión</h2>
          <p role="status" className="mt-1 text-sm text-muted">
            {matches.length.toLocaleString('es-ES')} de {set.cards.length.toLocaleString('es-ES')}{' '}
            cartas del catálogo
          </p>
        </div>
        {set.cards.length > 0 && (
          <label className="grid min-w-0 gap-1 text-sm font-medium">
            Buscar en esta expansión
            <Input
              type="search"
              placeholder="Nombre o número"
              className="border-border"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
            />
          </label>
        )}
      </div>
      {cards.length ? (
        <div className="market-card-grid">
          {cards.map((card) => (
            <CardItem key={card.id} card={card} setName={set.name} />
          ))}
        </div>
      ) : (
        <EmptyState
          message={
            set.cards.length
              ? 'Ninguna carta coincide con esta búsqueda.'
              : 'Todavía no hay cartas de esta expansión en el catálogo.'
          }
        />
      )}
      <CatalogPagination
        pagination={{ page: currentPage, limit, totalPages }}
        disabled={false}
        onChange={setPage}
      />
    </section>
  );
}

export function SetDetailPage() {
  const setId = Number(useParams<'setId'>().setId);
  const valid = Number.isSafeInteger(setId) && setId > 0;
  const result = useGetSetByIdQuery(setId, { skip: !valid });
  const set = result.currentData;
  const missing = result.error && 'status' in result.error && result.error.status === 404;

  if (!valid || result.isError || !set) {
    return (
      <div className="space-y-4">
        <Breadcrumbs
          items={[{ label: 'Expansiones', to: '/sets' }, { label: 'Detalle de expansión' }]}
        />
        <h1>Detalle de expansión</h1>
        {!valid ? (
          <ErrorState message="El identificador de la expansión no es válido." />
        ) : result.isError ? (
          <ErrorState
            message={
              missing ? 'No se ha encontrado la expansión.' : 'No se ha podido cargar la expansión.'
            }
            onRetry={missing ? undefined : () => void result.refetch()}
          />
        ) : (
          <LoadingSkeleton message="Cargando expansión." />
        )}
      </div>
    );
  }

  const releaseDate = formatReleaseDate(set.releaseDate);
  return (
    <div className="space-y-7">
      <Breadcrumbs items={[{ label: 'Expansiones', to: '/sets' }, { label: set.name }]} />
      <header className="grid items-center gap-5 rounded-panel border border-border bg-surface p-4 sm:grid-cols-[minmax(0,14rem)_1fr] sm:p-6 lg:gap-8">
        <SetArtwork set={set} className="h-32 sm:h-36" />
        <div className="min-w-0 space-y-3">
          {set.series && <p className="text-sm font-medium text-primary">{set.series}</p>}
          <h1 className="wrap-anywhere">{set.name}</h1>
          <dl className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {releaseDate && (
              <div>
                <dt className="text-xs text-muted">Lanzamiento</dt>
                <dd>
                  <time dateTime={set.releaseDate ?? undefined}>{releaseDate}</time>
                </dd>
              </div>
            )}
            {set.totalCards != null && (
              <div>
                <dt className="text-xs text-muted">Cartas de la expansión</dt>
                <dd>{set.totalCards.toLocaleString('es-ES')}</dd>
              </div>
            )}
          </dl>
          <Button asChild variant="outline">
            <Link to={'/cards?setId=' + set.id}>
              Explorar en el catálogo <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </header>
      <SetCards key={set.id} set={set} />
    </div>
  );
}
