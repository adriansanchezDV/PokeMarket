import { useSearchParams } from 'react-router';
import { CatalogLayout } from '@/components/layout/CatalogLayout';
import { CatalogResults } from '@/components/common/CatalogResults';
import { PageIntro } from '@/components/common/PreviewSection';
import { useGetSetsQuery } from '@/features/catalog/sets/api/setsApi';
import { applyCatalogFilters, parseCatalogFilters } from '@/utils/catalogFilters';
import { useGetProductsQuery } from '../api/productsApi';
import { ProductItem } from '../components/ProductItem';
import { ProductsFilters } from '../components/ProductsFilters';

const sorting = [
  { value: 'createdAt:DESC', label: 'Más recientes' },
  { value: 'price:ASC', label: 'Menor precio' },
  { value: 'price:DESC', label: 'Mayor precio' },
  { value: 'stock:DESC', label: 'Mayor stock' },
];

export function ProductsPage() {
  const [params, setParams] = useSearchParams();
  const { data: sets } = useGetSetsQuery();
  const setNames = new Map(sets?.map((set) => [set.id, set.name]));
  const { query, errors, values, active } = parseCatalogFilters(params, true, {
    setId: setNames.get(Number(params.get('setId'))),
  });
  const result = useGetProductsQuery(query, { skip: errors.length > 0 });
  const data = result.currentData;
  const sortValue = (values.sort ?? 'createdAt') + ':' + (values.order ?? 'DESC').toUpperCase();

  return (
    <div className="space-y-6">
      <PageIntro
        title="Ofertas de cartas Pokémon"
        description="Consulta publicaciones de diferentes tiendas y filtra por idioma, condición o precio."
      />
      <CatalogLayout
        filters={(close) => (
          <ProductsFilters
            key={params.toString()}
            filters={values}
            onApply={(draft) => {
              setParams(applyCatalogFilters(draft));
              close();
            }}
            onClear={() => {
              setParams({});
              close();
            }}
          />
        )}
      >
        <CatalogResults
          active={active}
          errors={errors}
          pagination={data?.pagination}
          fetching={result.isFetching}
          failed={result.isError}
          empty={!data?.data.length}
          retry={() => void result.refetch()}
          onPageChange={(page) =>
            setParams((previous) => {
              const next = new URLSearchParams(previous);
              next.set('page', String(page));
              return next;
            })
          }
          tools={
            <label className="flex flex-wrap items-center gap-2 text-sm font-medium">
              Ordenación
              <select
                className="form-control border-border"
                value={sortValue}
                onChange={(event) => {
                  const [sort = 'createdAt', order = 'DESC'] = event.target.value.split(':');
                  setParams(applyCatalogFilters({ ...values, sort, order }));
                }}
              >
                {!sorting.some((option) => option.value === sortValue) && (
                  <option value={sortValue}>Orden del enlace</option>
                )}
                {sorting.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          }
        >
          <div className="market-card-grid">
            {data?.data.map((product) => (
              <ProductItem
                key={product.id}
                product={product}
                setName={setNames.get(product.card.setId)}
              />
            ))}
          </div>
        </CatalogResults>
      </CatalogLayout>
    </div>
  );
}
