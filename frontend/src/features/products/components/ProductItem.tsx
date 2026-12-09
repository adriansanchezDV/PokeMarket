import { ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { PriceDisplay } from '@/components/common/PriceDisplay';
import { CardImage } from '@/components/common/CardImage';
import { AddToCartButton } from '@/features/cart/components/AddToCartButton';
import { FavoriteButton } from '@/features/favorites/components/FavoriteButton';
import type { Product } from '../types/product.types';
import { ProductAvailability } from './ProductAvailability';

type ProductTileData = Pick<
  Product,
  'id' | 'price' | 'condition' | 'language' | 'stock' | 'isActive'
> & {
  card: Pick<Product['card'], 'name' | 'number' | 'imageUrl'> | null;
  sellerProfile?: Product['sellerProfile'];
};

export function ProductItem({
  product,
  setName,
  detailAvailable = true,
  sellerInactive = false,
}: {
  product: ProductTileData;
  setName?: string;
  detailAvailable?: boolean;
  sellerInactive?: boolean;
}) {
  const { pathname, search } = useLocation();
  const { card, sellerProfile } = product;
  const name = card?.name || 'Publicación #' + product.id;
  const context = [setName, card?.number && 'N.º ' + card.number].filter(Boolean).join(' · ');
  const cardClass = 'group flex grow flex-col gap-2 p-2.5 sm:p-3';
  const content = (
    <>
      <CardImage src={card?.imageUrl} alt={'Imagen de catálogo de ' + name} className="max-h-56" />
      <ProductAvailability
        isActive={product.isActive && !sellerInactive}
        stock={product.stock}
        sellerInactive={sellerInactive}
      />
      <div>
        <p className="text-lg font-bold tracking-tight text-primary">
          <PriceDisplay value={product.price} />
        </p>
        <h3 className="wrap-anywhere text-sm font-semibold leading-tight sm:text-base">{name}</h3>
        {context && <p className="mt-1 wrap-anywhere text-xs text-muted">{context}</p>}
      </div>
      <dl className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-muted">
        <div>
          <dt className="sr-only">Condición</dt>
          <dd>{product.condition.trim()}</dd>
        </div>
        <div>
          <dt className="sr-only">Idioma</dt>
          <dd>{product.language.trim()}</dd>
        </div>
      </dl>
      {detailAvailable && (
        <span className="mt-auto flex items-center gap-1.5 pt-1 text-xs font-semibold text-primary group-hover:underline sm:text-sm">
          Ver oferta <ArrowRight size={14} aria-hidden="true" />
        </span>
      )}
    </>
  );

  return (
    <article className="market-tile relative flex min-w-0 flex-col">
      {detailAvailable ? (
        <Link
          to={'/products/' + product.id}
          state={{ from: pathname + search }}
          className={cardClass}
        >
          {content}
        </Link>
      ) : (
        <div className={cardClass}>{content}</div>
      )}
      <FavoriteButton
        productId={product.id}
        name={name}
        compact
        className="absolute top-3 right-3"
      />
      <AddToCartButton
        productId={product.id}
        name={name}
        stock={product.stock}
        available={detailAvailable && product.isActive && !sellerInactive}
        compact
        className="px-2.5 pb-2 sm:px-3"
      />
      {sellerProfile && (
        <div className="border-t border-border px-2.5 py-2 sm:px-3">
          <Link
            to={'/stores/' + sellerProfile.id}
            className="block wrap-anywhere text-xs font-medium text-muted hover:text-primary hover:underline"
          >
            {sellerProfile.storeName}
          </Link>
        </div>
      )}
    </article>
  );
}
