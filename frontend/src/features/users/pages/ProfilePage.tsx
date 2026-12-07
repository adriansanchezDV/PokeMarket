import { roleLabels } from '@/app/router/navigation';
import { useAppSelector } from '@/app/store/hooks';
import { IntegrationNotice, PageIntro, PreviewPanel } from '@/components/common/PreviewSection';
import { Button } from '@/components/ui/button';

export function ProfilePage() {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <div className="space-y-5">
      <PageIntro
        title="Mi perfil"
        description="Consulta los datos de tu cuenta."
        parent={{ label: 'Mi cuenta', to: '/account' }}
      />
      <PreviewPanel title="Datos personales">
        {user && (
          <dl className="grid gap-4 break-words text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted">Nombre completo</dt>
              <dd className="font-medium">{user.fullName || 'Sin indicar'}</dd>
            </div>
            <div>
              <dt className="text-muted">Correo electrónico</dt>
              <dd className="font-medium">{user.email}</dd>
            </div>
            <div>
              <dt className="text-muted">Rol</dt>
              <dd className="font-medium">{roleLabels[user.role]}</dd>
            </div>
          </dl>
        )}
        <IntegrationNotice>
          La edición de los datos del perfil todavía no está disponible.
        </IntegrationNotice>
        <Button variant="outline" disabled>
          Editar perfil
        </Button>
      </PreviewPanel>
    </div>
  );
}
