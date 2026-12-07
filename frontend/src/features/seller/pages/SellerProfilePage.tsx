import { IntegrationNotice, PageIntro, PreviewPanel } from '@/components/common/PreviewSection';
import { Button } from '@/components/ui/button';

export function SellerProfilePage() {
  return (
    <div className="space-y-5">
      <PageIntro
        title="Configuración de tienda"
        description="Revisa la información comercial y el estado de tu tienda."
        parent={{ label: 'Panel de vendedor', to: '/seller' }}
      />
      <PreviewPanel title="Perfil comercial">
        <IntegrationNotice>
          La consulta del perfil comercial propio no está disponible. Aquí se mostrarán el nombre
          público, la descripción, el estado y el enlace a la ficha de tu tienda cuando se pueda
          identificar el perfil.
        </IntegrationNotice>
        <Button variant="outline" disabled>
          Editar datos de la tienda
        </Button>
      </PreviewPanel>
    </div>
  );
}
