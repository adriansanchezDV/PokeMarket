import { useId, useRef, useState } from 'react';
import { skipToken } from '@reduxjs/toolkit/query';
import { Heart, LoaderCircle } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router';
import { returnState } from '@/app/router/returnDestination';
import { useAppSelector, useAppStore } from '@/app/store/hooks';
import { ConfirmDialog } from '@/components/common/AccountDialog';
import { Button } from '@/components/ui/button';
import { useAccountSession } from '@/features/auth/hooks/useAccountSession';
import { cn } from '@/lib/utils';
import { accountError, apiStatus } from '@/services/api/accountError';
import { favoritesApi, useChangeFavoriteMutation, useGetFavoritesQuery } from '../api/favoritesApi';

export function FavoriteButton({
  productId,
  name,
  compact = false,
  className,
}: {
  productId: number;
  name: string;
  compact?: boolean;
  className?: string;
}) {
  const sessionId = useAccountSession();
  return (
    <ScopedFavoriteButton
      key={String(sessionId)}
      productId={productId}
      name={name}
      compact={compact}
      className={className}
      sessionId={sessionId}
    />
  );
}

function ScopedFavoriteButton({
  productId,
  name,
  compact,
  className,
  sessionId,
}: {
  productId: number;
  name: string;
  compact: boolean;
  className?: string;
  sessionId: ReturnType<typeof useAccountSession>;
}) {
  const status = useAppSelector((state) => state.auth.status);
  const store = useAppStore();
  const location = useLocation();
  const navigate = useNavigate();
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();
  const fixedCacheKey = 'favorite:' + String(sessionId) + ':' + productId;
  const { active, known, fetching, failed, refetch } = useGetFavoritesQuery(sessionId, {
    selectFromResult: (query) => ({
      active: query.currentData?.some((favorite) => favorite.productId === productId) ?? false,
      known: query.currentData !== undefined,
      fetching: query.isFetching,
      failed: query.isError,
    }),
  });
  const [changeFavorite, mutation] = useChangeFavoriteMutation({ fixedCacheKey });
  const [confirming, setConfirming] = useState(false);
  const [feedback, setFeedback] = useState<{ error?: string; success?: string }>({});
  const pending = mutation.isLoading || fetching;
  const needsRetry = failed && !fetching;
  const label = needsRetry
    ? 'Reintentar consulta de favoritos'
    : active
      ? 'Quitar de favoritos'
      : 'Añadir a favoritos';

  async function saveFavorite(save: boolean) {
    const current = store.getState();
    if (
      sessionId === skipToken ||
      current.auth.sessionId !== sessionId ||
      current.auth.status !== 'authenticated' ||
      favoritesApi.endpoints.changeFavorite.select(fixedCacheKey)(current).isLoading
    )
      return;

    setFeedback({});
    try {
      await changeFavorite({ productId, sessionId, save }).unwrap();
      setConfirming(false);
      setFeedback({
        success: save ? 'Oferta añadida a favoritos.' : 'Oferta eliminada de favoritos.',
      });
    } catch (error) {
      const code = apiStatus(error);
      if (!save && code === 404) setConfirming(false);
      setFeedback({
        error:
          save && code === 409
            ? 'La oferta ya estaba guardada. Se está actualizando la lista.'
            : accountError(error, 'No se ha podido actualizar este favorito.'),
      });
    }
  }

  function activate() {
    setFeedback({});
    if (status === 'unauthenticated') {
      void navigate('/login', { state: returnState(location) });
    } else if (status === 'error') {
      void navigate('/account');
    } else if (needsRetry) {
      void refetch();
    } else if (active) {
      setConfirming(true);
    } else {
      void saveFavorite(true);
    }
  }

  return (
    <div className={cn('relative min-w-0', className)}>
      <Button
        ref={button}
        variant={compact ? 'ghost' : 'outline'}
        className={cn(
          active && 'text-primary',
          compact && 'size-10 min-h-10 rounded-full bg-surface p-0 shadow-panel',
        )}
        disabled={
          status === 'checking' || pending || (status === 'authenticated' && !known && !needsRetry)
        }
        aria-label={status === 'error' ? 'Revisar sesión para usar favoritos' : label + ': ' + name}
        aria-pressed={status === 'authenticated' && known && !needsRetry ? active : undefined}
        aria-describedby={feedback.error && !confirming ? id : undefined}
        title={label}
        onClick={activate}
      >
        {pending ? (
          <LoaderCircle
            size={17}
            className="animate-spin motion-reduce:animate-none"
            aria-hidden="true"
          />
        ) : (
          <Heart size={17} fill={active ? 'currentColor' : 'none'} aria-hidden="true" />
        )}
        {!compact && (pending ? 'Actualizando…' : label)}
      </Button>
      {feedback.error && !confirming && (
        <p
          id={id}
          role="alert"
          className={cn(
            'max-w-40 rounded-control bg-primary-soft px-2 py-1 text-xs text-primary',
            compact ? 'absolute top-full right-0 z-10 mt-1 w-32 shadow-panel' : 'mt-2',
          )}
        >
          {feedback.error}
        </p>
      )}
      {feedback.success && (
        <span role="status" className="sr-only">
          {feedback.success}
        </span>
      )}
      <ConfirmDialog
        open={confirming}
        onOpenChange={setConfirming}
        title="Quitar de favoritos"
        description={'¿Quieres quitar «' + name + '» de tus favoritos?'}
        busy={mutation.isLoading}
        error={feedback.error}
        action="Quitar de favoritos"
        onConfirm={() => void saveFavorite(false)}
        focusAfterClose={() => button.current}
      />
    </div>
  );
}
