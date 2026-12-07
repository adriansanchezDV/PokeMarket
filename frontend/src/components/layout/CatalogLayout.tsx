import { useState, useSyncExternalStore, type ReactNode } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const desktop = '(min-width: 64rem)';

function subscribe(onChange: () => void) {
  const breakpoint = window.matchMedia(desktop);
  breakpoint.addEventListener('change', onChange);
  return () => breakpoint.removeEventListener('change', onChange);
}

function isDesktop() {
  return window.matchMedia(desktop).matches;
}

export function CatalogLayout({
  filters,
  children,
}: {
  filters: (close: () => void) => ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const showSidebar = useSyncExternalStore(subscribe, isDesktop);
  return (
    <div className="grid gap-5 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-6">
      {showSidebar ? (
        <aside aria-labelledby="desktop-catalog-filters" className="space-y-2.5">
          <h2 id="desktop-catalog-filters" className="flex items-center gap-2 font-semibold">
            <SlidersHorizontal size={18} aria-hidden="true" /> Filtros
          </h2>
          {filters(close)}
        </aside>
      ) : (
        <div>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline">
                <SlidersHorizontal size={18} aria-hidden="true" /> Filtros
              </Button>
            </SheetTrigger>
            <SheetContent title="Filtros del catálogo">{filters(close)}</SheetContent>
          </Sheet>
        </div>
      )}
      <div className="min-w-0 space-y-4">{children}</div>
    </div>
  );
}
