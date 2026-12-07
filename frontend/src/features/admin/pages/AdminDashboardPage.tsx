import { adminNavigation } from '@/app/router/navigation';
import { NavigationCards } from '@/components/common/NavigationCards';
import { IntegrationNotice, PageIntro, PreviewPanel } from '@/components/common/PreviewSection';

export function AdminDashboardPage() {
  return (
    <div className="space-y-5">
      <PageIntro
        title="Panel de administración"
        description="Accede a las áreas de gestión del marketplace."
      />
      <NavigationCards links={adminNavigation.slice(1)} />
      <PreviewPanel title="Actividad del marketplace">
        <IntegrationNotice>
          Las estadísticas globales se mostrarán al conectar el resumen de administración.
        </IntegrationNotice>
      </PreviewPanel>
    </div>
  );
}
