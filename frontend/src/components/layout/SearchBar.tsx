import { useId, type Ref } from 'react';
import { Search } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function SearchBar({ inputRef }: { inputRef: Ref<HTMLInputElement> }) {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const id = useId();
  const term = pathname === '/cards' ? (new URLSearchParams(search).get('search') ?? '') : '';

  return (
    <form
      key={pathname + search}
      role="search"
      aria-label="Buscar en el catálogo"
      className="flex min-w-0 w-full items-center rounded-control border border-border bg-background p-0.5"
      onSubmit={(event) => {
        event.preventDefault();
        const value = new FormData(event.currentTarget).get('search')?.toString().trim();
        const query = value ? '?' + new URLSearchParams({ search: value }) : '';
        void navigate('/cards' + query);
      }}
    >
      <label htmlFor={id} className="sr-only">
        Buscar cartas Pokémon
      </label>
      <Input
        ref={inputRef}
        id={id}
        name="search"
        className="catalog-search-input h-9 border-transparent bg-transparent px-2.5"
        type="search"
        placeholder="Buscar cartas"
        defaultValue={term}
      />
      <Button type="submit" className="ml-1 h-9 min-w-10 px-2" aria-label="Buscar">
        <Search size={18} aria-hidden="true" />
      </Button>
    </form>
  );
}
