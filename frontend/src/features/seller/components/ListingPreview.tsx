import { IntegrationNotice, PreviewPanel } from '@/components/common/PreviewSection';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function ListingPreview({ editing }: { editing: boolean }) {
  return (
    <div className="space-y-4">
      <IntegrationNotice>
        {editing
          ? 'La carga y edición de la publicación aún no están disponibles.'
          : 'La selección de cartas y la publicación de ofertas aún no están disponibles.'}
      </IntegrationNotice>
      <PreviewPanel title={editing ? 'Carta vinculada' : 'Selecciona la carta'}>
        {editing ? (
          <p className="text-sm text-muted">
            La carta oficial asociada se conserva al editar la oferta.
          </p>
        ) : (
          <label className="block space-y-1 text-sm font-medium">
            <span>Nombre o número de carta</span>
            <Input type="search" disabled />
          </label>
        )}
      </PreviewPanel>
      <PreviewPanel title="Datos de la oferta">
        <fieldset disabled className="grid gap-3 sm:grid-cols-2">
          <legend className="sr-only">Información comercial</legend>
          {['Condición', 'Idioma', 'Precio en euros', 'Cantidad disponible'].map((label) => (
            <label key={label} className="space-y-1 text-sm font-medium">
              <span>{label}</span>
              <Input />
            </label>
          ))}
          <label className="space-y-1 text-sm font-medium sm:col-span-2">
            <span>Descripción</span>
            <textarea className="form-control block min-h-20 w-full disabled:opacity-60" />
          </label>
        </fieldset>
      </PreviewPanel>
      <PreviewPanel title="Revisión">
        <p className="text-sm text-muted">
          Revisa la carta y los datos comerciales antes de guardar la oferta.
        </p>
        <Button disabled>{editing ? 'Guardar cambios' : 'Publicar carta'}</Button>
      </PreviewPanel>
    </div>
  );
}
