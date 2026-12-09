import type { ReactNode } from 'react';
import { PriceDisplay } from '@/components/common/PriceDisplay';
import type { groupCart } from '../utils/cartDisplay';

export function CartSummary({
  cart,
  children,
}: {
  cart: ReturnType<typeof groupCart>;
  children?: ReactNode;
}) {
  return (
    <aside
      aria-label="Resumen económico"
      className="min-w-0 space-y-4 rounded-panel border border-border bg-surface p-4 shadow-panel sm:p-5"
    >
      <h2 className="text-lg font-bold">Resumen de compra</h2>
      <dl className="space-y-2 text-sm">
        <div className="flex justify-between gap-2">
          <dt>Publicaciones</dt>
          <dd>{cart.listings}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt>Unidades</dt>
          <dd>{cart.units}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt>Vendedores identificados</dt>
          <dd>{cart.sellers}</dd>
        </div>
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-border pt-3 font-semibold">
          <dt>{cart.incompleteTotal ? 'Importe parcial' : 'Total estimado'}</dt>
          <dd className="text-xl font-bold text-primary">
            <PriceDisplay value={cart.cents / 100} />
          </dd>
        </div>
      </dl>
      <p className="text-sm text-muted">
        El importe se confirma al crear el pedido. Las unidades se descuentan al pagar.
      </p>
      {children}
    </aside>
  );
}
