import { IntegrationNotice, PageIntro, PreviewPanel } from '@/components/common/PreviewSection';
import { Button } from '@/components/ui/button';

export function AddressesPage() {
  return (
    <div className="space-y-5">
      <PageIntro
        title="Direcciones"
        description="Gestiona las direcciones que podrás seleccionar al comprar."
        parent={{ label: 'Mi cuenta', to: '/account' }}
        action={<Button disabled>Añadir dirección</Button>}
      />
      <PreviewPanel title="Direcciones guardadas">
        <IntegrationNotice>
          La consulta de direcciones y el formulario de alta aún no están disponibles.
        </IntegrationNotice>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-control border border-dashed border-border p-4 text-sm">
            <h3 className="font-medium">Datos de una dirección</h3>
            <ul className="mt-2 space-y-1 text-muted">
              <li>Destinatario</li>
              <li>Domicilio</li>
              <li>Código postal, localidad y país</li>
            </ul>
          </div>
        </div>
      </PreviewPanel>
    </div>
  );
}
