import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton';
import { Input } from '@/components/ui/input';
import { ProductItem } from '@/features/products/components/ProductItem';
import { matchesLocalSearch } from '@/utils/localSearch';
import { useGetStoreByIdQuery, useGetStoreProductsQuery } from '../api/storesApi';
import { StoreHeader } from '../components/StoreHeader';

function StoreInventory({ storeId }: { storeId: number }) {
  const result = useGetStoreProductsQuery(storeId);
  const [search, setSearch] = useState('');
  const [inStock, setInStock] = useState(false);
  const products = result.currentData ?? [];
  const matches = products.filter(
    (product) =>
      (!inStock || (product.isActive && product.stock > 0)) &&
      matchesLocalSearch(
        search,
        product.card.name,
        product.card.number,
        product.language,
        product.condition,
      ),
  );

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold tracking-tight sm:text-2xl">Publicaciones de la tienda</h2>
      {result.isError ? (
        <ErrorState
          message="No se han podido cargar las publicaciones."
          onRetry={() => void result.refetch()}
        />
      ) : result.isFetching && !result.currentData ? (
        <LoadingSkeleton message="Cargando publicaciones." />
      ) : !products.length ? (
        <EmptyState message="Esta tienda todavía no tiene publicaciones activas." />
      ) : (
        <>
          <div className="flex flex-wrap items-end gap-3 rounded-panel border border-border bg-surface p-3 sm:p-4">
            <label className="grid min-w-0 grow basis-56 gap-1 text-sm font-medium">
              Buscar en esta tienda
              <Input
                type="search"
                placeholder="Nombre, número, idioma o condición"
                className="border-border"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
            <label className="flex min-h-10 items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                className="size-4 accent-primary"
                checked={inStock}
                onChange={(event) => setInStock(event.target.checked)}
              />
              Solo ofertas con stock
            </label>
          </div>
          <p role="status" className="text-sm text-muted">
            {matches.length} de {products.length} publicaciones
          </p>
          {!matches.length ? (
            <EmptyState message="Ninguna publicación coincide con estos filtros." />
          ) : (
            <div className="market-card-grid">
              {matches.map((product) => (
                <ProductItem key={product.id} product={product} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}

export function StoreDetailPage() {
  const storeId = Number(useParams<'sellerId'>().sellerId);
  const valid = Number.isSafeInteger(storeId) && storeId > 0;
  const result = useGetStoreByIdQuery(storeId, { skip: !valid });
  const store = result.currentData;
  const missing = result.error && 'status' in result.error && result.error.status === 404;

  if (!valid || result.isError || !store) {
    return (
      <div className="space-y-4">
        <Breadcrumbs items={[{ label: 'Tiendas', to: '/stores' }, { label: 'Tienda' }]} />
        <h1>Tienda de PokéMarket</h1>
        {!valid ? (
          <ErrorState message="El identificador de la tienda no es válido." />
        ) : result.isError ? (
          <ErrorState
            message={
              missing ? 'No se ha encontrado la tienda.' : 'No se ha podido cargar la tienda.'
            }
            onRetry={missing ? undefined : () => void result.refetch()}
          />
        ) : (
          <LoadingSkeleton message="Cargando tienda." />
        )}
      </div>
    );
  }

  return (
    <div className="space-y-7">
      <Breadcrumbs items={[{ label: 'Tiendas', to: '/stores' }, { label: store.storeName }]} />
      <StoreHeader store={store} />
      {store.isActive ? (
        <StoreInventory key={store.id} storeId={store.id} />
      ) : (
        <section className="space-y-3 rounded-panel border border-border bg-surface p-5">
          <h2 className="text-lg font-semibold">Publicaciones no disponibles</h2>
          <p className="text-sm text-muted">
            La tienda está inactiva y no tiene ofertas disponibles en su escaparate.
          </p>
          <Link
            to="/stores"
            className="inline-block text-sm font-semibold text-primary hover:underline"
          >
            Explorar otras tiendas
          </Link>
        </section>
      )}
    </div>
  );
}
