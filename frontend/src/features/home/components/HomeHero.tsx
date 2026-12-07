import { ArrowRight, Layers2 } from 'lucide-react';
import { Link } from 'react-router';
import { CardImage } from '@/components/common/CardImage';
import { Button } from '@/components/ui/button';
import type { PokemonCard } from '@/features/catalog/cards/types/card.types';

export function HomeHero({ card }: { card?: PokemonCard }) {
  return (
    <section className="grid items-center gap-6 overflow-hidden rounded-panel border border-primary/10 bg-primary-soft px-5 py-7 sm:px-9 sm:py-9 md:grid-cols-[1.2fr_1fr] lg:px-14 lg:py-11">
      <div className="relative z-10">
        <p className="mb-3 text-xs font-bold tracking-widest text-primary">
          TU MARKETPLACE DE CARTAS POKÉMON
        </p>
        <h1 className="max-w-2xl text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          Encuentra tu próxima <span className="text-primary">carta Pokémon.</span>
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-foreground/75 sm:text-lg">
          Descubre expansiones, compara vendedores y amplía tu colección.
        </p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <Button asChild className="min-h-11">
            <Link to="/cards">
              Explorar cartas <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild variant="outline" className="min-h-11 border-primary/20 hover:bg-surface">
            <Link to="/sell">Empezar a vender</Link>
          </Button>
        </div>
      </div>
      <div className="relative mx-auto grid min-h-44 w-full place-items-center sm:min-h-64 lg:min-h-80">
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 aspect-square w-56 -translate-1/2 rounded-full border border-primary/15 sm:w-72 lg:w-88"
        />
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 aspect-square w-44 -translate-1/2 rounded-full border border-primary/15 bg-surface/40 sm:w-56 lg:w-72"
        />
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 aspect-[5/7] w-28 -translate-1/2 -rotate-12 rounded-panel border border-primary/20 bg-surface/75 sm:w-40 lg:w-50"
        />
        {card?.imageUrl ? (
          <Link
            to={'/cards/' + card.id}
            className="relative block w-28 rotate-6 rounded-control shadow-panel sm:w-40 lg:w-50"
            aria-label={'Ver carta ' + card.name}
          >
            <CardImage src={card.imageUrl} alt={'Carta ' + card.name} eager />
          </Link>
        ) : (
          <div
            className="relative grid aspect-[5/7] w-28 rotate-6 place-items-center rounded-control border border-primary/20 bg-surface text-primary shadow-panel sm:w-40 lg:w-50"
            aria-hidden="true"
          >
            <Layers2 size={38} />
          </div>
        )}
      </div>
    </section>
  );
}
