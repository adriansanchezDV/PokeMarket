import { Link } from 'react-router';
import { PageIntro } from '@/components/common/PreviewSection';
import { PreviewTable } from '@/components/common/PreviewTable';
import { Button } from '@/components/ui/button';

export function SellerProductsPage() {
  return (
    <div className="space-y-5">
      <PageIntro
        title="Inventario"
        description="Consulta las ofertas de tu tienda y revisa sus existencias."
        parent={{ label: 'Panel de vendedor', to: '/seller' }}
        action={
          <Button asChild>
            <Link to="/seller/products/new">Publicar carta</Link>
          </Button>
        }
      />
      <PreviewTable
        title="Publicaciones"
        columns={['Carta', 'Idioma', 'Condición', 'Precio', 'Stock', 'Estado', 'Acciones']}
        search="Buscar publicación"
        filter="Estado de la oferta"
        description="Cuando el inventario esté conectado, podrás abrir y editar cada publicación desde su fila."
      />
    </div>
  );
}
