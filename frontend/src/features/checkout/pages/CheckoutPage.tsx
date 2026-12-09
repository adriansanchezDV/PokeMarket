import { useEffect, useRef, useState } from 'react';
import { skipToken } from '@reduxjs/toolkit/query';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { useAppStore } from '@/app/store/hooks';
import { AccountFeedback } from '@/components/common/AccountFeedback';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton';
import { PageIntro } from '@/components/common/PreviewSection';
import { Button } from '@/components/ui/button';
import { useGetAddressesQuery } from '@/features/addresses/api/addressesApi';
import type { ShippingAddress } from '@/features/addresses/types/address.types';
import { useAccountSession } from '@/features/auth/hooks/useAccountSession';
import { useGetCartQuery } from '@/features/cart/api/cartApi';
import { CartSummary } from '@/features/cart/components/CartSummary';
import { shoppingBusy, useShoppingBusy } from '@/features/cart/hooks/useShoppingBusy';
import { cartFingerprint, groupCart, toCents } from '@/features/cart/utils/cartDisplay';
import { purchaseError, uncertainWrite } from '@/features/cart/utils/purchaseError';
import { createOrderKey, ordersApi, useCreateOrderMutation } from '@/features/orders/api/ordersApi';
import { checkoutOrderPath, parseOrderId } from '@/features/orders/utils/orderDisplay';
import { CheckoutAddressSelection } from '../components/CheckoutAddressSelection';
import { CheckoutOrderReview } from '../components/CheckoutOrderReview';
import { CheckoutPayment } from '../components/CheckoutPayment';
import { CheckoutSteps } from '../components/CheckoutSteps';

export function CheckoutPage() {
  const sessionId = useAccountSession();
  const [params] = useSearchParams();
  if (sessionId === skipToken) return null;
  if (!params.has('orderId')) return <CheckoutDraft key={sessionId} sessionId={sessionId} />;

  const orderId =
    params.getAll('orderId').length === 1 ? parseOrderId(params.get('orderId')) : undefined;
  return orderId === undefined ? (
    <div className="space-y-4">
      <PageIntro title="Finalizar compra" description="Consulta el estado de tu pedido." />
      <ErrorState message="El identificador del pedido no es válido." />
      <Button asChild variant="outline">
        <Link to="/account/orders">Ir a mis compras</Link>
      </Button>
    </div>
  ) : (
    <CheckoutPayment key={sessionId + ':' + orderId} sessionId={sessionId} orderId={orderId} />
  );
}

