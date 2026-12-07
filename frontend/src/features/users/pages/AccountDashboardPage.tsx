import { accountAreas, accountNavigation, linksForRole, mobileCart } from '@/app/router/navigation';
import { useAppSelector } from '@/app/store/hooks';
import { NavigationCards } from '@/components/common/NavigationCards';
import { IntegrationNotice, PageIntro, PreviewPanel } from '@/components/common/PreviewSection';

export function AccountDashboardPage() {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <div className="space-y-5">
      <PageIntro
        title="Mi cuenta"
        description={`Hola, ${user?.fullName || user?.email}. Desde aquí puedes acceder a tu perfil y tus compras.`}
      />
      <NavigationCards
        links={[
          ...accountNavigation.slice(1),
          mobileCart,
          ...linksForRole(accountAreas, user?.role),
        ]}
      />
      <PreviewPanel title="Actividad reciente">
        <IntegrationNotice>
          Los pedidos y avisos recientes se mostrarán al conectar sus consultas.
        </IntegrationNotice>
      </PreviewPanel>
    </div>
  );
}
