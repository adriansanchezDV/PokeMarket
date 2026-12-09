import { useState } from 'react';
import { skipToken } from '@reduxjs/toolkit/query';
import { CheckCheck } from 'lucide-react';
import { AccountFeedback } from '@/components/common/AccountFeedback';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton';
import { PageIntro } from '@/components/common/PreviewSection';
import { Button } from '@/components/ui/button';
import { useAccountSession } from '@/features/auth/hooks/useAccountSession';
import { accountError } from '@/services/api/accountError';
import {
  useGetNotificationsQuery,
  useGetUnreadCountQuery,
  useMarkAllNotificationsReadMutation,
  useMarkNotificationReadMutation,
} from '../api/notificationsApi';
import { NotificationItem } from '../components/NotificationItem';

export function NotificationsPage() {
  const sessionId = useAccountSession();
  const list = useGetNotificationsQuery(sessionId);
  const unread = useGetUnreadCountQuery(sessionId);
  const [markOne, single] = useMarkNotificationReadMutation();
  const [markAll, bulk] = useMarkAllNotificationsReadMutation();
  const [onlyUnread, setOnlyUnread] = useState(false);
  const [feedback, setFeedback] = useState<{ error?: string; success?: string }>({});
  const changing = single.isLoading || bulk.isLoading;
  const busy = changing || list.isFetching;
  const entries = list.currentData;
  const count = unread.isError ? undefined : unread.currentData?.count;
  const matches = entries?.filter((entry) => !onlyUnread || !entry.isRead) ?? [];

  async function mark(notificationId?: number) {
    if (busy || sessionId === skipToken) return;
    setFeedback({});
    try {
      if (notificationId !== undefined) {
        await markOne({ sessionId, notificationId }).unwrap();
        setFeedback({ success: 'Notificación marcada como leída.' });
      } else {
        const { updatedCount } = await markAll(sessionId).unwrap();
        setFeedback({
          success:
            updatedCount === 0
              ? 'No había notificaciones sin leer.'
              : updatedCount === 1
                ? 'Se ha marcado una notificación como leída.'
                : 'Se han marcado ' + updatedCount + ' notificaciones como leídas.',
        });
      }
    } catch (error) {
      setFeedback({
        error: accountError(error, 'No se ha podido actualizar la lectura de las notificaciones.'),
      });
    }
  }

  return (
    <div className="space-y-5">
      <PageIntro
        title="Notificaciones"
        description="Consulta los avisos relacionados con tu actividad en PokéMarket."
        parent={{ label: 'Mi cuenta', to: '/account' }}
      />
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-panel border border-border bg-surface p-4">
        <div>
          <h2 className="font-bold">Bandeja de avisos</h2>
          {count !== undefined && (
            <p role="status" className="text-sm text-muted">
              {count} {count === 1 ? 'notificación sin leer' : 'notificaciones sin leer'}
            </p>
          )}
          {count === undefined && unread.isFetching && (
            <p role="status" className="text-sm text-muted">
              Consultando avisos sin leer…
            </p>
          )}
          {unread.isError && (
            <p className="text-sm text-muted">
              Contador no disponible.{' '}
              <button className="text-primary underline" onClick={() => void unread.refetch()}>
                Reintentar
              </button>
            </p>
          )}
        </div>
        <Button
          variant="outline"
          disabled={busy || (count ?? entries?.filter((entry) => !entry.isRead).length ?? 0) === 0}
          onClick={() => void mark()}
        >
          <CheckCheck size={18} aria-hidden="true" />{' '}
          {bulk.isLoading ? 'Marcando…' : 'Marcar todas como leídas'}
        </Button>
        <div
          className="flex w-full flex-wrap gap-2"
          role="group"
          aria-label="Filtrar notificaciones"
        >
          <Button
            variant={onlyUnread ? 'outline' : 'default'}
            aria-pressed={!onlyUnread}
            onClick={() => setOnlyUnread(false)}
          >
            Todas
          </Button>
          <Button
            variant={onlyUnread ? 'default' : 'outline'}
            aria-pressed={onlyUnread}
            onClick={() => setOnlyUnread(true)}
          >
            No leídas
          </Button>
        </div>
      </div>
      <AccountFeedback {...feedback} />
      {single.isLoading && (
        <p role="status" className="text-sm text-muted">
          Marcando notificación…
        </p>
      )}
      {list.isError && (
        <ErrorState
          message={accountError(list.error, 'No se han podido cargar las notificaciones.')}
          onRetry={() => void list.refetch()}
        />
      )}
      {!entries && list.isFetching && <LoadingSkeleton message="Cargando notificaciones." />}
      {entries &&
        (matches.length ? (
          <div className="grid gap-3">
            {matches.map((entry) => (
              <NotificationItem
                key={entry.id}
                entry={entry}
                busy={busy}
                onRead={() => void mark(entry.id)}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            message={
              entries.length
                ? 'No tienes notificaciones sin leer.'
                : 'Todavía no tienes notificaciones.'
            }
          />
        ))}
    </div>
  );
}
