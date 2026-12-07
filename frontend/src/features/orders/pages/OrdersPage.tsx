import { PageIntro } from '@/components/common/PreviewSection';
import { PreviewTable } from '@/components/common/PreviewTable';

export function OrdersPage() {
  return (
    <div className="space-y-5">
      <PageIntro
        title="Mis compras"
        description="Consulta el historial y el seguimiento de tus pedidos."
        parent={{ label: 'Mi cuenta', to: '/account' }}
      />
      <PreviewTable
        title="Historial de pedidos"
        columns={['Pedido', 'Fecha', 'Total', 'Estado', 'Detalle']}
        filter="Estado del pedido"
        description="Cuando el historial esté disponible, podrás abrir el detalle desde cada pedido."
      />
    </div>
  );
}
