import { ArrowDown } from 'lucide-react';
import { Link, useLocation, useParams } from 'react-router';
import { getReturnDestination } from '@/app/router/returnDestination';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { CardImage } from '@/components/common/CardImage';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton';
import { PriceDisplay } from '@/components/common/PriceDisplay';
import { Button } from '@/components/ui/button';
import { useGetCardByIdQuery } from '../api/cardsApi';
import { OfferComparison } from '../components/OfferComparison';

export function CardDetailPage() {
  const cardId = Number(useParams<'cardId'>().cardId);
  const { state } = useLocation();
  const from = getReturnDestination(state);
  const catalog = from?.split(/[?#]/)[0] === '/cards' ? from : '/cards';
  const valid = Number.isSafeInteger(cardId) && cardId > 0;
  const result = useGetCardByIdQuery(cardId, { skip: !valid });
  const card = result.currentData;
  const missing = result.error && 'status' in result.error && result.error.status === 404;

  if (!valid || result.isError || !card) {
    return (
      <div className="space-y-4">
        <Breadcrumbs items={[{ label: 'Cartas', to: catalog }, { label: 'Ficha de carta' }]} />
        <h1>Ficha de carta</h1>
        {!valid ? (
          <ErrorState message="El identificador de la carta no es válido." />
        ) : result.isError ? (
          <ErrorState
            message={missing ? 'No se ha encontrado la carta.' : 'No se ha podido cargar la carta.'}
            onRetry={missing ? undefined : () => void result.refetch()}
          />
        ) : (
          <LoadingSkeleton message="Cargando carta Pokémon." />
        )}
      </div>
    );
  }

  const offers = card.products.filter((offer) => offer.stock > 0);
  const best = offers.reduce((lowest, offer) => {
    const price = Number(offer.price);
    return Number.isFinite(price) && price >= 0 ? Math.min(lowest, price) : lowest;
  }, Infinity);
  const facts = [
    { label: 'Número de colección', value: card.number },
    { label: 'Rareza', value: card.rarity },
    { label: 'Tipo', value: card.types?.join(', ') },
    { label: 'HP', value: card.hp },
    { label: 'Categoría', value: card.category },
    { label: 'Ilustrador', value: card.artist },
  ].filter(({ value }) => value != null && value !== '');

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <Breadcrumbs
        items={[
          { label: 'Cartas', to: catalog },
          { label: card.set.name, to: '/sets/' + card.set.id },
          { label: card.name },
        ]}
      />
      <div className="grid gap-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-8">
        <figure className="grid content-center justify-items-center gap-3 rounded-panel border border-border bg-surface p-5 md:p-7">
          <CardImage
            src={card.imageUrl}
            alt={'Carta ' + card.name}
            className="max-w-47 sm:max-w-60"
            eager
          />
          <figcaption className="text-sm text-muted">Imagen de referencia</figcaption>
        </figure>
        <div className="min-w-0 space-y-5">
          <div className="space-y-2">
            {card.set.series && <p className="text-sm text-muted">{card.set.series}</p>}
            <Link
              to={'/sets/' + card.set.id}
              className="inline-block text-sm font-semibold text-primary hover:underline"
            >
              {card.set.name}
            </Link>
            <h1 className="wrap-anywhere">{card.name}</h1>
          </div>
          {!!facts.length && (
            <dl className="grid grid-cols-2 divide-border rounded-panel border border-border bg-surface p-1 sm:grid-cols-3">
              {facts.map(({ label, value }) => (
                <div key={label} className="min-w-0 p-2.5">
                  <dt className="text-xs text-muted">{label}</dt>
                  <dd className="wrap-anywhere text-sm font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          )}
          <section
            aria-label="Resumen comercial"
            className="flex flex-wrap items-center justify-between gap-4 rounded-panel border border-primary/15 bg-primary-soft p-4 sm:p-5"
          >
            <div className="space-y-1">
              {Number.isFinite(best) && (
                <>
                  <p className="text-sm font-medium">Mejor precio disponible</p>
                  <p className="text-2xl font-bold text-primary">
                    <PriceDisplay value={best} />
                  </p>
                </>
              )}
              <p className="text-sm text-muted">
                {offers.length} {offers.length === 1 ? 'oferta disponible' : 'ofertas disponibles'}
              </p>
            </div>
            {offers.length > 0 ? (
              <Button asChild>
                <a href="#ofertas">
                  Comparar ofertas <ArrowDown size={16} aria-hidden="true" />
                </a>
              </Button>
            ) : (
              <Button asChild variant="outline">
                <Link to={catalog}>Explorar cartas</Link>
              </Button>
            )}
          </section>
        </div>
      </div>
      <OfferComparison key={card.id} offers={offers} cardName={card.name} />
      {card.description && (
        <section className="space-y-2 rounded-panel border border-border bg-surface p-4 sm:p-5">
          <h2 className="font-semibold">Sobre la carta</h2>
          <p className="wrap-anywhere text-sm leading-relaxed text-muted">{card.description}</p>
        </section>
      )}
    </div>
  );
}
