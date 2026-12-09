import { Bell, ChevronRight, Heart, MapPin, ReceiptText } from 'lucide-react';
import { Link } from 'react-router';
import { accountAreas, linksForRole } from '@/app/router/navigation';
import { useAppSelector } from '@/app/store/hooks';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton';
import { PageIntro } from '@/components/common/PreviewSection';
import { Button } from '@/components/ui/button';
import { useGetAddressesQuery } from '@/features/addresses/api/addressesApi';
import { useAccountSession } from '@/features/auth/hooks/useAccountSession';
import { useGetFavoritesQuery } from '@/features/favorites/api/favoritesApi';
import { useGetUnreadCountQuery } from '@/features/notifications/api/notificationsApi';
import { useGetOrdersQuery } from '@/features/orders/api/ordersApi';
import { OrderCard } from '@/features/orders/components/OrderCard';
import { accountError } from '@/services/api/accountError';
import { AccountSummaryCard } from '../components/AccountSummaryCard';

const activity = {
  customer: 'Crea tu tienda para preparar publicaciones de tu colección.',
  seller: 'Abre tu panel para consultar el inventario y la actividad de tu tienda.',
  admin: 'Accede al panel para gestionar el marketplace.',
};

export function AccountDashboardPage() {
  const user = useAppSelector((state) => state.auth.user);
  const sessionId = useAccountSession();
  const orders = useGetOrdersQuery(sessionId);
  const favorites = useGetFavoritesQuery(sessionId);
  const addresses = useGetAddressesQuery(sessionId);
  const unread = useGetUnreadCountQuery(sessionId);
  const latest = orders.currentData?.slice(0, 3);
  const section = linksForRole(accountAreas, user?.role)[0];
  const metrics = [
    {
      title: 'Mis compras',
      to: '/account/orders',
      Icon: ReceiptText,
      count: orders.currentData?.length,
      query: orders,
    },
    {
      title: 'Favoritos',
      to: '/account/favorites',
      Icon: Heart,
      count: favorites.currentData?.length,
      query: favorites,
    },
    {
      title: 'Direcciones',
      to: '/account/addresses',
      Icon: MapPin,
      count: addresses.currentData?.length,
      query: addresses,
    },
    {
      title: 'Notificaciones sin leer',
      to: '/account/notifications',
      Icon: Bell,
      count: unread.currentData?.count,
      query: unread,
    },
  ];

  return (
    <div className="space-y-6">
      <PageIntro
        title="Mi cuenta"
        description="Gestiona tus compras y tu actividad en PokéMarket."
      />
      <section aria-labelledby="account-summary-title" className="space-y-3">
        <h2 id="account-summary-title" className="wrap-anywhere text-xl font-bold">
          {user ? 'Hola, ' + (user.fullName || user.email) : 'Resumen personal'}
        </h2>
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {metrics.map(({ title, to, Icon, count, query }) => (
            <AccountSummaryCard
              key={to}
              title={title}
              to={to}
              Icon={Icon}
              count={count}
              loading={query.isFetching}
              failed={query.isError}
              retry={() => void query.refetch()}
            />
          ))}
        </div>
      </section>
      <section aria-labelledby="latest-orders-title" className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="latest-orders-title" className="text-xl font-bold tracking-tight">
            Últimas compras
          </h2>
          <Link
            to="/account/orders"
            className="inline-flex min-h-9 items-center gap-1 text-sm font-semibold text-primary hover:underline"
          >
            Ver todas las compras <ChevronRight size={17} aria-hidden="true" />
          </Link>
        </div>
        {orders.isError && (
          <ErrorState
            message={accountError(orders.error, 'No se han podido cargar tus compras.')}
            onRetry={() => void orders.refetch()}
          />
        )}
        {!latest && orders.isFetching && <LoadingSkeleton message="Cargando compras recientes." />}
        {latest &&
          (latest.length ? (
            <div className="grid gap-3">
              {latest.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          ) : (
            <EmptyState message="Todavía no tienes pedidos." />
          ))}
      </section>
      {user && section && (
        <section className="flex flex-wrap items-center justify-between gap-4 rounded-panel border border-primary/15 bg-primary-soft p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <section.Icon size={21} className="mt-1 shrink-0 text-primary" aria-hidden="true" />
            <div className="space-y-1">
              <h2 className="font-bold">Actividad comercial</h2>
              <p className="text-sm text-muted">{activity[user.role]}</p>
            </div>
          </div>
          <Button asChild>
            <Link to={section.to}>
              {section.label}
              <ChevronRight size={17} aria-hidden="true" />
            </Link>
          </Button>
        </section>
      )}
    </div>
  );
}
