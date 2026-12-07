import { Boxes, PackageCheck, Store, Tags } from 'lucide-react';
import { Link } from 'react-router';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/ui/button';
import { SellerAction, SellerCTA } from '../components/SellerCTA';

const steps = [
  {
    title: 'Crea tu tienda',
    description: 'Elige el nombre con el que aparecerás en el directorio y añade una descripción.',
    Icon: Store,
  },
  {
    title: 'Publica tus cartas',
    description:
      'Selecciona la carta del catálogo e indica su condición, idioma, precio y cantidad.',
    Icon: Tags,
  },
  {
    title: 'Gestiona tus ventas',
    description: 'Consulta los pedidos recibidos y actualiza el seguimiento de tus ventas.',
    Icon: PackageCheck,
  },
];
const areas = [
  'Inventario',
  'Precio',
  'Stock',
  'Condición e idioma',
  'Pedidos recibidos',
  'Perfil comercial',
];

export function SellPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <Breadcrumbs items={[{ label: 'Cómo vender' }]} />
      <section className="grid items-center gap-5 rounded-panel border border-primary/15 bg-primary-soft p-5 sm:grid-cols-[1fr_auto] sm:p-9">
        <div className="space-y-4">
          <h1 className="max-w-2xl text-3xl tracking-tight sm:text-5xl">
            Convierte tus cartas en nuevas oportunidades.
          </h1>
          <p className="max-w-lg text-sm leading-relaxed text-foreground/80 sm:text-lg">
            Crea tu tienda en PokéMarket y prepara publicaciones de tus cartas Pokémon TCG.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <SellerAction />
            <Button asChild variant="outline">
              <Link to="/stores">Explorar tiendas</Link>
            </Button>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="hidden size-32 place-items-center rounded-panel border border-primary/20 bg-surface/70 text-primary sm:grid lg:size-44"
        >
          <Store size={58} strokeWidth={1.5} />
        </div>
      </section>
      <section className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight sm:text-2xl">Cómo funciona</h2>
        <ol className="grid list-none gap-3 md:grid-cols-3">
          {steps.map(({ title, description, Icon }) => (
            <li
              key={title}
              className="space-y-2.5 rounded-panel border border-border bg-surface p-4 sm:p-5"
            >
              <span className="grid size-10 place-items-center rounded-control bg-primary-soft text-primary">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted">{description}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="space-y-4 rounded-panel border border-border bg-surface p-5">
        <div className="flex items-center gap-2">
          <Boxes size={21} className="text-primary" aria-hidden="true" />
          <h2 className="text-lg font-bold">Qué puedes gestionar</h2>
        </div>
        <ul className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
          {areas.map((area) => (
            <li key={area} className="rounded-control bg-muted-surface px-3 py-2">
              {area}
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted">
          Ya puedes crear tu tienda. La gestión de publicaciones y ventas se habilitará en fases
          posteriores.
        </p>
      </section>
      <SellerCTA />
    </div>
  );
}
