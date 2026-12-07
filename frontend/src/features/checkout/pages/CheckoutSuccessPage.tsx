import { Link, useParams } from 'react-router';
import { IntegrationNotice, PageIntro, PreviewPanel } from '@/components/common/PreviewSection';
import { Button } from '@/components/ui/button';

export function CheckoutSuccessPage() {
  const { orderId } = useParams<'orderId'>();

  return (
    <div className="space-y-5">
      <PageIntro
        title="Confirmación de compra"
        description="Consulta la confirmación de un pedido cuando se pueda verificar su estado."
        parent={{ label: 'Carrito', to: '/cart' }}
      />
      <PreviewPanel title="Estado de la confirmación">
        <p className="break-all text-sm text-muted">Referencia solicitada: {orderId}</p>
        <IntegrationNotice>
          La confirmación no está disponible. Esta pantalla no acredita el pago ni la existencia del
          pedido.
        </IntegrationNotice>
        <Button asChild variant="outline">
          <Link to="/account/orders">Ir a mis compras</Link>
        </Button>
      </PreviewPanel>
    </div>
  );
}
