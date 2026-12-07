import { useState } from 'react';
import { ArrowRight, Layers2 } from 'lucide-react';
import { Link } from 'react-router';
import { cn } from '@/lib/utils';
import type { PokemonSet } from '../types/set.types';
import { formatReleaseDate } from '../utils/setDisplay';

type SetArtworkData = Pick<PokemonSet, 'logoUrl' | 'symbolUrl' | 'name'>;

export function SetArtwork({ set, className }: { set: SetArtworkData; className?: string }) {
  const [failedSources, setFailedSources] = useState<string[]>([]);
  const source = [set.logoUrl, set.symbolUrl].find((url) => url && !failedSources.includes(url));
  return (
    <div
      className={cn(
        'grid h-24 min-w-0 place-items-center overflow-hidden rounded-control bg-muted-surface p-3 sm:h-28',
        className,
      )}
    >
      {source ? (
        <img
          src={source}
          alt={'Logotipo de ' + set.name}
          loading="lazy"
          onError={() => setFailedSources((previous) => [...previous, source])}
          className="h-full min-h-0 w-full min-w-0 object-contain"
        />
      ) : (
        <Layers2 size={32} className="text-muted" aria-hidden="true" />
      )}
    </div>
  );
}

export function SetCard({ set }: { set: PokemonSet }) {
  const date = formatReleaseDate(set.releaseDate);
  return (
    <Link to={'/sets/' + set.id} className="market-tile group flex min-w-0 flex-col gap-2 p-3">
      <SetArtwork set={set} />
      <div className="grow">
        <h3 className="wrap-anywhere font-semibold leading-tight">{set.name}</h3>
        {set.series && <p className="mt-1 text-xs text-muted">{set.series}</p>}
        <p className="mt-1 text-xs text-muted">
          {date && <time dateTime={set.releaseDate ?? undefined}>{date}</time>}
          {date && set.totalCards != null && ' · '}
          {set.totalCards != null && set.totalCards.toLocaleString('es-ES') + ' cartas'}
        </p>
      </div>
      <span className="flex items-center gap-1 text-xs font-semibold text-primary group-hover:underline">
        Ver expansión <ArrowRight size={14} aria-hidden="true" />
      </span>
    </Link>
  );
}
