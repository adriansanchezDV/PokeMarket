import { useState } from 'react';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton';
import { PageIntro } from '@/components/common/PreviewSection';
import { Input } from '@/components/ui/input';
import { matchesLocalSearch } from '@/utils/localSearch';
import { useGetSetsQuery } from '../api/setsApi';
import { SetCard } from '../components/SetCard';
import type { PokemonSet } from '../types/set.types';
import { recentSetsFirst } from '../utils/setDisplay';

export function SetsPage() {
  const [search, setSearch] = useState('');
  const [oldestFirst, setOldestFirst] = useState(false);
  const result = useGetSetsQuery();
  const matches = (result.data ?? [])
    .filter((set) => matchesLocalSearch(search, set.name, set.series))
    .sort((a, b) =>
      oldestFirst && a.releaseDate && b.releaseDate ? recentSetsFirst(b, a) : recentSetsFirst(a, b),
    );
  const series = new Map<string, PokemonSet[]>();

  for (const set of matches) {
    const name = set.series || 'Serie sin identificar';
    const group = series.get(name);
    if (group) group.push(set);
    else series.set(name, [set]);
  }

  return (
    <div className="space-y-6">
      <PageIntro
        title="Expansiones Pokémon"
        description="Explora las colecciones del catálogo y descubre las cartas de cada expansión."
      />
      <div className="flex flex-wrap items-end gap-3 rounded-panel border border-border bg-surface p-3 sm:p-4">
        <label className="grid min-w-0 grow basis-56 gap-1 text-sm font-medium">
          Buscar expansión
          <Input
            type="search"
            className="border-border"
            placeholder="Nombre o serie"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <label className="grid min-w-0 gap-1 text-sm font-medium">
          Fecha de lanzamiento
          <select
            className="form-control border-border"
            value={oldestFirst ? 'oldest' : 'recent'}
            onChange={(event) => setOldestFirst(event.target.value === 'oldest')}
          >
            <option value="recent">Más recientes primero</option>
            <option value="oldest">Más antiguas primero</option>
          </select>
        </label>
      </div>
      {result.isError ? (
        <ErrorState
          message="No se han podido cargar las expansiones."
          onRetry={() => void result.refetch()}
        />
      ) : result.isLoading ? (
        <LoadingSkeleton message="Cargando expansiones." />
      ) : matches.length === 0 ? (
        <EmptyState message="No se han encontrado expansiones para esta búsqueda." />
      ) : (
        [...series].map(([name, sets]) => (
          <section key={name} className="space-y-3">
            <h2 className="text-xl font-bold tracking-tight">{name}</h2>
            <div className="market-card-grid">
              {sets.map((set) => (
                <SetCard key={set.id} set={set} />
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
