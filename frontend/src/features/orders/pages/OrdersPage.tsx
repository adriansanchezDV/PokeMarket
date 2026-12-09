import { useSearchParams } from 'react-router';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton';
import { PageIntro } from '@/components/common/PreviewSection';
import { useAccountSession } from '@/features/auth/hooks/useAccountSession';
import { accountError } from '@/services/api/accountError';
import { useGetOrdersQuery } from '../api/ordersApi';
import { OrderCard } from '../components/OrderCard';
import { orderStatusLabels } from '../utils/orderDisplay';

export function OrdersPage() {
  const result = useGetOrdersQuery(useAccountSession(), {
    refetchOnMountOrArgChange: true,
    refetchOnFocus: true,
    refetchOnReconnect: true,
  });
  const [params, setParams] = useSearchParams();
  const status = params.get('status') ?? '';
  const selected = Object.hasOwn(orderStatusLabels, status) ? status : '';
  const orders = result.currentData;
  const matches = orders?.filter((order) => !selected || order.status === selected) ?? [];

  return (
    <div className="space-y-5">
      <PageIntro
        title="Mis compras"
        description="Consulta el historial y el seguimiento de tus pedidos."
        parent={{ label: 'Mi cuenta', to: '/account' }}
      />
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-panel border border-border bg-surface px-4 py-3">
        <h2 className="font-semibold">Historial de pedidos</h2>
        <label className="flex flex-wrap items-center gap-2 text-sm font-medium">
          Estado del pedido
          <select
            className="form-control border-border"
            value={selected}
            onChange={(event) => {
              const next = new URLSearchParams(params);
              if (event.target.value) next.set('status', event.target.value);
              else next.delete('status');
              setParams(next);
            }}
          >
            <option value="">Todos los estados</option>
            {Object.entries(orderStatusLabels).map(([value, name]) => (
              <option value={value} key={value}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </div>
      {result.isError && (
        <ErrorState
          message={accountError(result.error, 'No se han podido cargar tus compras.')}
          onRetry={() => void result.refetch()}
        />
      )}
      {!orders && result.isFetching && <LoadingSkeleton message="Cargando compras." />}
      {orders &&
        (matches.length ? (
          <div className="grid gap-3">
            {matches.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        ) : (
          <EmptyState
            message={
              orders.length ? 'No tienes pedidos con este estado.' : 'Todavía no tienes pedidos.'
            }
          />
        ))}
    </div>
  );
}
