import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import type { NavigationLink } from '@/app/router/navigation';

export function NavigationCards({ links }: { links: readonly NavigationLink[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {links.map(({ label, to, Icon }) => (
        <li key={to}>
          <Link
            to={to}
            className="flex h-full items-center gap-3 rounded-panel border border-border bg-surface p-4 font-medium hover:border-primary hover:text-primary"
          >
            <Icon size={20} className="shrink-0 text-primary" aria-hidden="true" />
            <span className="grow">{label}</span>
            <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
