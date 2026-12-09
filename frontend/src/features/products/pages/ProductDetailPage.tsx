import { skipToken } from '@reduxjs/toolkit/query';
import { ArrowRight, Store } from 'lucide-react';
import { AddToCartButton } from '@/features/cart/components/AddToCartButton';
import { FavoriteButton } from '@/features/favorites/components/FavoriteButton';
import { Link, useLocation, useParams } from 'react-router';
import { getReturnDestination } from '@/app/router/returnDestination';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { CardImage } from '@/components/common/CardImage';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton';
import { PriceDisplay } from '@/components/common/PriceDisplay';
import { useGetCardByIdQuery } from '@/features/catalog/cards/api/cardsApi';
import { useGetProductByIdQuery } from '../api/productsApi';
import { ProductAvailability } from '../components/ProductAvailability';

function OfferControls({
  stock,
  available,
  productId,
  name,
}: {
  stock: number;
  available: boolean;
  productId: number;
  name: string;
}) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-start gap-2">
        <AddToCartButton productId={productId} name={name} available={available} stock={stock} />
        <FavoriteButton productId={productId} name={name} />
      </div>
      {available && (
        <p className="text-sm text-muted">
          Añade una unidad y ajusta la cantidad desde el carrito.
        </p>
      )}
    </div>
  );
}

export function ProductDetailPage() {
  const productId = Number(useParams<'productId'>().productId);
  const { state } = useLocation();
  const from = getReturnDestination(state);
  const listings = from?.split(/[?#]/)[0] === '/products' ? from : '/products';
  const valid = Number.isSafeInteger(productId) && productId > 0;
  const result = useGetProductByIdQuery(productId, { skip: !valid });
  const product = result.currentData;
  const { currentData: catalogCard } = useGetCardByIdQuery(product?.card.id ?? skipToken);
  const missing = result.error && 'status' in result.error && result.error.status === 404;

  if (!valid || result.isError || !product) {
    return (
      <div className="space-y-4">
        <Breadcrumbs items={[{ label: 'Ofertas', to: listings }, { label: 'Detalle de oferta' }]} />
        <h1>Detalle de oferta</h1>
        {!valid ? (
          <ErrorState message="El identificador de la oferta no es válido." />
        ) : result.isError ? (
          <ErrorState
            message={
              missing
                ? 'No se ha encontrado la oferta o su tienda no está disponible.'
                : 'No se ha podido cargar la oferta.'
            }
            onRetry={missing ? undefined : () => void result.refetch()}
          />
        ) : (
          <LoadingSkeleton message="Cargando oferta." />
        )}
      </div>
    );
  }

  const { card, sellerProfile } = product;
  const available = product.isActive && product.stock > 0;
  const facts = [
    { label: 'Rareza', value: card.rarity },
    { label: 'Tipo', value: catalogCard?.types?.join(', ') },
    { label: 'Categoría', value: catalogCard?.category },
    { label: 'HP', value: catalogCard?.hp },
    { label: 'Ilustrador', value: catalogCard?.artist },
  ].filter(({ value }) => value != null && value !== '');
  const storePath = '/stores/' + sellerProfile.id;
  const cardPath = '/cards/' + card.id;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <Breadcrumbs items={[{ label: 'Ofertas', to: listings }, { label: card.name }]} />
      <div className="grid gap-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-8">
        <figure className="grid content-center justify-items-center gap-3 self-start rounded-panel border border-border bg-surface p-5 md:p-8">
          <CardImage
            src={card.imageUrl}
            alt={'Imagen de catálogo de ' + card.name}
            className="max-w-47 sm:max-w-64"
            eager
          />
          <figcaption className="text-sm text-muted">Imagen de referencia</figcaption>
        </figure>
        <div className="min-w-0 space-y-4">
          <div className="space-y-2">
            {catalogCard?.set && (
              <Link
                to={'/sets/' + catalogCard.set.id}
                className="inline-block text-sm font-semibold text-primary hover:underline"
              >
                {catalogCard.set.name}
              </Link>
            )}
            <h1 className="wrap-anywhere">{card.name}</h1>
            {card.number && <p className="text-sm text-muted">N.º {card.number}</p>}
          </div>
          <div className="space-y-4 rounded-panel border border-border bg-surface p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-3xl font-bold tracking-tight text-primary">
                <PriceDisplay value={product.price} />
              </p>
              <ProductAvailability stock={product.stock} isActive={product.isActive} />
            </div>
            <dl className="grid grid-cols-3 gap-3 border-y border-border py-3 text-sm">
              <div>
                <dt className="text-xs text-muted">Condición</dt>
                <dd className="wrap-anywhere font-semibold">{product.condition.trim()}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Idioma</dt>
                <dd className="wrap-anywhere font-semibold">{product.language.trim()}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Stock registrado</dt>
                <dd className="font-semibold">{product.stock}</dd>
              </div>
            </dl>
            <OfferControls
              key={product.id}
              stock={product.stock}
              available={available}
              productId={product.id}
              name={card.name}
            />
          </div>
          <div className="flex items-start gap-3 rounded-panel border border-border bg-surface p-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-control bg-primary-soft text-primary">
              <Store size={20} aria-hidden="true" />
            </span>
            <div className="min-w-0 space-y-1">
              <p className="text-xs font-medium text-muted">Tienda vendedora</p>
              <Link
                to={storePath}
                className="wrap-anywhere font-semibold text-primary hover:underline"
              >
                {sellerProfile.storeName}
              </Link>
              {sellerProfile.description && (
                <p className="wrap-anywhere text-sm text-muted">{sellerProfile.description}</p>
              )}
            </div>
          </div>
          <Link
            to={cardPath}
            className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            Comparar otras ofertas de esta carta <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {product.description && (
          <section className="space-y-2 rounded-panel border border-border bg-surface p-4 sm:p-5">
            <h2 className="font-semibold">Descripción de la oferta</h2>
            <p className="wrap-anywhere text-sm whitespace-pre-line text-muted">
              {product.description}
            </p>
          </section>
        )}
        {!!facts.length && (
          <section className="space-y-3 rounded-panel border border-border bg-surface p-4 sm:p-5">
            <h2 className="font-semibold">Información de la carta</h2>
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {facts.map(({ label, value }) => (
                <div key={label} className="min-w-0">
                  <dt className="text-xs text-muted">{label}</dt>
                  <dd className="wrap-anywhere text-sm">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </div>
    </div>
  );
}
