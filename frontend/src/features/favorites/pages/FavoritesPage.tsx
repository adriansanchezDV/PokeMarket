import { useState } from 'react';
import { Link } from 'react-router';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton';
import { PageIntro } from '@/components/common/PreviewSection';
import { Button } from '@/components/ui/button';
import { useAccountSession } from '@/features/auth/hooks/useAccountSession';
import { ProductItem } from '@/features/products/components/ProductItem';
import { accountError } from '@/services/api/accountError';
import { useGetFavoritesQuery } from '../api/favoritesApi';

export function FavoritesPage() {
  const result = useGetFavoritesQuery(useAccountSession());
  const [filter, setFilter] = useState('all');
  const favorites = result.currentData;
  const visible =
    favorites?.filter(({ product }) => filter === 'all' || product.availability === filter) ?? [];
  const count = favorites?.length;

  return (
    <div className="space-y-5">
      <PageIntro
        title="Favoritos"
        description="Consulta las ofertas que has guardado y su disponibilidad actual."
        parent={{ label: 'Mi cuenta', to: '/account' }}
        action={
          <Button asChild variant="outline">
            <Link to="/products">Explorar ofertas</Link>
          </Button>
        }
      />
      {result.isError && (
        <ErrorState
          message={accountError(result.error, 'No se han podido cargar los favoritos.')}
          onRetry={() => void result.refetch()}
        />
      )}
      {!favorites && result.isFetching && <LoadingSkeleton message="Cargando favoritos." />}
      {favorites && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-panel border border-border bg-surface px-4 py-3">
            <h2 className="text-sm font-bold" role="status">
              {count} {count === 1 ? 'oferta guardada' : 'ofertas guardadas'}
            </h2>
            <label className="flex flex-wrap items-center gap-2 text-sm font-medium">
              Disponibilidad
              <select
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
                className="form-control border-border"
              >
                <option value="all">Todas</option>
                <option value="available">En stock</option>
                <option value="out_of_stock">Sin stock</option>
                <option value="inactive">Inactivas</option>
              </select>
            </label>
          </div>
          {visible.length ? (
            <div className="market-card-grid">
              {visible.map(({ productId, product }) => (
                <ProductItem
                  key={productId}
                  product={{
                    ...product,
                    isActive: product.availability !== 'inactive' && product.isActive,
                    sellerProfile: product.sellerProfile ?? undefined,
                  }}
                  detailAvailable={product.sellerProfile?.isActive === true}
                  sellerInactive={product.sellerProfile?.isActive === false}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              message={
                favorites.length
                  ? 'Ninguna oferta guardada coincide con este filtro.'
                  : 'Todavía no has guardado ninguna oferta.'
              }
            />
          )}
        </>
      )}
    </div>
  );
}
