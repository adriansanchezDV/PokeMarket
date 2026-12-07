import { useState } from 'react';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton';
import { PageIntro } from '@/components/common/PreviewSection';
import { Input } from '@/components/ui/input';
import { matchesLocalSearch } from '@/utils/localSearch';
import { useGetStoresQuery } from '../api/storesApi';
import { StoreItem } from '../components/StoreItem';

export function StoresPage() {
  const result = useGetStoresQuery();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const stores = (result.data ?? []).filter(
    (store) =>
      (status === 'all' || store.isActive === (status === 'active')) &&
      matchesLocalSearch(search, store.storeName, store.description),
  );

  return (
    <div className="space-y-6">
      <PageIntro
        title="Tiendas de PokéMarket"
        description="Encuentra vendedores y explora las publicaciones de sus tiendas."
      />
      <div className="flex flex-wrap items-end gap-3 rounded-panel border border-border bg-surface p-3 sm:p-4">
        <label className="grid min-w-0 grow basis-56 gap-1 text-sm font-medium">
          Buscar tienda
          <Input
            type="search"
            className="border-border"
            placeholder="Nombre o descripción"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <label className="grid min-w-0 gap-1 text-sm font-medium">
          Estado comercial
          <select
            className="form-control border-border"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="all">Todas las tiendas</option>
            <option value="active">Activas</option>
            <option value="inactive">Inactivas</option>
          </select>
        </label>
      </div>
      {result.isError ? (
        <ErrorState
          message="No se han podido cargar las tiendas."
          onRetry={() => void result.refetch()}
        />
      ) : result.isLoading ? (
        <LoadingSkeleton message="Cargando tiendas." />
      ) : !stores.length ? (
        <EmptyState message="No se han encontrado tiendas para estos filtros." />
      ) : (
        <>
          <p role="status" className="text-sm text-muted">
            {stores.length} {stores.length === 1 ? 'tienda' : 'tiendas'}
          </p>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {stores.map((store) => (
              <StoreItem key={store.id} store={store} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
