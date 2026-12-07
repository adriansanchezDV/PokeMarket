import { useGetCatalogFilterOptionsQuery } from '@/features/catalog/api/catalogApi';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useGetStoresQuery } from '@/features/store/api/storesApi';
import { useGetSetsQuery } from '@/features/catalog/sets/api/setsApi';
import { applyCatalogFilters, parseCatalogFilters } from '@/utils/catalogFilters';

export type ProductFilterValues = Record<string, string>;
interface ProductsFiltersProps {
  filters: ProductFilterValues;
  onApply: (filters: ProductFilterValues) => void;
  onClear: () => void;
}

export function ProductsFilters({ filters, onApply, onClear }: ProductsFiltersProps) {
  // Preserve legacy URL parameters even when they have no visible control.
  const [draft, setDraft] = useState(filters);
  const [errors, setErrors] = useState<string[]>([]);
  const { data: sets = [], isFetching, isError, refetch } = useGetSetsQuery();
  const stores = useGetStoresQuery();
  const sellers = stores.data?.filter((store) => store.isActive) ?? [];
  const optionsQuery = useGetCatalogFilterOptionsQuery(undefined, {
    refetchOnMountOrArgChange: 60,
  });
  const optionValues: Record<string, string[]> = {
    condition: optionsQuery.data?.products.conditions ?? [],
    language: optionsQuery.data?.products.languages ?? [],
  };
  const update = (key: string, value: string) =>
    setDraft((previous) => ({ ...previous, [key]: value }));
  return (
    <form
      className="catalog-filter-form"
      onSubmit={(event) => {
        event.preventDefault();
        const result = parseCatalogFilters(applyCatalogFilters(draft), true);
        setErrors(result.errors);
        if (!result.errors.length) onApply(draft);
      }}
    >
      <label className="grid min-w-0 gap-1 font-medium">
        Nombre de carta o producto
        <input
          type="search"
          value={draft.search ?? ''}
          onChange={(event) => update('search', event.target.value)}
          className="form-control"
        />
      </label>
      <div className="grid gap-3">
        <label className="grid min-w-0 gap-1 font-medium">
          Expansión
          <select
            value={draft.setId ?? ''}
            onChange={(event) => update('setId', event.target.value)}
            className="form-control"
          >
            <option value="">Todas las expansiones</option>
            {draft.setId && !sets.some((set) => String(set.id) === draft.setId) && (
              <option value={draft.setId}>Expansión seleccionada (ID {draft.setId})</option>
            )}
            {sets.map((set) => (
              <option key={set.id} value={set.id}>
                {set.name}
              </option>
            ))}
          </select>
        </label>
        {Object.entries({ condition: 'Estado de conservación', language: 'Idioma' }).map(
          ([key, label]) => (
            <label key={key} className="grid min-w-0 gap-1 font-medium">
              {label}
              <select
                value={draft[key] ?? ''}
                disabled={
                  !draft[key] &&
                  (optionsQuery.isFetching || optionsQuery.isError || !optionValues[key]?.length)
                }
                aria-describedby="product-filter-options-note"
                onChange={(event) => update(key, event.target.value)}
                className="form-control"
              >
                <option value="">
                  {optionsQuery.isFetching && !optionsQuery.data
                    ? 'Cargando opciones...'
                    : 'Sin filtro'}
                </option>
                {draft[key] && !optionValues[key]?.includes(draft[key]) && (
                  <option value={draft[key]}>{draft[key].trim()} (selección anterior)</option>
                )}
                {optionValues[key]?.map((value) => (
                  <option key={value} value={value}>
                    {value.trim()}
                  </option>
                ))}
              </select>
            </label>
          ),
        )}
        <label className="grid min-w-0 gap-1 font-medium">
          Tienda vendedora
          <select
            value={draft.sellerProfileId ?? ''}
            disabled={!draft.sellerProfileId && !sellers.length}
            onChange={(event) => update('sellerProfileId', event.target.value)}
            className="form-control"
          >
            <option value="">
              {stores.isLoading ? 'Cargando tiendas...' : 'Todas las tiendas'}
            </option>
            {draft.sellerProfileId &&
              !sellers.some((seller) => String(seller.id) === draft.sellerProfileId) && (
                <option value={draft.sellerProfileId}>
                  Tienda seleccionada (ID {draft.sellerProfileId})
                </option>
              )}
            {sellers.map((seller) => (
              <option value={seller.id} key={seller.id}>
                {seller.storeName}
              </option>
            ))}
          </select>
        </label>
        {stores.isError && (
          <p role="alert" className="text-sm">
            No se han podido cargar las tiendas.{' '}
            <button
              type="button"
              className="text-primary underline"
              onClick={() => void stores.refetch()}
            >
              Reintentar
            </button>
          </p>
        )}
        {Object.entries({ minPrice: 'Precio mínimo (€)', maxPrice: 'Precio máximo (€)' }).map(
          ([key, label]) => (
            <label key={key} className="grid min-w-0 gap-1 font-medium">
              {label}
              <input
                type="number"
                min="0"
                step="0.01"
                value={draft[key] ?? ''}
                onChange={(event) => update(key, event.target.value)}
                className="form-control"
              />
            </label>
          ),
        )}
      </div>
      <div id="product-filter-options-note" className="text-sm">
        {optionsQuery.isFetching && <p role="status">Cargando opciones de filtros…</p>}
        {optionsQuery.isError && (
          <p role="alert">
            No se han podido cargar las opciones.{' '}
            <button type="button" onClick={() => void optionsQuery.refetch()}>
              Reintentar opciones
            </button>
          </p>
        )}
        {optionsQuery.isSuccess &&
          !optionsQuery.isError &&
          Object.values(optionValues).some((values) => values.length === 0) && (
            <p>No hay opciones disponibles para algunos filtros.</p>
          )}
      </div>
      {isFetching && <p role="status">Cargando expansiones…</p>}
      {isError && (
        <p role="alert">
          No se han podido cargar las expansiones.{' '}
          <button type="button" onClick={() => void refetch()}>
            Reintentar
          </button>
        </p>
      )}
      {errors.length > 0 && <p role="alert">{errors.join(' ')}</p>}
      <div className="grid gap-2">
        <Button type="submit">Aplicar filtros</Button>
        <Button
          variant="outline"
          type="button"
          onClick={() => {
            setDraft({});
            setErrors([]);
            onClear();
          }}
        >
          Limpiar filtros
        </Button>
      </div>
    </form>
  );
}
