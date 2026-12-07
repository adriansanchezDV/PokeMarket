import { useSearchParams } from 'react-router';
import { CatalogLayout } from '@/components/layout/CatalogLayout';
import { CatalogResults } from '@/components/common/CatalogResults';
import { PageIntro } from '@/components/common/PreviewSection';
import { useGetSetsQuery } from '@/features/catalog/sets/api/setsApi';
import { parseCatalogFilters } from '@/utils/catalogFilters';
import { useGetCardsQuery } from '../api/cardsApi';
import { CardItem } from '../components/CardItem';
import { CardsFilters } from '../components/CardsFilters';

export function CatalogPage() {
  const [params, setParams] = useSearchParams();
  const { data: sets } = useGetSetsQuery();
  const setNames = new Map(sets?.map((set) => [set.id, set.name]));
  const { query, errors, values, active } = parseCatalogFilters(params, false, {
    setId: setNames.get(Number(params.get('setId'))),
  });
  const result = useGetCardsQuery(query, { skip: errors.length > 0 });
  const data = result.currentData;

  return (
    <div className="space-y-6">
      <PageIntro
        title="Catálogo de cartas Pokémon"
        description="Encuentra cartas por nombre, expansión o rareza y consulta sus ofertas."
      />
      <CatalogLayout
        filters={(close) => (
          <CardsFilters
            key={params.toString()}
            values={values}
            onApply={(next) => {
              setParams(next);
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
        >
          <div className="market-card-grid">
            {data?.data.map((card) => (
              <CardItem key={card.id} card={card} setName={setNames.get(card.setId)} />
            ))}
          </div>
        </CatalogResults>
      </CatalogLayout>
    </div>
  );
}
