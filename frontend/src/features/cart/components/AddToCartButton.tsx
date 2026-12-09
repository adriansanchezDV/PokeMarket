import { useState } from 'react';
import { skipToken } from '@reduxjs/toolkit/query';
import { LoaderCircle, ShoppingCart } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router';
import { returnState } from '@/app/router/returnDestination';
import { useAppSelector, useAppStore } from '@/app/store/hooks';
import { AccountFeedback } from '@/components/common/AccountFeedback';
import { Button } from '@/components/ui/button';
import { useAccountSession } from '@/features/auth/hooks/useAccountSession';
import { cn } from '@/lib/utils';
import { cartApi, cartMutationKey, useChangeCartMutation } from '../api/cartApi';
import { shoppingBusy, useShoppingBusy } from '../hooks/useShoppingBusy';
import { purchaseError, uncertainWrite } from '../utils/purchaseError';

interface AddToCartProps {
  productId: number;
  name: string;
  stock: number;
  available: boolean;
  compact?: boolean;
  className?: string;
}

export function AddToCartButton(props: AddToCartProps) {
  const sessionId = useAccountSession();
  return <ScopedAddToCartButton key={String(sessionId)} {...props} sessionId={sessionId} />;
}

function ScopedAddToCartButton({
  sessionId,
  productId,
  name,
  stock,
  available,
  compact,
  className,
}: AddToCartProps & { sessionId: ReturnType<typeof useAccountSession> }) {
  const status = useAppSelector((state) => state.auth.status);
  const store = useAppStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [changeCart] = useChangeCartMutation({
    fixedCacheKey: sessionId === skipToken ? undefined : cartMutationKey(sessionId),
    selectFromResult: () => ({}),
  });
  const blocked = useShoppingBusy(sessionId);
  const { atLimit, loading } = cartApi.endpoints.getCart.useQueryState(sessionId, {
    selectFromResult: (query) => {
      const line = query.currentData?.items.find((item) => item.productId === productId);
      return {
        atLimit:
          !query.isError &&
          !!line &&
          line.quantity >= Math.min(stock, line.product?.stock ?? stock),
        loading: query.isFetching,
      };
    },
  });
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<{ error?: string; success?: string }>({});
  const label = atLimit ? 'Límite de stock en tu carrito' : 'Añadir al carrito';

  async function add() {
    if (!available || stock <= 0 || atLimit) return;
    if (status === 'unauthenticated') {
      void navigate('/login', { state: returnState(location) });
      return;
    }
    if (status === 'error') {
      void navigate('/account');
      return;
    }

    const current = store.getState();
    if (
      sessionId === skipToken ||
      current.auth.status !== 'authenticated' ||
      current.auth.sessionId !== sessionId ||
      shoppingBusy(current, sessionId) ||
      cartApi.endpoints.getCart.select(sessionId)(current).isLoading
    )
      return;

    setFeedback({});
    setPending(true);
    try {
      await changeCart({ sessionId, kind: 'add', productId }).unwrap();
      setFeedback({ success: 'Unidad añadida.' });
    } catch (error) {
      setFeedback({
        error: uncertainWrite(error)
          ? 'No se pudo confirmar la acción. Revisa el carrito antes de volver a añadir.'
          : purchaseError(error, 'No se ha podido añadir esta publicación.'),
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <div className={cn('min-w-0', className)}>
      <Button
        variant={compact ? 'outline' : 'default'}
        className={cn(compact && 'size-10 p-0')}
        disabled={
          !available ||
          stock <= 0 ||
          pending ||
          blocked ||
          loading ||
          atLimit ||
          status === 'checking'
        }
        aria-label={label + ': ' + name}
        title={label}
        onClick={() => void add()}
      >
        {pending ? (
          <LoaderCircle
            size={16}
            className="animate-spin motion-reduce:animate-none"
            aria-hidden="true"
          />
        ) : (
          <ShoppingCart size={16} aria-hidden="true" />
        )}
        {!compact && (pending ? 'Añadiendo…' : label)}
      </Button>
      <AccountFeedback {...feedback} />
    </div>
  );
}
