import type { ReactNode } from 'react';
import { Store } from 'lucide-react';
import { Link } from 'react-router';
import { CardImage } from '@/components/common/CardImage';
import { PriceDisplay } from '@/components/common/PriceDisplay';
import type { CartLine, CartProduct } from '../types/cart.types';
import { cartLineProblem, toCents } from '../utils/cartDisplay';

export function CartSellerGroup({
  seller,
  items,
  cents,
  controls,
}: {
  seller: CartProduct['sellerProfile'];
  items: CartLine[];
  cents: number;
  controls?: (line: CartLine, name: string) => ReactNode;
}) {
  const name = seller?.storeName || 'Tienda no disponible';
  return (
    <section className="min-w-0 overflow-hidden rounded-panel border border-border bg-surface shadow-panel">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1 bg-muted-surface px-4 py-3">
        <h3 className="flex min-w-0 items-center gap-2 font-semibold">
          <Store size={17} className="shrink-0 text-primary" aria-hidden="true" />
          {seller && Number.isSafeInteger(seller.id) && seller.id > 0 ? (
            <Link
              to={'/stores/' + seller.id}
              className="wrap-anywhere hover:text-primary hover:underline"
            >
              {name}
            </Link>
          ) : (
            <span className="wrap-anywhere">{name}</span>
          )}
        </h3>
        <p className="text-sm text-muted">
          {items.some((item) => !item.product) ? 'Subtotal parcial' : 'Subtotal'}{' '}
          <strong className="whitespace-nowrap text-foreground">
            <PriceDisplay value={cents / 100} />
          </strong>
        </p>
      </div>
      <ul className="divide-y divide-border">
        {items.map((item) => {
          const { product, quantity, productId } = item;
          const name = product?.card?.name || 'Publicación #' + productId;
          const warning = cartLineProblem(item);
          return (
            <li
              key={item.id}
              className="grid min-w-0 grid-cols-[3.25rem_minmax(0,1fr)] items-start gap-3 p-4 sm:grid-cols-[4rem_minmax(0,1fr)]"
            >
              <CardImage
                src={product?.card?.imageUrl}
                alt={product?.card ? 'Imagen de catálogo de ' + name : ''}
                compact
              />
              <div className="min-w-0 space-y-2">
                <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                  <div className="min-w-0 space-y-0.5">
                    <p className="wrap-anywhere font-semibold">
                      {product?.sellerProfile?.isActive && product.isActive ? (
                        <Link
                          to={'/products/' + productId}
                          className="hover:text-primary hover:underline"
                        >
                          {name}
                        </Link>
                      ) : (
                        name
                      )}
                    </p>
                    {product && (
                      <p className="wrap-anywhere text-sm text-muted">
                        {product.condition} · {product.language}
                      </p>
                    )}
                  </div>
                  {product && (
                    <p className="font-bold text-primary">
                      <PriceDisplay value={(toCents(product.price) * quantity) / 100} />
                    </p>
                  )}
                </div>
                {product && (
                  <p className="text-sm text-muted">
                    <PriceDisplay value={product.price} /> por unidad
                  </p>
                )}
                <p
                  className={
                    warning ? 'text-sm font-medium text-warning-foreground' : 'text-xs text-muted'
                  }
                >
                  {warning ??
                    (product?.stock === 1
                      ? '1 unidad disponible'
                      : product?.stock + ' unidades disponibles')}
                </p>
                {controls ? (
                  controls(item, name)
                ) : (
                  <p className="text-sm font-medium">Cantidad: {quantity}</p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
