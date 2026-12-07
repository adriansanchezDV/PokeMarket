import { useParams } from 'react-router';
import { PageIntro } from '@/components/common/PreviewSection';
import { ListingPreview } from '../components/ListingPreview';

export function EditProductPage() {
  const { productId } = useParams<'productId'>();

  return (
    <div className="space-y-5">
      <PageIntro
        title="Editar publicación"
        description="Revisa la información comercial de una oferta de tu tienda."
        parent={{ label: 'Inventario', to: '/seller/products' }}
      />
      <p className="break-all text-sm text-muted">Referencia solicitada: {productId}</p>
      <ListingPreview editing />
    </div>
  );
}
