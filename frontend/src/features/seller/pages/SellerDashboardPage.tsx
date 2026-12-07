import { sellerNavigation } from '@/app/router/navigation';
import { NavigationCards } from '@/components/common/NavigationCards';
import { IntegrationNotice, PageIntro, PreviewPanel } from '@/components/common/PreviewSection';

export function SellerDashboardPage() {
  return (
    <div className="space-y-5">
      <PageIntro
        title="Panel de vendedor"
        description="Accede al inventario, las publicaciones y las ventas de tu tienda."
      />
      <NavigationCards links={sellerNavigation.slice(1)} />
      <PreviewPanel title="Actividad de la tienda">
        <IntegrationNotice>
          Las estadísticas operativas y las ventas recientes se mostrarán al conectar el resumen de
          vendedor.
        </IntegrationNotice>
      </PreviewPanel>
    </div>
  );
}
