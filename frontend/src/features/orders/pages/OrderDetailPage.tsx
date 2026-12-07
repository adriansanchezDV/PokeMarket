import { useParams } from 'react-router';
import { IntegrationNotice, PageIntro, PreviewPanel } from '@/components/common/PreviewSection';

export function OrderDetailPage() {
  const { orderId } = useParams<'orderId'>();

  return (
    <div className="space-y-5">
      <PageIntro
        title="Detalle de compra"
        description="Consulta el resumen y el seguimiento por vendedor."
        parent={{ label: 'Mis compras', to: '/account/orders' }}
      />
      <div className="grid gap-4 xl:grid-cols-2">
        <PreviewPanel title="Resumen del pedido">
          <p className="break-all text-sm text-muted">Referencia solicitada: {orderId}</p>
          <IntegrationNotice>
            El historial y el estado del pedido aún no están conectados.
          </IntegrationNotice>
        </PreviewPanel>
        <PreviewPanel title="Dirección de entrega y envíos">
          <p className="text-sm text-muted">
            Aquí se consultará la dirección registrada en el pedido y el estado de cada línea.
          </p>
        </PreviewPanel>
      </div>
    </div>
  );
}
