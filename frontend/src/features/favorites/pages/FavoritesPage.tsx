import { Link } from 'react-router';
import { IntegrationNotice, PageIntro, PreviewPanel } from '@/components/common/PreviewSection';
import { Button } from '@/components/ui/button';

export function FavoritesPage() {
  return (
    <div className="space-y-5">
      <PageIntro
        title="Favoritos"
        description="Reúne las ofertas concretas que quieras volver a consultar."
        parent={{ label: 'Mi cuenta', to: '/account' }}
      />
      <PreviewPanel title="Ofertas guardadas">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <div className="col-span-full">
            <IntegrationNotice>
              Las publicaciones guardadas se mostrarán al conectar la consulta de favoritos.
            </IntegrationNotice>
          </div>
        </div>
        <Button asChild variant="outline">
          <Link to="/products">Explorar ofertas</Link>
        </Button>
      </PreviewPanel>
    </div>
  );
}