function CheckoutDraft({ sessionId }: { sessionId: number }) {
  const store = useAppStore();
  const navigate = useNavigate();
  const focusHeading = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);
  const submitting = useRef(false);
  const [checking, setChecking] = useState(false);
  const [selectedId, setSelectedId] = useState<number>();
  const [reviewedAddress, setReviewedAddress] = useState<ShippingAddress>();
  const [error, setError] = useState('');
  const [possibleOrder, setPossibleOrder] = useState(false);
  const cartResult = useGetCartQuery(sessionId, {
    refetchOnMountOrArgChange: true,
    refetchOnFocus: true,
    refetchOnReconnect: true,
  });
  const addresses = useGetAddressesQuery(sessionId, {
    refetchOnMountOrArgChange: true,
    refetchOnFocus: true,
    refetchOnReconnect: true,
  });
  const [createOrder] = useCreateOrderMutation({
    fixedCacheKey: createOrderKey(sessionId),
    selectFromResult: () => ({}),
  });
  const writing = useShoppingBusy(sessionId);
  const saved = addresses.currentData ?? [];
  const selected =
    selectedId === undefined
      ? saved.find((address) => address.isDefault)
      : saved.find((address) => address.id === selectedId);
  const items = cartResult.currentData?.items;
  const cart = groupCart(items ?? []);
  const busy = checking || writing;

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  function stillHere() {
    const { auth } = store.getState();
    return mounted.current && auth.status === 'authenticated' && auth.sessionId === sessionId;
  }

  function goToAddress() {
    setReviewedAddress(undefined);
    focusHeading.current?.focus();
  }

  async function submit() {
    if (
      !reviewedAddress ||
      !items ||
      cart.blocked ||
      possibleOrder ||
      submitting.current ||
      !stillHere() ||
      shoppingBusy(store.getState(), sessionId)
    )
      return;
    submitting.current = true;
    setChecking(true);
    setError('');
    let sending = false;
    try {
      const [latestCart, latestAddresses] = await Promise.all([
        cartResult.refetch().unwrap(),
        addresses.refetch().unwrap(),
      ]);
      if (!stillHere() || shoppingBusy(store.getState(), sessionId)) return;
      const verified = latestAddresses.find(({ id }) => id === reviewedAddress.id);
      if (!verified || verified.updated_at !== reviewedAddress.updated_at) {
        goToAddress();
        setError(
          verified
            ? 'La dirección ha cambiado. Revisa los datos de entrega.'
            : 'La dirección ya no está disponible. Elige otra.',
        );
        return;
      }
      if (
        !latestCart.items.length ||
        groupCart(latestCart.items).blocked ||
        cartFingerprint(items) !== cartFingerprint(latestCart.items)
      ) {
        setError(
          'El carrito ha cambiado. Revisa las publicaciones y el importe actualizado antes de confirmar.',
        );
        return;
      }
      sending = true;
      const order = await createOrder({ sessionId, shippingAddressId: verified.id }).unwrap();
      if (stillHere()) {
        void navigate(checkoutOrderPath(order.id), {
          replace: true,
          state: { totalChanged: toCents(order.total) !== cart.cents },
        });
      }
    } catch (issue) {
      if (!stillHere()) return;
      if (sending && uncertainWrite(issue)) {
        setPossibleOrder(true);
        setError(
          'No se pudo confirmar la creación. Comprueba tus pedidos antes de volver a tramitar el carrito.',
        );
        await Promise.allSettled([
          cartResult.refetch().unwrap(),
          store
            .dispatch(
              ordersApi.endpoints.getOrders.initiate(sessionId, {
                subscribe: false,
                forceRefetch: true,
              }),
            )
            .unwrap(),
        ]);
      } else {
        setError(
          purchaseError(
            issue,
            sending
              ? 'No se ha podido crear el pedido.'
              : 'No se han podido comprobar el carrito y la dirección.',
          ),
        );
      }
    } finally {
      submitting.current = false;
      setChecking(false);
    }
  }

  return (
    <div className="space-y-5">
      <div tabIndex={-1} ref={focusHeading}>
        <PageIntro
          title="Finalizar compra"
          description="Elige la dirección de entrega y revisa el pedido."
          parent={!possibleOrder ? { label: 'Mi carrito', to: '/cart' } : undefined}
        />
      </div>
      <CheckoutSteps step={reviewedAddress ? 1 : 0} />
      <AccountFeedback error={error} />
      {cartResult.isError ? (
        <ErrorState
          message={purchaseError(cartResult.error, 'No se ha podido comprobar el carrito.')}
          onRetry={() => void cartResult.refetch()}
        />
      ) : !items || (cartResult.isFetching && !items.length && !possibleOrder) ? (
        <LoadingSkeleton message="Cargando carrito." />
      ) : !items.length ? (
        <div className="space-y-3">
          <EmptyState message="Tu carrito está vacío." />
          <div className="flex flex-wrap gap-2">
            <Button asChild>
              <Link to="/account/orders?status=pending">Consultar pedidos pendientes</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/products">Ver ofertas</Link>
            </Button>
          </div>
        </div>
      ) : reviewedAddress ? (
        <CheckoutOrderReview
          address={reviewedAddress}
          cart={cart}
          busy={busy}
          possibleOrder={possibleOrder}
          waitingForCart={cartResult.isFetching || addresses.isFetching}
          onAddress={goToAddress}
          onCreate={() => void submit()}
        />
      ) : (
        <div className="grid items-start gap-4 md:grid-cols-[minmax(0,1fr)_16rem] lg:grid-cols-[minmax(0,1fr)_19rem]">
          {addresses.isError ? (
            <ErrorState
              message={purchaseError(addresses.error, 'No se han podido cargar tus direcciones.')}
              onRetry={() => void addresses.refetch()}
            />
          ) : !addresses.currentData ? (
            <LoadingSkeleton message="Cargando direcciones." />
          ) : (
            <CheckoutAddressSelection
              sessionId={sessionId}
              addresses={saved}
              selectedId={selected?.id}
              busy={busy || addresses.isFetching}
              onSelect={setSelectedId}
              onNext={() => {
                if (selected) {
                  setError('');
                  setReviewedAddress(selected);
                  focusHeading.current?.focus();
                }
              }}
            />
          )}
          <CartSummary cart={cart}>
            {cart.blocked && (
              <Button asChild variant="outline">
                <Link to="/cart">Revisar disponibilidad en el carrito</Link>
              </Button>
            )}
          </CartSummary>
        </div>
      )}
      {(possibleOrder || !cartResult.currentData) && (
        <Link
          to="/account/orders"
          className="inline-flex min-h-10 items-center text-sm font-semibold text-primary hover:underline"
        >
          Ir a mis compras
        </Link>
      )}
    </div>
  );
}
