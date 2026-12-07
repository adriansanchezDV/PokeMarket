import { Layers2 } from 'lucide-react';
import { Link } from 'react-router';

export function Brand() {
  return (
    <Link
      to="/"
      className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-control text-xl font-bold tracking-tight"
    >
      <span className="grid size-9 place-items-center rounded-control bg-primary text-primary-foreground">
        <Layers2 size={21} aria-hidden="true" />
      </span>
      <span>
        <span className="text-primary">Poké</span>Market
      </span>
    </Link>
  );
}
