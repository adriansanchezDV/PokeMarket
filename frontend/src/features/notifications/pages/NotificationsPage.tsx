import { IntegrationNotice, PageIntro, PreviewPanel } from '@/components/common/PreviewSection';
import { Button } from '@/components/ui/button';

export function NotificationsPage() {
  return (
    <div className="space-y-5">
      <PageIntro
        title="Notificaciones"
        description="Consulta los avisos relacionados con tu actividad en PokéMarket."
        parent={{ label: 'Mi cuenta', to: '/account' }}
      />
      <PreviewPanel title="Bandeja de avisos">
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" disabled>
            Solo no leídas
          </Button>
          <Button variant="outline" disabled>
            Marcar todas como leídas
          </Button>
        </div>
        <IntegrationNotice>
          La bandeja todavía no está conectada al servicio de notificaciones.
        </IntegrationNotice>
      </PreviewPanel>
    </div>
  );
}
