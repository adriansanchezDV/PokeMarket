import { ArrowRight, Heart } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { PriceDisplay } from '@/components/common/PriceDisplay';
import { CardImage } from '@/components/common/CardImage';
import { cn } from '@/lib/utils';
import type { Product } from '../types/product.types';
import { ProductAvailability } from './ProductAvailability';

type ProductTileData = Pick<
  Product,
  'id' | 'price' | 'condition' | 'language' | 'stock' | 'isActive'
> & {
  card: Pick<Product['card'], 'name' | 'number' | 'imageUrl'>;
  sellerProfile?: Product['sellerProfile'];
  isFavorite?: boolean;
};

export function ProductItem({ product, setName }: { product: ProductTileData; setName?: string }) {
  const { pathname, search } = useLocation();
  const { card, sellerProfile } = product;
  const context = [setName, card.number && 'N.º ' + card.number].filter(Boolean).join(' · ');

  return (
    <article className="market-tile relative flex min-w-0 flex-col">
      <Link
        to={'/products/' + product.id}
        state={{ from: pathname + search }}
        className="group flex grow flex-col gap-2 p-2.5 sm:p-3"
      >
        <CardImage
          src={card.imageUrl}
          alt={'Imagen de catálogo de ' + card.name}
          className="max-h-56"
        />
        <ProductAvailability isActive={product.isActive} stock={product.stock} />
        <div>
          <p className="text-lg font-bold tracking-tight text-primary">
            <PriceDisplay value={product.price} />
          </p>
          <h3 className="wrap-anywhere text-sm font-semibold leading-tight sm:text-base">
            {card.name}
          </h3>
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
        <span className="mt-auto flex items-center gap-1.5 pt-1 text-xs font-semibold text-primary group-hover:underline sm:text-sm">
          Ver oferta <ArrowRight size={14} aria-hidden="true" />
        </span>
      </Link>
      {typeof product.isFavorite === 'boolean' && (
        <span
          role="img"
          aria-label={
            product.isFavorite
              ? 'En tus favoritos'
              : 'Añadir a favoritos todavía no está disponible'
          }
          className={cn(
            'pointer-events-none absolute right-4 top-4 grid size-8 place-items-center rounded-full bg-surface shadow-panel',
            product.isFavorite ? 'text-primary' : 'text-muted',
          )}
        >
          <Heart size={16} aria-hidden="true" fill={product.isFavorite ? 'currentColor' : 'none'} />
        </span>
      )}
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
