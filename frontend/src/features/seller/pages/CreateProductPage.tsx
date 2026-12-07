import { PageIntro } from '@/components/common/PreviewSection';
import { ListingPreview } from '../components/ListingPreview';

export function CreateProductPage() {
  return (
    <div className="space-y-5">
      <PageIntro
        title="Publicar carta"
        description="Prepara una oferta a partir de una carta oficial del catálogo."
        parent={{ label: 'Inventario', to: '/seller/products' }}
      />
      <ListingPreview editing={false} />
    </div>
  );
}
