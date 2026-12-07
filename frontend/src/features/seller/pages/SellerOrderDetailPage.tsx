import { useParams } from 'react-router';
import { IntegrationNotice, PageIntro, PreviewPanel } from '@/components/common/PreviewSection';
import { Button } from '@/components/ui/button';

export function SellerOrderDetailPage() {
  const { itemId } = useParams<'itemId'>();

  return (
    <div className="space-y-5">
      <PageIntro
        title="Detalle de venta"
        description="Revisa una línea de pedido y sus opciones de seguimiento."
        parent={{ label: 'Ventas', to: '/seller/orders' }}
      />
      <div className="grid gap-4 xl:grid-cols-2">
        <PreviewPanel title="Información de la línea">
          <p className="break-all text-sm text-muted">Referencia solicitada: {itemId}</p>
          <IntegrationNotice>
            Los datos de la línea se recuperarán del listado de ventas de tu tienda.
          </IntegrationNotice>
        </PreviewPanel>
        <PreviewPanel title="Envío y seguimiento">
          <p className="text-sm text-muted">
            La dirección de envío y los estados disponibles se mostrarán al cargar la venta.
          </p>
          <Button disabled variant="outline">
            Actualizar estado
          </Button>
        </PreviewPanel>
      </div>
    </div>
  );
}
