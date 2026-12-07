import { Link } from 'react-router';
import { IntegrationNotice, PageIntro, PreviewPanel } from '@/components/common/PreviewSection';
import { Button } from '@/components/ui/button';

export function CartPage() {
  return (
    <div className="space-y-5">
      <PageIntro
        title="Carrito"
        description="Revisa tus ofertas y las cantidades antes de continuar con la compra."
      />
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_16rem] lg:grid-cols-[minmax(0,1fr)_20rem]">
        <PreviewPanel title="Ofertas por vendedor">
          <IntegrationNotice>
            El carrito todavía no está conectado. Cuando esté disponible, verás las ofertas,
            cantidades y subtotales de cada tienda.
          </IntegrationNotice>
          <div className="rounded-control border border-dashed border-border px-3 py-2">
            <h3 className="text-sm font-medium">Grupo por tienda</h3>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
              <li>Oferta</li>
              <li>Cantidad</li>
              <li>Subtotal por vendedor</li>
            </ul>
          </div>
          <Button asChild variant="outline">
            <Link to="/products">Explorar ofertas</Link>
          </Button>
        </PreviewPanel>
        <PreviewPanel title="Resumen de compra">
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between gap-3">
              <dt>Subtotal</dt>
              <dd className="text-muted">Sin calcular</dd>
            </div>
            <div className="flex justify-between gap-3 border-t border-border pt-3 font-semibold">
              <dt>Total</dt>
              <dd className="text-muted">Sin calcular</dd>
            </div>
          </dl>
          <Button disabled className="w-full">
            Continuar compra
          </Button>
        </PreviewPanel>
      </div>
    </div>
  );
}
