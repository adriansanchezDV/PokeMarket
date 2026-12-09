import { useRef, useState } from 'react';
import { skipToken } from '@reduxjs/toolkit/query';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { useAppStore } from '@/app/store/hooks';
import { ConfirmDialog } from '@/components/common/AccountDialog';
import { AccountFeedback } from '@/components/common/AccountFeedback';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton';
import { PageIntro } from '@/components/common/PreviewSection';
import { Button } from '@/components/ui/button';
import { useAccountSession } from '@/features/auth/hooks/useAccountSession';
import {
  cartApi,
  cartMutationKey,
  useChangeCartMutation,
  useGetCartQuery,
  type CartAction,
} from '../api/cartApi';
import { CartQuantityControls } from '../components/CartQuantityControls';
import { CartSellerGroup } from '../components/CartSellerGroup';
import { CartSummary } from '../components/CartSummary';
import { shoppingBusy, useShoppingBusy } from '../hooks/useShoppingBusy';
import { groupCart } from '../utils/cartDisplay';
import { purchaseError, uncertainWrite } from '../utils/purchaseError';

export function CartPage() {
  const sessionId = useAccountSession();
  return sessionId === skipToken ? null : <CartContent key={sessionId} sessionId={sessionId} />;
}

function CartContent({ sessionId }: { sessionId: number }) {
  const store = useAppStore();
  const result = useGetCartQuery(sessionId, { refetchOnMountOrArgChange: true });
  const [changeCart] = useChangeCartMutation({
    fixedCacheKey: cartMutationKey(sessionId),
    selectFromResult: () => ({}),
  });
  const writing = useShoppingBusy(sessionId);
  const [clearing, setClearing] = useState(false);
  const [feedback, setFeedback] = useState<{ error?: string; success?: string }>({});
  const clearButton = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const items = result.currentData?.items;
  const cart = groupCart(items ?? []);
  const busy = writing || result.isFetching;

  async function change(action: CartAction) {
    const current = store.getState();
    if (
      current.auth.sessionId !== sessionId ||
      current.auth.status !== 'authenticated' ||
      shoppingBusy(current, sessionId) ||
      cartApi.endpoints.getCart.select(sessionId)(current).isLoading
    )
      return;

    setFeedback({});
    try {
      await changeCart({ sessionId, ...action }).unwrap();
      if (action.kind === 'clear') setClearing(false);
      if (action.kind === 'remove') heading.current?.focus();
      setFeedback({
        success:
          action.kind === 'clear'
            ? 'Carrito vaciado.'
            : action.kind === 'remove'
              ? 'Publicación eliminada.'
              : 'Cantidad actualizada.',
      });
    } catch (error) {
      setFeedback({
        error: uncertainWrite(error)
          ? 'No se pudo confirmar la acción. Revisa el carrito actualizado antes de repetirla.'
          : purchaseError(error, 'No se ha podido actualizar el carrito.'),
      });
    }
  }

  return (
    <div className="space-y-5">
      <PageIntro
        title="Mi carrito"
        description={
          items
            ? cart.listings +
              (cart.listings === 1 ? ' publicación' : ' publicaciones') +
              ' · ' +
              cart.units +
              (cart.units === 1 ? ' unidad' : ' unidades')
            : 'Revisa tus publicaciones antes de tramitar el pedido.'
        }
        action={
          !!items?.length && (
            <Button
              ref={clearButton}
              variant="outline"
              aria-disabled={busy}
              onClick={() => {
                if (!busy) {
                  setFeedback({});
                  setClearing(true);
                }
              }}
            >
              Vaciar carrito
            </Button>
          )
        }
      />
      <AccountFeedback error={clearing ? undefined : feedback.error} success={feedback.success} />
      {result.isError && (
        <ErrorState
          message={purchaseError(result.error, 'No se ha podido cargar el carrito.')}
          onRetry={() => void result.refetch()}
        />
      )}
      {!items && !result.isError && <LoadingSkeleton message="Cargando carrito." />}
      {items?.length === 0 && !result.isError && (
        <div className="space-y-3">
          <EmptyState message="Tu carrito está vacío." />
          <div className="flex flex-wrap gap-2">
            <Button asChild>
              <Link to="/cards">Explorar cartas</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/products">Ver ofertas</Link>
            </Button>
            <Button asChild variant="ghost">
              <Link to="/account/orders?status=pending">Consultar pedidos pendientes</Link>
            </Button>
          </div>
        </div>
      )}
      {!!items?.length && (
        <div className="grid items-start gap-4 md:grid-cols-[minmax(0,1fr)_16rem] lg:grid-cols-[minmax(0,1fr)_21rem]">
          <div className="min-w-0 space-y-3">
            <h2 ref={heading} tabIndex={-1} className="text-lg font-bold">
              Publicaciones por vendedor
            </h2>
            {[...cart.groups].map(([id, group]) => (
              <CartSellerGroup
                key={id ?? 'missing'}
                {...group}
                controls={(line, name) => (
                  <CartQuantityControls
                    line={line}
                    name={name}
                    busy={busy || result.isError}
                    onChange={(action) => void change(action)}
                  />
                )}
              />
            ))}
          </div>
          <CartSummary cart={cart}>
            {cart.blocked && (
              <p className="text-sm font-medium text-warning-foreground">
                Ajusta o elimina las publicaciones con avisos para continuar.
              </p>
            )}
            {cart.blocked || busy || result.isError ? (
              <Button disabled className="w-full">
                {busy ? 'Actualizando…' : 'Tramitar pedido'}
              </Button>
            ) : (
              <Button asChild className="w-full">
                <Link to="/checkout">
                  Tramitar pedido <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </Button>
            )}
            <Button asChild variant="outline" className="w-full">
              <Link to="/products">Seguir comprando</Link>
            </Button>
          </CartSummary>
        </div>
      )}
      <ConfirmDialog
        open={clearing}
        onOpenChange={setClearing}
        title="Vaciar carrito"
        description="Se eliminarán todas las publicaciones de tu carrito."
        action="Vaciar carrito"
        busy={writing}
        busyLabel="Vaciando carrito…"
        error={feedback.error}
        onConfirm={() => void change({ kind: 'clear' })}
        focusAfterClose={() => clearButton.current}
      />
    </div>
  );
}
