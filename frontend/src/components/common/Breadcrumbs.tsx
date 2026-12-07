import { Link } from 'react-router';

type Crumb = { label: string; to?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Ruta de navegación" className="mb-4 text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link className="hover:text-primary hover:underline" to="/">
            Inicio
          </Link>
        </li>
        {items.map(({ label, to }) => (
          <li key={label} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {to ? (
              <Link className="hover:text-primary hover:underline" to={to}>
                {label}
              </Link>
            ) : (
              <span aria-current="page">{label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
