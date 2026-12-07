import { Link } from 'react-router';
import { mainNavigation } from '@/app/router/navigation';
import { Brand } from './Brand';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="market-container grid grid-cols-2 gap-6 py-8 text-sm md:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          <Brand />
          <p className="mt-2 text-muted">Marketplace de cartas Pokémon TCG.</p>
        </div>
        <div>
          <h2 className="mb-2 font-semibold">Explorar</h2>
          <ul className="space-y-2 text-muted">
            {mainNavigation.slice(1).map(({ to, label }) => (
              <li key={to}>
                <Link className="hover:text-primary hover:underline" to={to}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-2 font-semibold">Vender</h2>
          <Link to="/sell" className="text-muted hover:text-primary hover:underline">
            Cómo vender
          </Link>
        </div>
        <div>
          <h2 className="mb-2 font-semibold">Información</h2>
          <p className="text-muted">Proyecto de fin de ciclo de Desarrollo de Aplicaciones Web.</p>
        </div>
      </div>
    </footer>
  );
}
