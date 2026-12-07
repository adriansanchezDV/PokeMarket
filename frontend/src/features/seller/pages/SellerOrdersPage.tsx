import { PageIntro } from '@/components/common/PreviewSection';
import { PreviewTable } from '@/components/common/PreviewTable';

export function SellerOrdersPage() {
  return (
    <div className="space-y-5">
      <PageIntro
        title="Ventas"
        description="Consulta y gestiona las líneas de pedido de tu tienda."
        parent={{ label: 'Panel de vendedor', to: '/seller' }}
      />
      <PreviewTable
        title="Líneas de venta"
        columns={['Carta', 'Cantidad', 'Importe', 'Estado', 'Acciones']}
        filter="Estado de la venta"
        description="El detalle y las acciones de cada línea estarán disponibles cuando se conecte el listado de ventas."
      />
    </div>
  );
}
