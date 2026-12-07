import { ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { CardImage } from '@/components/common/CardImage';
import type { PokemonCard } from '../types/card.types';

export function CardItem({
  card,
  setName,
}: {
  card: Pick<PokemonCard, 'id' | 'name' | 'number' | 'rarity' | 'imageUrl'>;
  setName?: string;
}) {
  const { pathname, search } = useLocation();
  const context = [setName, card.number && 'N.º ' + card.number].filter(Boolean).join(' · ');
  return (
    <Link
      to={'/cards/' + card.id}
      state={{ from: pathname + search }}
      className="market-tile group flex min-w-0 flex-col gap-2.5 p-2.5 sm:p-3"
    >
      <CardImage src={card.imageUrl} alt={'Carta ' + card.name} className="max-h-60" />
      <div className="flex grow flex-col">
        <h3 className="wrap-anywhere text-sm font-bold leading-tight sm:text-base">{card.name}</h3>
        {context && <p className="mt-1 wrap-anywhere text-xs leading-snug text-muted">{context}</p>}
        {card.rarity && (
          <p className="mt-1 wrap-anywhere text-xs text-muted">{card.rarity.trim()}</p>
        )}
        <span className="mt-auto flex items-center gap-1.5 pt-2.5 text-xs font-semibold text-primary group-hover:underline sm:text-sm">
          Ver ofertas <ArrowRight size={14} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
