import { Search, ShoppingBag, Store } from 'lucide-react';

const steps = [
  {
    title: 'Descubre cartas',
    text: 'Explora el catálogo por nombre, expansión o rareza.',
    Icon: Search,
  },
  {
    title: 'Compara y compra',
    text: 'Consulta las ofertas de cada vendedor y compara precio, idioma y condición.',
    Icon: ShoppingBag,
  },
  {
    title: 'Vende tus cartas',
    text: 'Crea tu tienda y prepara tus publicaciones a partir del catálogo.',
    Icon: Store,
  },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="how-market-works" className="space-y-4">
      <h2 id="how-market-works" className="text-xl font-bold tracking-tight sm:text-2xl">
        Cómo funciona PokéMarket
      </h2>
      <ul className="grid gap-3 md:grid-cols-3">
        {steps.map(({ title, text, Icon }) => (
          <li
            key={title}
            className="flex items-start gap-3 rounded-panel border border-border bg-surface p-4 sm:p-5"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-control bg-primary-soft text-primary">
              <Icon size={20} aria-hidden="true" />
            </span>
            <div className="space-y-1">
              <h3 className="font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
