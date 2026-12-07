import { useGetCardsQuery } from '@/features/catalog/cards/api/cardsApi';
import { CardItem } from '@/features/catalog/cards/components/CardItem';
import { useGetSetsQuery } from '@/features/catalog/sets/api/setsApi';
import { SetCard } from '@/features/catalog/sets/components/SetCard';
import { recentSetsFirst } from '@/features/catalog/sets/utils/setDisplay';
import { useGetProductsQuery } from '@/features/products/api/productsApi';
import { ProductItem } from '@/features/products/components/ProductItem';
import { SellerCTA } from '@/features/seller/components/SellerCTA';
import { HomeCollection } from '../components/HomeCollection';
import { HomeHero } from '../components/HomeHero';
import { HowItWorks } from '../components/HowItWorks';

export function HomePage() {
  const sets = useGetSetsQuery();
  const cards = useGetCardsQuery({ page: 1, limit: 6 });
  const products = useGetProductsQuery({ page: 1, limit: 4, sort: 'createdAt', order: 'DESC' });
  const setNames = new Map(sets.data?.map((set) => [set.id, set.name]));
  const recentSets = sets.data?.toSorted(recentSetsFirst).slice(0, 4) ?? [];
  const previewCards = cards.data?.data.slice(0, 4) ?? [];
  const offers = products.data?.data ?? [];

  return (
    <div className="space-y-9 lg:space-y-11">
      <HomeHero card={cards.data?.data.find((card) => card.imageUrl)} />
      <HomeCollection
        title="Explora expansiones"
        to="/sets"
        loading={sets.isLoading}
        failed={sets.isError}
        empty={!recentSets.length}
        retry={() => void sets.refetch()}
      >
        <div className="market-card-grid md:grid-cols-4">
          {recentSets.map((set) => (
            <SetCard key={set.id} set={set} />
          ))}
        </div>
      </HomeCollection>
      <HomeCollection
        title="Cartas para descubrir"
        to="/cards"
        loading={cards.isLoading}
        failed={cards.isError}
        empty={!previewCards.length}
        retry={() => void cards.refetch()}
      >
        <div className="market-card-grid md:grid-cols-4">
          {previewCards.map((card) => (
            <CardItem key={card.id} card={card} setName={setNames.get(card.setId)} />
          ))}
        </div>
      </HomeCollection>
      <HomeCollection
        title="Últimas ofertas"
        to="/products"
        loading={products.isLoading}
        failed={products.isError}
        empty={!offers.length}
        retry={() => void products.refetch()}
      >
        <div className="market-card-grid md:grid-cols-4">
          {offers.map((product) => (
            <ProductItem
              key={product.id}
              product={product}
              setName={setNames.get(product.card.setId)}
            />
          ))}
        </div>
      </HomeCollection>
      <HowItWorks />
      <SellerCTA />
    </div>
  );
}
