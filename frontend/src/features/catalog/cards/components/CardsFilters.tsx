import { useGetCatalogFilterOptionsQuery } from '@/features/catalog/api/catalogApi';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useGetSetsQuery } from '@/features/catalog/sets/api/setsApi';
import { applyCatalogFilters, parseCatalogFilters } from '@/utils/catalogFilters';

export function CardsFilters({
  values,
  onApply,
  onClear,
}: {
  values: Record<string, string>;
  onApply: (params: URLSearchParams) => void;
  onClear: () => void;
}) {
  // Preserve legacy URL parameters even when they have no visible control.
  const [draft, setDraft] = useState(values);
  const [errors, setErrors] = useState<string[]>([]);
  const { data: sets = [], isFetching, isError, refetch } = useGetSetsQuery();
  const optionsQuery = useGetCatalogFilterOptionsQuery(undefined, {
    refetchOnMountOrArgChange: 60,
  });
  const optionValues: Record<string, string[]> = {
    type: optionsQuery.data?.cards.types ?? [],
    category: optionsQuery.data?.cards.categories ?? [],
    rarity: optionsQuery.data?.cards.rarities ?? [],
  };
  const update = (key: string, value: string) =>
    setDraft((previous) => ({ ...previous, [key]: value }));
  return (
    <form
      className="catalog-filter-form"
      onSubmit={(event) => {
        event.preventDefault();
        const params = applyCatalogFilters(draft);
        const result = parseCatalogFilters(params);
        setErrors(result.errors);
        if (!result.errors.length) onApply(params);
      }}
    >
      <label className="grid min-w-0 gap-1 font-medium">
        Nombre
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
        {Object.entries({ type: 'Tipo Pokémon', category: 'Categoría', rarity: 'Rareza' }).map(
          ([key, label]) => (
            <label key={key} className="grid min-w-0 gap-1 font-medium">
              {label}
              <select
                value={draft[key] ?? ''}
                disabled={
                  !draft[key] &&
                  (optionsQuery.isFetching || optionsQuery.isError || !optionValues[key]?.length)
                }
                aria-describedby="card-filter-options-note"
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
      </div>
      <div id="card-filter-options-note" className="text-sm">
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
