import { Link } from 'react-router';
import { PreviewPanel } from '@/components/common/PreviewSection';
import { Button } from '@/components/ui/button';
import { AddressDetails } from '@/features/addresses/components/AddressDetails';
import type { ShippingAddress } from '@/features/addresses/types/address.types';
import { CartSellerGroup } from '@/features/cart/components/CartSellerGroup';
import { CartSummary } from '@/features/cart/components/CartSummary';
import type { groupCart } from '@/features/cart/utils/cartDisplay';

export function CheckoutOrderReview({
  address,
  cart,
  busy,
  waitingForCart,
  possibleOrder,
  onAddress,
  onCreate,
}: {
  address: ShippingAddress;
  cart: ReturnType<typeof groupCart>;
  busy: boolean;
  waitingForCart: boolean;
  possibleOrder: boolean;
  onAddress: () => void;
  onCreate: () => void;
}) {
  return (
    <div className="grid items-start gap-4 md:grid-cols-[minmax(0,1fr)_16rem] lg:grid-cols-[minmax(0,1fr)_19rem]">
      <div className="min-w-0 space-y-3">
        <PreviewPanel title="Dirección seleccionada">
          <AddressDetails address={address} />
          <Button variant="outline" disabled={busy} onClick={onAddress}>
            Cambiar dirección
          </Button>
        </PreviewPanel>
        <h2 className="pt-2 text-lg font-bold">Publicaciones por vendedor</h2>
        {[...cart.groups].map(([key, group]) => (
          <CartSellerGroup key={key ?? 'missing'} {...group} />
        ))}
      </div>
      <CartSummary cart={cart}>
        {cart.blocked && (
          <p className="text-sm font-medium text-warning-foreground">
            Hay publicaciones que requieren cambios en el carrito.
          </p>
        )}
        {possibleOrder ? (
          <Button asChild className="w-full">
            <Link to="/account/orders">Comprobar mis pedidos</Link>
          </Button>
        ) : (
          <Button
            className="w-full"
            disabled={busy || waitingForCart || cart.blocked}
            onClick={onCreate}
          >
            {busy ? 'Comprobando pedido…' : 'Crear pedido'}
          </Button>
        )}
      </CartSummary>
    </div>
  );
}
