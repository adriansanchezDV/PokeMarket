import { IntegrationNotice, PageIntro, PreviewPanel } from '@/components/common/PreviewSection';
import { Button } from '@/components/ui/button';

export function CheckoutPage() {
  return (
    <div className="space-y-5">
      <PageIntro
        title="Finalizar compra"
        description="Selecciona una dirección y revisa la compra antes de realizar el pedido."
        parent={{ label: 'Carrito', to: '/cart' }}
      />
      <IntegrationNotice>El proceso de compra todavía no está disponible.</IntegrationNotice>
      <div className="grid gap-4 md:grid-cols-2">
        <PreviewPanel title="Dirección de entrega">
          <p className="text-sm text-muted">
            Aquí podrás seleccionar una dirección guardada o añadir una nueva.
          </p>
          <Button disabled variant="outline">
            Seleccionar dirección
          </Button>
        </PreviewPanel>
        <PreviewPanel title="Revisión y pago">
          <p className="text-sm text-muted">
            El resumen mostrará las ofertas, cantidades y total antes de crear un pedido.
          </p>
          <Button disabled>Realizar pedido</Button>
        </PreviewPanel>
      </div>
    </div>
  );
}
